-- Native technical guards. No table grants, positive policies, user or bootstrap seed.
SET LOCAL ROLE rikuj_owner;
--> statement-breakpoint
CREATE FUNCTION platform.format_public_id(issuer text, kind text, sequence_value bigint)
RETURNS text LANGUAGE plpgsql IMMUTABLE STRICT SECURITY INVOKER SET search_path=pg_catalog AS $function$
BEGIN
  IF issuer !~ '^[A-Z][A-Z0-9]{2,7}$' OR kind !~ '^[A-Z][A-Z0-9]{2,7}$' OR sequence_value < 1 THEN
    RAISE EXCEPTION USING ERRCODE='22023', MESSAGE='Invalid public identifier components';
  END IF;
  RETURN issuer || '-' || kind || '-' || repeat('0',greatest(0,8-length(sequence_value::text))) || sequence_value::text;
END $function$;
--> statement-breakpoint
CREATE FUNCTION platform.require_write_actor()
RETURNS uuid LANGUAGE plpgsql STABLE SECURITY INVOKER SET search_path=pg_catalog AS $function$
DECLARE writer uuid; operation uuid; action text; space uuid;
BEGIN
  writer := nullif(current_setting('rikuj.actor_id',true),'')::uuid;
  operation := nullif(current_setting('rikuj.operation_id',true),'')::uuid;
  action := nullif(current_setting('rikuj.command_key',true),'');
  space := nullif(current_setting('rikuj.data_space_id',true),'')::uuid;
  IF writer IS NULL OR operation IS NULL OR action IS NULL THEN
    RAISE EXCEPTION USING ERRCODE='42501',MESSAGE='Missing attributable write context';
  END IF;
  PERFORM 1 FROM iam.actors a
    JOIN reference.code_values v ON v.code_set_version_id=a.actor_state_code_version_id AND v.code=a.actor_state_code
    JOIN reference.code_set_versions cv ON cv.id=v.code_set_version_id
    JOIN reference.code_sets cs ON cs.id=cv.code_set_id
    WHERE a.id=writer AND a.actor_state_code='active' AND cs.set_key='actor_state'
      AND cv.published_at<=statement_timestamp() AND (cv.retired_at IS NULL OR cv.retired_at>statement_timestamp());
  IF NOT FOUND THEN RAISE EXCEPTION USING ERRCODE='42501',MESSAGE='Writer is unavailable or inactive'; END IF;
  RETURN writer;
END $function$;
--> statement-breakpoint
CREATE FUNCTION platform.guard_common_record()
RETURNS trigger LANGUAGE plpgsql SECURITY INVOKER SET search_path=pg_catalog AS $function$
DECLARE writer uuid; operation uuid; action text; space uuid; row_space uuid; old_values jsonb; new_values jsonb;
BEGIN
  IF TG_OP IN ('DELETE','TRUNCATE') THEN
    RAISE EXCEPTION USING ERRCODE='42501',MESSAGE='Issued records require an explicit retention/disposition path';
  END IF;
  writer := platform.require_write_actor();
  operation := nullif(current_setting('rikuj.operation_id',true),'')::uuid;
  action := nullif(current_setting('rikuj.command_key',true),'');
  space := nullif(current_setting('rikuj.data_space_id',true),'')::uuid;
  -- The operation's first insert can establish its own context; no other missing-operation exception.
  IF TG_TABLE_SCHEMA='platform' AND TG_TABLE_NAME='logical_operations' AND TG_OP='INSERT' AND NEW.id=operation THEN
    IF NEW.acting_actor_id<>writer OR NEW.command_key<>action OR NEW.data_space_id IS DISTINCT FROM space OR NEW.completed_at IS NOT NULL THEN
      RAISE EXCEPTION USING ERRCODE='42501',MESSAGE='Operation context mismatch';
    END IF;
  ELSE
    PERFORM 1 FROM platform.logical_operations o WHERE o.id=operation AND o.acting_actor_id=writer
      AND o.command_key=action AND o.data_space_id IS NOT DISTINCT FROM space AND o.completed_at IS NULL;
    IF NOT FOUND THEN RAISE EXCEPTION USING ERRCODE='42501',MESSAGE='Missing current operation'; END IF;
  END IF;
  row_space := nullif(to_jsonb(NEW)->>'data_space_id','')::uuid;
  IF TG_TABLE_SCHEMA='platform' AND TG_TABLE_NAME='data_spaces' THEN row_space := NEW.id; END IF;
  IF row_space IS NOT NULL AND row_space IS DISTINCT FROM space THEN
    RAISE EXCEPTION USING ERRCODE='42501',MESSAGE='Write context does not match record space';
  END IF;
  IF TG_OP='INSERT' THEN
    NEW.created_at:=statement_timestamp(); NEW.updated_at:=NEW.created_at;
    NEW.created_by:=writer; NEW.updated_by:=writer; NEW.row_version:=1;
  ELSE
    IF NEW.id IS DISTINCT FROM OLD.id OR NEW.public_id IS DISTINCT FROM OLD.public_id
      OR NEW.identifier_namespace_id IS DISTINCT FROM OLD.identifier_namespace_id OR NEW.public_sequence IS DISTINCT FROM OLD.public_sequence
      OR NEW.created_at IS DISTINCT FROM OLD.created_at OR NEW.created_by IS DISTINCT FROM OLD.created_by
      OR NEW.row_version IS DISTINCT FROM OLD.row_version THEN
      RAISE EXCEPTION USING ERRCODE='23514',MESSAGE='Immutable identity, creation or revision fields changed';
    END IF;
    IF TG_TABLE_SCHEMA='platform' AND TG_TABLE_NAME='record_kinds' THEN
      IF NEW.kind_key IS DISTINCT FROM OLD.kind_key OR NEW.prefix_code IS DISTINCT FROM OLD.prefix_code
        OR NEW.schema_name IS DISTINCT FROM OLD.schema_name OR NEW.table_name IS DISTINCT FROM OLD.table_name THEN
        RAISE EXCEPTION USING ERRCODE='23514',MESSAGE='Registered kind identity is immutable';
      END IF;
    END IF;
    IF TG_TABLE_SCHEMA='platform' AND TG_TABLE_NAME='identifier_namespaces' THEN
      IF OLD.first_issued_at IS NOT NULL AND (NEW.namespace_code IS DISTINCT FROM OLD.namespace_code
        OR NEW.data_space_id IS DISTINCT FROM OLD.data_space_id OR NEW.first_issued_at IS DISTINCT FROM OLD.first_issued_at) THEN
        RAISE EXCEPTION USING ERRCODE='23514',MESSAGE='Issued namespace identity is immutable';
      END IF;
      IF OLD.retired_at IS NOT NULL AND NEW.retired_at IS DISTINCT FROM OLD.retired_at THEN
        RAISE EXCEPTION USING ERRCODE='23514',MESSAGE='Retired namespace cannot be reopened';
      END IF;
    END IF;
    IF TG_TABLE_SCHEMA='platform' AND TG_TABLE_NAME='identifier_counters' THEN
      IF NEW.allocating_namespace_id IS DISTINCT FROM OLD.allocating_namespace_id OR NEW.record_kind_id IS DISTINCT FROM OLD.record_kind_id
        OR NEW.data_space_id IS DISTINCT FROM OLD.data_space_id OR (NEW.last_issued_value IS DISTINCT FROM OLD.last_issued_value AND NEW.last_issued_value<>OLD.last_issued_value+1) THEN
        RAISE EXCEPTION USING ERRCODE='23514',MESSAGE='Counter must advance once without changing its allocation domain';
      END IF;
    END IF;
    old_values:=to_jsonb(OLD)-ARRAY['updated_at','updated_by','row_version'];
    new_values:=to_jsonb(NEW)-ARRAY['updated_at','updated_by','row_version'];
    IF new_values=old_values THEN RETURN OLD; END IF;
    IF statement_timestamp()<OLD.updated_at THEN RAISE WARNING 'Rikuj audit clock regression; retained non-decreasing stamp'; END IF;
    NEW.updated_at:=greatest(statement_timestamp(),OLD.updated_at); NEW.updated_by:=writer;
    NEW.row_version:=OLD.row_version+1;
  END IF;
  RETURN NEW;
END $function$;
--> statement-breakpoint
CREATE FUNCTION platform.guard_public_identity()
RETURNS trigger LANGUAGE plpgsql SECURITY INVOKER SET search_path=pg_catalog AS $function$
DECLARE issuer platform.identifier_namespaces%ROWTYPE; kind platform.record_kinds%ROWTYPE; target platform.identifier_namespaces%ROWTYPE; row_space uuid;
BEGIN
  SELECT * INTO issuer FROM platform.identifier_namespaces WHERE id=NEW.identifier_namespace_id;
  IF NOT FOUND THEN RAISE EXCEPTION USING ERRCODE='23514',MESSAGE='Identifier issuer unavailable'; END IF;
  SELECT * INTO kind FROM platform.record_kinds WHERE kind_key=TG_TABLE_SCHEMA||'.'||TG_TABLE_NAME
    AND schema_name=TG_TABLE_SCHEMA AND table_name=TG_TABLE_NAME;
  IF NOT FOUND OR NEW.public_id IS DISTINCT FROM platform.format_public_id(issuer.namespace_code,kind.prefix_code,NEW.public_sequence) THEN
    RAISE EXCEPTION USING ERRCODE='23514',MESSAGE='Public identifier does not match its registered owner';
  END IF;
  IF TG_OP='INSERT' AND (issuer.retired_at IS NOT NULL OR kind.enabled_at IS NULL OR kind.enabled_at>statement_timestamp()) THEN
    RAISE EXCEPTION USING ERRCODE='23514',MESSAGE='Identifier issuance is disabled';
  END IF;
  row_space:=nullif(to_jsonb(NEW)->>'data_space_id','')::uuid;
  IF TG_TABLE_SCHEMA='platform' AND TG_TABLE_NAME='data_spaces' THEN row_space:=NEW.id; END IF;
  IF TG_TABLE_SCHEMA='platform' AND TG_TABLE_NAME IN ('identifier_namespaces','record_kinds','identifier_counters') THEN
    IF issuer.namespace_code<>'SYS' OR issuer.data_space_id IS NOT NULL THEN
      RAISE EXCEPTION USING ERRCODE='23514',MESSAGE='Numbering metadata must be SYS-issued';
    END IF;
  ELSIF row_space IS DISTINCT FROM issuer.data_space_id THEN
    RAISE EXCEPTION USING ERRCODE='23514',MESSAGE='Identifier issuer and record space disagree';
  END IF;
  IF TG_TABLE_SCHEMA='platform' AND TG_TABLE_NAME='identifier_namespaces' THEN
    IF (NEW.namespace_code='SYS') IS DISTINCT FROM (NEW.data_space_id IS NULL) OR NEW.namespace_code !~ '^[A-Z][A-Z0-9]{2,7}$' THEN
      RAISE EXCEPTION USING ERRCODE='23514',MESSAGE='Invalid namespace ownership or grammar';
    END IF;
  END IF;
  IF TG_TABLE_SCHEMA='platform' AND TG_TABLE_NAME='record_kinds' THEN
    IF NEW.kind_key<>NEW.schema_name||'.'||NEW.table_name OR NEW.prefix_code !~ '^[A-Z][A-Z0-9]{2,7}$' THEN
      RAISE EXCEPTION USING ERRCODE='23514',MESSAGE='Invalid registered kind';
    END IF;
  END IF;
  IF TG_TABLE_SCHEMA='platform' AND TG_TABLE_NAME='identifier_counters' THEN
    SELECT * INTO target FROM platform.identifier_namespaces WHERE id=NEW.allocating_namespace_id;
    IF NOT FOUND OR NEW.data_space_id IS DISTINCT FROM target.data_space_id OR NEW.last_issued_value<0 THEN
      RAISE EXCEPTION USING ERRCODE='23514',MESSAGE='Counter allocation scope mismatch';
    END IF;
  END IF;
  RETURN NEW;
END $function$;
--> statement-breakpoint
-- Finite metadata-only native numbering; no business fallback or dynamic sequence names.
CREATE SEQUENCE platform.sys_counter_public_sequence AS bigint MINVALUE 1 NO CYCLE;
--> statement-breakpoint
CREATE FUNCTION platform.allocate_public_number(namespace_id uuid, owner_kind text, counter_id uuid)
RETURNS TABLE(public_id text,public_sequence bigint) LANGUAGE plpgsql SECURITY INVOKER SET search_path=pg_catalog AS $function$
DECLARE issuer platform.identifier_namespaces%ROWTYPE; system_issuer platform.identifier_namespaces%ROWTYPE;
  kind platform.record_kinds%ROWTYPE; n bigint; technical_number bigint;
BEGIN
  PERFORM platform.require_write_actor();
  -- Initialise first-issue state before SHARE locks to avoid lock-upgrade deadlocks.
  UPDATE platform.identifier_namespaces SET first_issued_at=statement_timestamp() WHERE id=namespace_id AND first_issued_at IS NULL AND retired_at IS NULL;
  SELECT * INTO issuer FROM platform.identifier_namespaces WHERE id=namespace_id FOR SHARE;
  IF NOT FOUND OR issuer.retired_at IS NOT NULL THEN RAISE EXCEPTION USING ERRCODE='23514',MESSAGE='Issuing namespace unavailable'; END IF;
  SELECT * INTO kind FROM platform.record_kinds WHERE kind_key=owner_kind AND enabled_at<=statement_timestamp() FOR SHARE;
  IF NOT FOUND THEN RAISE EXCEPTION USING ERRCODE='23514',MESSAGE='Registered kind unavailable'; END IF;
  SELECT * INTO system_issuer FROM platform.identifier_namespaces WHERE namespace_code='SYS' AND data_space_id IS NULL AND retired_at IS NULL;
  IF NOT FOUND THEN RAISE EXCEPTION USING ERRCODE='23514',MESSAGE='SYS metadata is not commissioned'; END IF;
  IF NOT EXISTS(SELECT 1 FROM platform.identifier_counters WHERE allocating_namespace_id=namespace_id AND record_kind_id=kind.id) THEN
    technical_number:=nextval('platform.sys_counter_public_sequence'::regclass);
    INSERT INTO platform.identifier_counters(id,public_id,identifier_namespace_id,public_sequence,data_space_id,allocating_namespace_id,record_kind_id,last_issued_value)
    VALUES(counter_id,platform.format_public_id('SYS','SEQ',technical_number),system_issuer.id,technical_number,issuer.data_space_id,namespace_id,kind.id,0)
    ON CONFLICT(allocating_namespace_id,record_kind_id) DO NOTHING;
  END IF;
  UPDATE platform.identifier_counters SET last_issued_value=last_issued_value+1,last_committed_issue_at=statement_timestamp()
    WHERE allocating_namespace_id=namespace_id AND record_kind_id=kind.id AND last_issued_value<9223372036854775807
    RETURNING last_issued_value INTO n;
  IF NOT FOUND THEN RAISE EXCEPTION USING ERRCODE='22003',MESSAGE='Public number range exhausted'; END IF;
  public_id:=platform.format_public_id(issuer.namespace_code,kind.prefix_code,n); public_sequence:=n; RETURN NEXT;
END $function$;
--> statement-breakpoint
REVOKE ALL ON FUNCTION platform.format_public_id(text,text,bigint),platform.require_write_actor(),platform.guard_common_record(),platform.guard_public_identity(),platform.allocate_public_number(uuid,text,uuid) FROM PUBLIC,anon,authenticated,service_role,rikuj_runtime,rikuj_job,rikuj_bootstrap;
REVOKE ALL ON SEQUENCE platform.sys_counter_public_sequence FROM PUBLIC,anon,authenticated,service_role,rikuj_runtime,rikuj_job,rikuj_bootstrap;

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "organisation"."parties" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "organisation"."parties" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "organisation"."parties" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "organisation"."party_person_capacities" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "organisation"."party_person_capacities" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "organisation"."party_person_capacities" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "organisation"."party_relationships" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "organisation"."party_relationships" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "organisation"."party_relationships" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "organisation"."facilities" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "organisation"."facilities" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "organisation"."facilities" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "organisation"."operating_responsibilities" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "organisation"."operating_responsibilities" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "organisation"."operating_responsibilities" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "organisation"."sites" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "organisation"."sites" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "organisation"."sites" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "organisation"."facility_site_uses" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "organisation"."facility_site_uses" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "organisation"."facility_site_uses" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "organisation"."locations" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "organisation"."locations" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "organisation"."locations" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "organisation"."departments" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "organisation"."departments" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "organisation"."departments" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "organisation"."department_site_assignments" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "organisation"."department_site_assignments" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "organisation"."department_site_assignments" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "organisation"."service_definitions" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "organisation"."service_definitions" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "organisation"."service_definitions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "organisation"."service_offers" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "organisation"."service_offers" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "organisation"."service_offers" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "organisation"."service_location_uses" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "organisation"."service_location_uses" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "organisation"."service_location_uses" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "organisation"."work_engagements" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "organisation"."work_engagements" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "organisation"."work_engagements" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "organisation"."engagement_party_roles" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "organisation"."engagement_party_roles" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "organisation"."engagement_party_roles" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "organisation"."work_assignments" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "organisation"."work_assignments" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "organisation"."work_assignments" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "organisation"."professional_credentials" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "organisation"."professional_credentials" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "organisation"."professional_credentials" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "organisation"."credential_checks" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "organisation"."credential_checks" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "organisation"."credential_checks" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "organisation"."record_authority_scopes" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "organisation"."record_authority_scopes" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "organisation"."record_authority_scopes" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "organisation"."resource_scope_bindings" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "organisation"."resource_scope_bindings" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "organisation"."resource_scope_bindings" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "identity"."persons" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "identity"."persons" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "identity"."persons" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "identity"."address_sources" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "identity"."address_sources" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "identity"."address_sources" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "identity"."address_uses" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "identity"."address_uses" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "identity"."address_uses" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "identity"."contact_points" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "identity"."contact_points" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "identity"."contact_points" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "identity"."contact_uses" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "identity"."contact_uses" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "identity"."contact_uses" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "identity"."issuer_identifiers" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "identity"."issuer_identifiers" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "identity"."issuer_identifiers" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "patient"."patient_records" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "patient"."patient_records" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "patient"."patient_records" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "patient"."patient_related_persons" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "patient"."patient_related_persons" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "patient"."patient_related_persons" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "patient"."patient_particulars" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "patient"."patient_particulars" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "patient"."patient_particulars" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "scheduling"."service_sessions" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "scheduling"."service_sessions" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "scheduling"."service_sessions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "scheduling"."session_offer_links" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "scheduling"."session_offer_links" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "scheduling"."session_offer_links" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "scheduling"."appointment_requests" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "scheduling"."appointment_requests" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "scheduling"."appointment_requests" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "scheduling"."appointments" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "scheduling"."appointments" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "scheduling"."appointments" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "scheduling"."attendances" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "scheduling"."attendances" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "scheduling"."attendances" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "scheduling"."appointment_session_links" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "scheduling"."appointment_session_links" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "scheduling"."appointment_session_links" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "scheduling"."appointment_attendance_links" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "scheduling"."appointment_attendance_links" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "scheduling"."appointment_attendance_links" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "clinical"."inpatient_stays" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "clinical"."inpatient_stays" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "clinical"."inpatient_stays" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "clinical"."clinical_contacts" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "clinical"."clinical_contacts" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "clinical"."clinical_contacts" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "clinical"."clinical_participations" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "clinical"."clinical_participations" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "clinical"."clinical_participations" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "records"."evidence_versions" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "records"."evidence_versions" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "records"."evidence_versions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "iam"."actors" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "iam"."actors" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "iam"."actors" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "iam"."auth_identity_bindings" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "iam"."auth_identity_bindings" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "iam"."auth_identity_bindings" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "iam"."capability_definitions" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "iam"."capability_definitions" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "iam"."capability_definitions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "iam"."role_templates" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "iam"."role_templates" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "iam"."role_templates" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "iam"."role_template_versions" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "iam"."role_template_versions" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "iam"."role_template_versions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "iam"."role_capability_bindings" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "iam"."role_capability_bindings" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "iam"."role_capability_bindings" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "iam"."authority_policy_versions" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "iam"."authority_policy_versions" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "iam"."authority_policy_versions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "iam"."field_projection_versions" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "iam"."field_projection_versions" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "iam"."field_projection_versions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "iam"."access_scopes" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "iam"."access_scopes" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "iam"."access_scopes" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "iam"."access_scope_members" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "iam"."access_scope_members" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "iam"."access_scope_members" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "iam"."scoped_role_assignments" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "iam"."scoped_role_assignments" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "iam"."scoped_role_assignments" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "iam"."bounded_delegations" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "iam"."bounded_delegations" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "iam"."bounded_delegations" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "iam"."delegation_capabilities" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "iam"."delegation_capabilities" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "iam"."delegation_capabilities" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "iam"."individual_clinical_scopes" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "iam"."individual_clinical_scopes" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "iam"."individual_clinical_scopes" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "iam"."clinical_scope_credential_links" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "iam"."clinical_scope_credential_links" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "iam"."clinical_scope_credential_links" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "iam"."access_restrictions" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "iam"."access_restrictions" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "iam"."access_restrictions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "iam"."authority_requests" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "iam"."authority_requests" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "iam"."authority_requests" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "iam"."authority_decisions" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "iam"."authority_decisions" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "iam"."authority_decisions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "iam"."approved_execution_events" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "iam"."approved_execution_events" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "iam"."approved_execution_events" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "iam"."action_audit_events" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "iam"."action_audit_events" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "iam"."action_audit_events" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "iam"."bootstrap_authority_events" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "iam"."bootstrap_authority_events" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "iam"."bootstrap_authority_events" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "platform"."data_spaces" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "platform"."data_spaces" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "platform"."data_spaces" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "platform"."identifier_namespaces" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "platform"."identifier_namespaces" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "platform"."identifier_namespaces" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "platform"."record_kinds" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "platform"."record_kinds" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "platform"."record_kinds" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "platform"."record_fields" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "platform"."record_fields" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "platform"."record_fields" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "platform"."identifier_counters" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "platform"."identifier_counters" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "platform"."identifier_counters" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "platform"."record_references" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "platform"."record_references" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "platform"."record_references" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "platform"."logical_operations" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "platform"."logical_operations" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "platform"."logical_operations" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "reference"."code_sets" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "reference"."code_sets" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "reference"."code_sets" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "reference"."code_set_versions" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "reference"."code_set_versions" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "reference"."code_set_versions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "reference"."code_values" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "reference"."code_values" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "reference"."code_values" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "identity"."actor_person_links" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "identity"."actor_person_links" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "identity"."actor_person_links" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "iam"."authority_effect_revisions" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "iam"."authority_effect_revisions" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "iam"."authority_effect_revisions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "patient"."registration_revisions" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "patient"."registration_revisions" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "patient"."registration_revisions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "scheduling"."appointment_date_preferences" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "scheduling"."appointment_date_preferences" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "scheduling"."appointment_date_preferences" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "iam"."subject_representation_grants" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "iam"."subject_representation_grants" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "iam"."subject_representation_grants" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "iam"."support_access_sessions" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "iam"."support_access_sessions" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "iam"."support_access_sessions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "identity"."source_associations" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "identity"."source_associations" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "identity"."source_associations" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "coordination"."communications" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "coordination"."communications" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "coordination"."communications" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "coordination"."follow_up_items" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "coordination"."follow_up_items" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "coordination"."follow_up_items" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "coordination"."handoff_records" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "coordination"."handoff_records" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "coordination"."handoff_records" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "coordination"."follow_up_plan_item_links" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "coordination"."follow_up_plan_item_links" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "coordination"."follow_up_plan_item_links" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "clinical"."anatomical_targets" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "clinical"."anatomical_targets" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "clinical"."anatomical_targets" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "clinical"."findings" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "clinical"."findings" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "clinical"."findings" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "clinical"."clinical_assessments" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "clinical"."clinical_assessments" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "clinical"."clinical_assessments" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "clinical"."finding_target_links" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "clinical"."finding_target_links" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "clinical"."finding_target_links" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "clinical"."assessment_finding_links" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "clinical"."assessment_finding_links" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "clinical"."assessment_finding_links" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "clinical"."plan_versions" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "clinical"."plan_versions" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "clinical"."plan_versions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "clinical"."plan_item_intents" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "clinical"."plan_item_intents" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "clinical"."plan_item_intents" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "clinical"."plan_item_versions" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "clinical"."plan_item_versions" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "clinical"."plan_item_versions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "clinical"."performed_works" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "clinical"."performed_works" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "clinical"."performed_works" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "clinical"."work_plan_links" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "clinical"."work_plan_links" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "clinical"."work_plan_links" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "clinical"."plan_assessment_links" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "clinical"."plan_assessment_links" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "clinical"."plan_assessment_links" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "clinical"."plan_revision_links" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "clinical"."plan_revision_links" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "clinical"."plan_revision_links" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "clinical"."plan_intent_replacement_links" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "clinical"."plan_intent_replacement_links" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "clinical"."plan_intent_replacement_links" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "clinical"."plan_item_target_links" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "clinical"."plan_item_target_links" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "clinical"."plan_item_target_links" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "clinical"."work_target_links" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "clinical"."work_target_links" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "clinical"."work_target_links" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "clinical"."work_evidence_links" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "clinical"."work_evidence_links" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "clinical"."work_evidence_links" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "clinical"."clinical_reviews" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "clinical"."clinical_reviews" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "clinical"."clinical_reviews" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "clinical"."review_evidence_links" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "clinical"."review_evidence_links" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "clinical"."review_evidence_links" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "clinical"."contact_evidence_links" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "clinical"."contact_evidence_links" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "clinical"."contact_evidence_links" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "clinical"."assessment_evidence_links" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "clinical"."assessment_evidence_links" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "clinical"."assessment_evidence_links" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "clinical"."assessment_review_links" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "clinical"."assessment_review_links" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "clinical"."assessment_review_links" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "clinical"."plan_review_links" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "clinical"."plan_review_links" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "clinical"."plan_review_links" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "clinical"."scoped_care_decisions" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "clinical"."scoped_care_decisions" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "clinical"."scoped_care_decisions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "clinical"."plan_item_decision_links" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "clinical"."plan_item_decision_links" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "clinical"."plan_item_decision_links" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "clinical"."work_decision_links" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "clinical"."work_decision_links" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "clinical"."work_decision_links" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "clinical"."decision_evidence_links" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "clinical"."decision_evidence_links" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "clinical"."decision_evidence_links" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "clinical"."decision_communication_links" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "clinical"."decision_communication_links" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "clinical"."decision_communication_links" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "diagnostics"."specimens" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "diagnostics"."specimens" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "diagnostics"."specimens" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "diagnostics"."specimen_custodies" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "diagnostics"."specimen_custodies" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "diagnostics"."specimen_custodies" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "diagnostics"."specimen_derivation_links" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "diagnostics"."specimen_derivation_links" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "diagnostics"."specimen_derivation_links" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "diagnostics"."work_specimen_links" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "diagnostics"."work_specimen_links" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "diagnostics"."work_specimen_links" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "catalogue"."product_definitions" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "catalogue"."product_definitions" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "catalogue"."product_definitions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "supply"."device_units" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "supply"."device_units" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "supply"."device_units" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "supply"."device_uses" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "supply"."device_uses" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "supply"."device_uses" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "supply"."device_custodies" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "supply"."device_custodies" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "supply"."device_custodies" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "finance"."estimate_versions" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "finance"."estimate_versions" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "finance"."estimate_versions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "finance"."charge_items" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "finance"."charge_items" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "finance"."charge_items" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "finance"."bills" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "finance"."bills" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "finance"."bills" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "finance"."bill_items" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "finance"."bill_items" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "finance"."bill_items" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "finance"."estimate_plan_item_links" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "finance"."estimate_plan_item_links" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "finance"."estimate_plan_item_links" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "finance"."estimate_charge_links" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "finance"."estimate_charge_links" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "finance"."estimate_charge_links" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "finance"."charge_work_links" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "finance"."charge_work_links" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "finance"."charge_work_links" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "finance"."bill_item_charge_links" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "finance"."bill_item_charge_links" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "finance"."bill_item_charge_links" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "finance"."collections" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "finance"."collections" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "finance"."collections" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "finance"."payment_allocations" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "finance"."payment_allocations" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "finance"."payment_allocations" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "finance"."refund_requests" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "finance"."refund_requests" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "finance"."refund_requests" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "finance"."refund_decisions" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "finance"."refund_decisions" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "finance"."refund_decisions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "finance"."refund_payouts" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "finance"."refund_payouts" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "finance"."refund_payouts" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "finance"."refund_request_collection_links" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "finance"."refund_request_collection_links" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "finance"."refund_request_collection_links" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "finance"."refund_payout_collection_links" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "finance"."refund_payout_collection_links" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "finance"."refund_payout_collection_links" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "records"."evidence_revision_links" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "records"."evidence_revision_links" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "records"."evidence_revision_links" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "records"."disclosure_requests" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "records"."disclosure_requests" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "records"."disclosure_requests" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "records"."disclosure_selection_items" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "records"."disclosure_selection_items" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "records"."disclosure_selection_items" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "records"."disclosure_delivery_events" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "records"."disclosure_delivery_events" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "records"."disclosure_delivery_events" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "organisation"."registration_applications" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "organisation"."registration_applications" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "organisation"."registration_applications" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "organisation"."registration_grants" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "organisation"."registration_grants" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "organisation"."registration_grants" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "organisation"."opening_projects" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "organisation"."opening_projects" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "organisation"."opening_projects" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "organisation"."readiness_items" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "organisation"."readiness_items" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "organisation"."readiness_items" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "commercial"."customer_accounts" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "commercial"."customer_accounts" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "commercial"."customer_accounts" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "commercial"."agreement_versions" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "commercial"."agreement_versions" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "commercial"."agreement_versions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "commercial"."agreement_services" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "commercial"."agreement_services" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "commercial"."agreement_services" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "commercial"."partner_agreement_versions" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "commercial"."partner_agreement_versions" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "commercial"."partner_agreement_versions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "organisation"."credential_evidence_links" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "organisation"."credential_evidence_links" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "organisation"."credential_evidence_links" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "organisation"."credential_review_items" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "organisation"."credential_review_items" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "organisation"."credential_review_items" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "iam"."domain_effect_bindings" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "iam"."domain_effect_bindings" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "iam"."domain_effect_bindings" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "patient"."identity_review_cases" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "patient"."identity_review_cases" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "patient"."identity_review_cases" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "patient"."particular_change_requests" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "patient"."particular_change_requests" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "patient"."particular_change_requests" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "patient"."identifier_associations" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "patient"."identifier_associations" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "patient"."identifier_associations" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "patient"."communication_preferences" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "patient"."communication_preferences" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "patient"."communication_preferences" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "scheduling"."resource_calendars" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "scheduling"."resource_calendars" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "scheduling"."resource_calendars" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "scheduling"."availability_intervals" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "scheduling"."availability_intervals" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "scheduling"."availability_intervals" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "scheduling"."reservations" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "scheduling"."reservations" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "scheduling"."reservations" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "scheduling"."booking_changes" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "scheduling"."booking_changes" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "scheduling"."booking_changes" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "scheduling"."queue_definitions" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "scheduling"."queue_definitions" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "scheduling"."queue_definitions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "scheduling"."queue_entries" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "scheduling"."queue_entries" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "scheduling"."queue_entries" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "scheduling"."queue_events" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "scheduling"."queue_events" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "scheduling"."queue_events" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "coordination"."work_items" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "coordination"."work_items" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "coordination"."work_items" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "coordination"."assignment_events" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "coordination"."assignment_events" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "coordination"."assignment_events" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "coordination"."blocker_links" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "coordination"."blocker_links" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "coordination"."blocker_links" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "coordination"."conversations" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "coordination"."conversations" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "coordination"."conversations" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "coordination"."messages" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "coordination"."messages" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "coordination"."messages" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "coordination"."message_audiences" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "coordination"."message_audiences" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "coordination"."message_audiences" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "coordination"."message_attachments" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "coordination"."message_attachments" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "coordination"."message_attachments" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "clinical"."note_versions" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "clinical"."note_versions" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "clinical"."note_versions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "clinical"."attestations" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "clinical"."attestations" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "clinical"."attestations" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "clinical"."history_items" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "clinical"."history_items" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "clinical"."history_items" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "clinical"."allergy_statements" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "clinical"."allergy_statements" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "clinical"."allergy_statements" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "clinical"."medicine_use_statements" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "clinical"."medicine_use_statements" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "clinical"."medicine_use_statements" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "clinical"."medicine_reconciliations" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "clinical"."medicine_reconciliations" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "clinical"."medicine_reconciliations" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "clinical"."medicine_reconciliation_items" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "clinical"."medicine_reconciliation_items" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "clinical"."medicine_reconciliation_items" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "clinical"."longitudinal_problem_links" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "clinical"."longitudinal_problem_links" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "clinical"."longitudinal_problem_links" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "clinical"."measurement_series" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "clinical"."measurement_series" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "clinical"."measurement_series" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "clinical"."measurement_series_items" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "clinical"."measurement_series_items" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "clinical"."measurement_series_items" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "clinical"."order_versions" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "clinical"."order_versions" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "clinical"."order_versions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "clinical"."order_items" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "clinical"."order_items" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "clinical"."order_items" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "clinical"."order_item_events" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "clinical"."order_item_events" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "clinical"."order_item_events" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "clinical"."prescription_versions" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "clinical"."prescription_versions" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "clinical"."prescription_versions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "clinical"."prescription_items" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "clinical"."prescription_items" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "clinical"."prescription_items" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "clinical"."care_courses" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "clinical"."care_courses" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "clinical"."care_courses" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "clinical"."course_session_links" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "clinical"."course_session_links" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "clinical"."course_session_links" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "clinical"."anatomical_charts" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "clinical"."anatomical_charts" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "clinical"."anatomical_charts" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "clinical"."chart_target_links" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "clinical"."chart_target_links" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "clinical"."chart_target_links" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "clinical"."patient_context_links" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "clinical"."patient_context_links" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "clinical"."patient_context_links" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "clinical"."protocol_version_references" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "clinical"."protocol_version_references" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "clinical"."protocol_version_references" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "hospital"."admission_requests" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "hospital"."admission_requests" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "hospital"."admission_requests" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "hospital"."admission_decisions" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "hospital"."admission_decisions" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "hospital"."admission_decisions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "hospital"."bed_positions" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "hospital"."bed_positions" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "hospital"."bed_positions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "hospital"."bed_allocations" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "hospital"."bed_allocations" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "hospital"."bed_allocations" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "hospital"."occupancy_events" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "hospital"."occupancy_events" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "hospital"."occupancy_events" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "hospital"."care_team_assignments" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "hospital"."care_team_assignments" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "hospital"."care_team_assignments" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "hospital"."capacity_observations" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "hospital"."capacity_observations" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "hospital"."capacity_observations" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "hospital"."nursing_assignments" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "hospital"."nursing_assignments" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "hospital"."nursing_assignments" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "hospital"."shift_endorsements" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "hospital"."shift_endorsements" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "hospital"."shift_endorsements" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "hospital"."administration_schedules" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "hospital"."administration_schedules" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "hospital"."administration_schedules" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "hospital"."medicine_administrations" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "hospital"."medicine_administrations" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "hospital"."medicine_administrations" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "hospital"."administration_clarifications" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "hospital"."administration_clarifications" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "hospital"."administration_clarifications" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "hospital"."emergency_presentations" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "hospital"."emergency_presentations" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "hospital"."emergency_presentations" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "hospital"."triage_assessments" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "hospital"."triage_assessments" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "hospital"."triage_assessments" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "hospital"."escalation_requests" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "hospital"."escalation_requests" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "hospital"."escalation_requests" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "hospital"."day_care_occurrences" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "hospital"."day_care_occurrences" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "hospital"."day_care_occurrences" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "hospital"."procedure_bookings" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "hospital"."procedure_bookings" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "hospital"."procedure_bookings" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "hospital"."procedure_events" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "hospital"."procedure_events" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "hospital"."procedure_events" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "hospital"."anaesthesia_records" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "hospital"."anaesthesia_records" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "hospital"."anaesthesia_records" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "supply"."sterile_sets" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "supply"."sterile_sets" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "supply"."sterile_sets" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "supply"."sterilisation_cycles" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "supply"."sterilisation_cycles" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "supply"."sterilisation_cycles" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "supply"."sterile_set_cycles" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "supply"."sterile_set_cycles" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "supply"."sterile_set_cycles" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "supply"."sterile_set_uses" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "supply"."sterile_set_uses" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "supply"."sterile_set_uses" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "hospital"."discharge_decisions" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "hospital"."discharge_decisions" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "hospital"."discharge_decisions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "hospital"."discharge_summary_versions" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "hospital"."discharge_summary_versions" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "hospital"."discharge_summary_versions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "hospital"."discharge_handovers" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "hospital"."discharge_handovers" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "hospital"."discharge_handovers" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "hospital"."departures" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "hospital"."departures" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "hospital"."departures" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "hospital"."bed_readiness_events" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "hospital"."bed_readiness_events" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "hospital"."bed_readiness_events" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "clinical"."pregnancy_contexts" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "clinical"."pregnancy_contexts" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "clinical"."pregnancy_contexts" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "hospital"."delivery_events" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "hospital"."delivery_events" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "hospital"."delivery_events" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "hospital"."newborn_links" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "hospital"."newborn_links" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "hospital"."newborn_links" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "hospital"."death_records" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "hospital"."death_records" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "hospital"."death_records" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "hospital"."certificate_issues" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "hospital"."certificate_issues" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "hospital"."certificate_issues" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "hospital"."body_custody_events" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "hospital"."body_custody_events" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "hospital"."body_custody_events" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "diagnostics"."lab_accessions" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "diagnostics"."lab_accessions" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "diagnostics"."lab_accessions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "diagnostics"."specimen_containers" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "diagnostics"."specimen_containers" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "diagnostics"."specimen_containers" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "diagnostics"."lab_test_items" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "diagnostics"."lab_test_items" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "diagnostics"."lab_test_items" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "diagnostics"."material_acceptance_events" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "diagnostics"."material_acceptance_events" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "diagnostics"."material_acceptance_events" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "diagnostics"."material_loans" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "diagnostics"."material_loans" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "diagnostics"."material_loans" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "diagnostics"."analysis_runs" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "diagnostics"."analysis_runs" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "diagnostics"."analysis_runs" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "diagnostics"."run_test_items" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "diagnostics"."run_test_items" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "diagnostics"."run_test_items" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "diagnostics"."quality_control_observations" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "diagnostics"."quality_control_observations" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "diagnostics"."quality_control_observations" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "diagnostics"."lab_result_items" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "diagnostics"."lab_result_items" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "diagnostics"."lab_result_items" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "diagnostics"."report_versions" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "diagnostics"."report_versions" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "diagnostics"."report_versions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "diagnostics"."report_result_links" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "diagnostics"."report_result_links" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "diagnostics"."report_result_links" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "diagnostics"."result_notifications" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "diagnostics"."result_notifications" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "diagnostics"."result_notifications" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "diagnostics"."imaging_studies" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "diagnostics"."imaging_studies" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "diagnostics"."imaging_studies" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "diagnostics"."study_objects" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "diagnostics"."study_objects" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "diagnostics"."study_objects" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "diagnostics"."study_report_links" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "diagnostics"."study_report_links" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "diagnostics"."study_report_links" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "diagnostics"."functional_recordings" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "diagnostics"."functional_recordings" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "diagnostics"."functional_recordings" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "blood"."donor_records" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "blood"."donor_records" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "blood"."donor_records" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "blood"."donation_events" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "blood"."donation_events" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "blood"."donation_events" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "blood"."components" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "blood"."components" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "blood"."components" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "blood"."screening_results" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "blood"."screening_results" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "blood"."screening_results" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "blood"."compatibility_requests" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "blood"."compatibility_requests" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "blood"."compatibility_requests" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "blood"."compatibility_results" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "blood"."compatibility_results" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "blood"."compatibility_results" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "blood"."component_events" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "blood"."component_events" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "blood"."component_events" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "blood"."transfusion_events" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "blood"."transfusion_events" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "blood"."transfusion_events" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "catalogue"."medicine_definitions" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "catalogue"."medicine_definitions" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "catalogue"."medicine_definitions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "catalogue"."product_presentations" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "catalogue"."product_presentations" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "catalogue"."product_presentations" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "pharmacy"."dispensing_events" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "pharmacy"."dispensing_events" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "pharmacy"."dispensing_events" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "pharmacy"."dispensed_items" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "pharmacy"."dispensed_items" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "pharmacy"."dispensed_items" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "pharmacy"."supply_returns" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "pharmacy"."supply_returns" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "pharmacy"."supply_returns" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "supply"."purchase_requests" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "supply"."purchase_requests" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "supply"."purchase_requests" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "supply"."purchase_order_versions" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "supply"."purchase_order_versions" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "supply"."purchase_order_versions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "supply"."purchase_order_items" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "supply"."purchase_order_items" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "supply"."purchase_order_items" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "supply"."goods_receipts" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "supply"."goods_receipts" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "supply"."goods_receipts" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "supply"."goods_receipt_items" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "supply"."goods_receipt_items" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "supply"."goods_receipt_items" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "supply"."supplier_returns" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "supply"."supplier_returns" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "supply"."supplier_returns" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "supply"."unit_conversions" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "supply"."unit_conversions" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "supply"."unit_conversions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "supply"."stock_lots" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "supply"."stock_lots" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "supply"."stock_lots" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "supply"."stock_movements" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "supply"."stock_movements" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "supply"."stock_movements" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "supply"."stock_reservations" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "supply"."stock_reservations" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "supply"."stock_reservations" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "supply"."stock_counts" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "supply"."stock_counts" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "supply"."stock_counts" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "supply"."recall_events" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "supply"."recall_events" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "supply"."recall_events" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "supply"."recall_lot_links" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "supply"."recall_lot_links" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "supply"."recall_lot_links" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "supply"."storage_observations" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "supply"."storage_observations" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "supply"."storage_observations" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "supply"."asset_commissioning_events" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "supply"."asset_commissioning_events" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "supply"."asset_commissioning_events" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "supply"."maintenance_plans" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "supply"."maintenance_plans" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "supply"."maintenance_plans" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "supply"."maintenance_events" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "supply"."maintenance_events" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "supply"."maintenance_events" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "finance"."tariff_versions" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "finance"."tariff_versions" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "finance"."tariff_versions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "finance"."tariff_items" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "finance"."tariff_items" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "finance"."tariff_items" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "finance"."package_versions" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "finance"."package_versions" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "finance"."package_versions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "finance"."package_items" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "finance"."package_items" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "finance"."package_items" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "finance"."bill_adjustments" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "finance"."bill_adjustments" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "finance"."bill_adjustments" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "finance"."financial_document_numbers" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "finance"."financial_document_numbers" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "finance"."financial_document_numbers" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "finance"."authority_periods" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "finance"."authority_periods" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "finance"."authority_periods" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "finance"."responsibility_portions" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "finance"."responsibility_portions" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "finance"."responsibility_portions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "finance"."source_balance_snapshots" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "finance"."source_balance_snapshots" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "finance"."source_balance_snapshots" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "finance"."balance_reconciliations" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "finance"."balance_reconciliations" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "finance"."balance_reconciliations" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "finance"."effect_versions" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "finance"."effect_versions" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "finance"."effect_versions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "finance"."movement_evidence" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "finance"."movement_evidence" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "finance"."movement_evidence" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "finance"."allocation_corrections" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "finance"."allocation_corrections" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "finance"."allocation_corrections" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "finance"."ledger_accounts" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "finance"."ledger_accounts" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "finance"."ledger_accounts" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "finance"."journal_entries" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "finance"."journal_entries" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "finance"."journal_entries" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "finance"."journal_lines" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "finance"."journal_lines" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "finance"."journal_lines" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "finance"."bank_transactions" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "finance"."bank_transactions" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "finance"."bank_transactions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "finance"."bank_matches" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "finance"."bank_matches" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "finance"."bank_matches" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "finance"."cash_handovers" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "finance"."cash_handovers" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "finance"."cash_handovers" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "finance"."supplier_invoices" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "finance"."supplier_invoices" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "finance"."supplier_invoices" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "finance"."supplier_invoice_items" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "finance"."supplier_invoice_items" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "finance"."supplier_invoice_items" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "finance"."period_closes" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "finance"."period_closes" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "finance"."period_closes" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "finance"."receivable_items" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "finance"."receivable_items" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "finance"."receivable_items" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "finance"."statement_versions" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "finance"."statement_versions" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "finance"."statement_versions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "finance"."statement_items" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "finance"."statement_items" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "finance"."statement_items" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "finance"."payment_plan_versions" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "finance"."payment_plan_versions" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "finance"."payment_plan_versions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "finance"."payment_plan_instalments" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "finance"."payment_plan_instalments" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "finance"."payment_plan_instalments" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "finance"."disputes" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "finance"."disputes" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "finance"."disputes" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "finance"."outreach_holds" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "finance"."outreach_holds" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "finance"."outreach_holds" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "funding"."payer_registry" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "funding"."payer_registry" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "funding"."payer_registry" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "funding"."payer_aliases" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "funding"."payer_aliases" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "funding"."payer_aliases" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "funding"."plan_versions" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "funding"."plan_versions" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "funding"."plan_versions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "funding"."participation_periods" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "funding"."participation_periods" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "funding"."participation_periods" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "funding"."coverages" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "funding"."coverages" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "funding"."coverages" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "funding"."coverage_coordination" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "funding"."coverage_coordination" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "funding"."coverage_coordination" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "funding"."coverage_assertions" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "funding"."coverage_assertions" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "funding"."coverage_assertions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "funding"."eligibility_checks" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "funding"."eligibility_checks" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "funding"."eligibility_checks" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "funding"."eligibility_verifications" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "funding"."eligibility_verifications" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "funding"."eligibility_verifications" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "funding"."authorisation_cases" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "funding"."authorisation_cases" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "funding"."authorisation_cases" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "funding"."authorisation_requests" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "funding"."authorisation_requests" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "funding"."authorisation_requests" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "funding"."authorisation_outcomes" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "funding"."authorisation_outcomes" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "funding"."authorisation_outcomes" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "funding"."authorisation_limits" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "funding"."authorisation_limits" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "funding"."authorisation_limits" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "funding"."authorisation_utilisations" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "funding"."authorisation_utilisations" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "funding"."authorisation_utilisations" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "funding"."claim_cases" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "funding"."claim_cases" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "funding"."claim_cases" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "funding"."claim_packet_versions" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "funding"."claim_packet_versions" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "funding"."claim_packet_versions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "funding"."claim_items" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "funding"."claim_items" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "funding"."claim_items" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "funding"."claim_document_links" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "funding"."claim_document_links" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "funding"."claim_document_links" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "funding"."claim_submissions" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "funding"."claim_submissions" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "funding"."claim_submissions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "funding"."claim_queries" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "funding"."claim_queries" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "funding"."claim_queries" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "funding"."claim_decisions" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "funding"."claim_decisions" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "funding"."claim_decisions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "funding"."claim_appeals" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "funding"."claim_appeals" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "funding"."claim_appeals" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "funding"."settlement_items" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "funding"."settlement_items" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "funding"."settlement_items" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "funding"."route_requirements" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "funding"."route_requirements" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "funding"."route_requirements" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "funding"."claim_deadline_instances" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "funding"."claim_deadline_instances" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "funding"."claim_deadline_instances" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "funding"."credit_authorities" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "funding"."credit_authorities" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "funding"."credit_authorities" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "funding"."assistance_requests" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "funding"."assistance_requests" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "funding"."assistance_requests" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "funding"."assistance_decisions" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "funding"."assistance_decisions" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "funding"."assistance_decisions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "funding"."benefit_applications" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "funding"."benefit_applications" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "funding"."benefit_applications" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "funding"."fund_movements" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "funding"."fund_movements" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "funding"."fund_movements" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "coordination"."referral_requests" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "coordination"."referral_requests" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "coordination"."referral_requests" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "coordination"."referral_responses" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "coordination"."referral_responses" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "coordination"."referral_responses" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "coordination"."transfer_packets" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "coordination"."transfer_packets" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "coordination"."transfer_packets" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "coordination"."transfer_packet_items" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "coordination"."transfer_packet_items" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "coordination"."transfer_packet_items" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "coordination"."receiving_events" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "coordination"."receiving_events" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "coordination"."receiving_events" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "coordination"."transport_trips" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "coordination"."transport_trips" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "coordination"."transport_trips" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "community"."service_requests" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "community"."service_requests" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "community"."service_requests" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "community"."care_assignments" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "community"."care_assignments" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "community"."care_assignments" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "community"."field_occurrences" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "community"."field_occurrences" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "community"."field_occurrences" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "community"."rental_periods" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "community"."rental_periods" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "community"."rental_periods" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "workforce"."positions" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "workforce"."positions" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "workforce"."positions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "workforce"."applications" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "workforce"."applications" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "workforce"."applications" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "workforce"."offers" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "workforce"."offers" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "workforce"."offers" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "workforce"."roster_entries" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "workforce"."roster_entries" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "workforce"."roster_entries" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "workforce"."attendance_events" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "workforce"."attendance_events" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "workforce"."attendance_events" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "workforce"."leave_decisions" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "workforce"."leave_decisions" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "workforce"."leave_decisions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "workforce"."training_records" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "workforce"."training_records" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "workforce"."training_records" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "workforce"."pay_input_versions" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "workforce"."pay_input_versions" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "workforce"."pay_input_versions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "workforce"."pay_settlements" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "workforce"."pay_settlements" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "workforce"."pay_settlements" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "workforce"."exit_cases" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "workforce"."exit_cases" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "workforce"."exit_cases" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "support"."service_requests" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "support"."service_requests" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "support"."service_requests" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "support"."utility_events" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "support"."utility_events" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "support"."utility_events" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "support"."cleaning_events" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "support"."cleaning_events" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "support"."cleaning_events" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "support"."linen_movements" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "support"."linen_movements" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "support"."linen_movements" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "support"."diet_instructions" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "support"."diet_instructions" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "support"."diet_instructions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "support"."meal_fulfilments" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "support"."meal_fulfilments" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "support"."meal_fulfilments" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "support"."waste_movements" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "support"."waste_movements" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "support"."waste_movements" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "support"."waste_disposal_evidence" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "support"."waste_disposal_evidence" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "support"."waste_disposal_evidence" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "support"."incidents" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "support"."incidents" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "support"."incidents" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "support"."grievances" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "support"."grievances" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "support"."grievances" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "support"."investigations" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "support"."investigations" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "support"."investigations" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "support"."improvement_actions" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "support"."improvement_actions" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "support"."improvement_actions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "records"."upload_sessions" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "records"."upload_sessions" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "records"."upload_sessions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "records"."file_objects" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "records"."file_objects" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "records"."file_objects" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "records"."file_checks" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "records"."file_checks" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "records"."file_checks" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "records"."evidence_file_links" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "records"."evidence_file_links" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "records"."evidence_file_links" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "records"."rendition_links" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "records"."rendition_links" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "records"."rendition_links" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "records"."retention_rules" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "records"."retention_rules" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "records"."retention_rules" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "records"."record_holds" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "records"."record_holds" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "records"."record_holds" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "records"."disposition_events" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "records"."disposition_events" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "records"."disposition_events" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "records"."consent_decisions" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "records"."consent_decisions" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "records"."consent_decisions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "records"."redaction_versions" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "records"."redaction_versions" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "records"."redaction_versions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "records"."external_receipts" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "records"."external_receipts" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "records"."external_receipts" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "integration"."connections" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "integration"."connections" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "integration"."connections" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "integration"."operation_attempts" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "integration"."operation_attempts" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "integration"."operation_attempts" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "integration"."outbox_items" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "integration"."outbox_items" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "integration"."outbox_items" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "integration"."inbox_receipts" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "integration"."inbox_receipts" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "integration"."inbox_receipts" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "integration"."reconciliation_cases" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "integration"."reconciliation_cases" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "integration"."reconciliation_cases" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "integration"."mapping_versions" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "integration"."mapping_versions" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "integration"."mapping_versions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "integration"."intake_batches" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "integration"."intake_batches" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "integration"."intake_batches" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "integration"."intake_items" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "integration"."intake_items" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "integration"."intake_items" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "workflow"."definition_versions" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "workflow"."definition_versions" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "workflow"."definition_versions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "workflow"."transition_rules" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "workflow"."transition_rules" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "workflow"."transition_rules" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "workflow"."state_events" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "workflow"."state_events" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "workflow"."state_events" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "workflow"."external_status_observations" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "workflow"."external_status_observations" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "workflow"."external_status_observations" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "reference"."terminology_releases" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "reference"."terminology_releases" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "reference"."terminology_releases" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "reference"."terminology_concepts" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "reference"."terminology_concepts" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "reference"."terminology_concepts" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "reference"."concept_designations" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "reference"."concept_designations" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "reference"."concept_designations" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "reference"."concept_relations" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "reference"."concept_relations" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "reference"."concept_relations" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "applications"."channel_memberships" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "applications"."channel_memberships" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "applications"."channel_memberships" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "applications"."preference_versions" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "applications"."preference_versions" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "applications"."preference_versions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "applications"."saved_views" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "applications"."saved_views" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "applications"."saved_views" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "applications"."public_content_versions" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "applications"."public_content_versions" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "applications"."public_content_versions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "applications"."public_enquiries" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "applications"."public_enquiries" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "applications"."public_enquiries" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "applications"."support_cases" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "applications"."support_cases" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "applications"."support_cases" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "applications"."software_adoption_records" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "applications"."software_adoption_records" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "applications"."software_adoption_records" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "communication"."template_versions" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "communication"."template_versions" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "communication"."template_versions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "communication"."notification_intents" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "communication"."notification_intents" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "communication"."notification_intents" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "communication"."delivery_attempts" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "communication"."delivery_attempts" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "communication"."delivery_attempts" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "analytics"."metric_definition_versions" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "analytics"."metric_definition_versions" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "analytics"."metric_definition_versions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "analytics"."report_definition_versions" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "analytics"."report_definition_versions" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "analytics"."report_definition_versions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "analytics"."report_runs" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "analytics"."report_runs" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "analytics"."report_runs" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "analytics"."metric_observations" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "analytics"."metric_observations" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "analytics"."metric_observations" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "analytics"."export_deliveries" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "analytics"."export_deliveries" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "analytics"."export_deliveries" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "analytics"."insight_reviews" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "analytics"."insight_reviews" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "analytics"."insight_reviews" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "automation"."definition_versions" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "automation"."definition_versions" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "automation"."definition_versions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "automation"."runs" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "automation"."runs" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "automation"."runs" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "automation"."step_attempts" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "automation"."step_attempts" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "automation"."step_attempts" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "automation"."knowledge_versions" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "automation"."knowledge_versions" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "automation"."knowledge_versions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "automation"."knowledge_source_links" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "automation"."knowledge_source_links" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "automation"."knowledge_source_links" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "automation"."input_selections" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "automation"."input_selections" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "automation"."input_selections" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "automation"."model_invocations" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "automation"."model_invocations" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "automation"."model_invocations" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "automation"."evaluations" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "automation"."evaluations" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "automation"."evaluations" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "automation"."proposal_reviews" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "automation"."proposal_reviews" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "automation"."proposal_reviews" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "commercial"."product_entitlement_versions" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "commercial"."product_entitlement_versions" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "commercial"."product_entitlement_versions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "commercial"."company_invoice_versions" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "commercial"."company_invoice_versions" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "commercial"."company_invoice_versions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "commercial"."company_invoice_items" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "commercial"."company_invoice_items" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "commercial"."company_invoice_items" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "commercial"."company_payment_allocations" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "commercial"."company_payment_allocations" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "commercial"."company_payment_allocations" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "supply"."sterile_set_items" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "supply"."sterile_set_items" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "supply"."sterile_set_items" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "supply"."purchase_request_items" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "supply"."purchase_request_items" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "supply"."purchase_request_items" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "finance"."supplier_payment_allocations" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "finance"."supplier_payment_allocations" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "finance"."supplier_payment_allocations" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "finance"."close_exceptions" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "finance"."close_exceptions" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "finance"."close_exceptions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "funding"."authorisation_clarifications" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "funding"."authorisation_clarifications" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "funding"."authorisation_clarifications" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "hospital"."census_observations" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "hospital"."census_observations" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "hospital"."census_observations" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "funding"."policy_versions" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "funding"."policy_versions" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "funding"."policy_versions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "funding"."policy_memberships" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "funding"."policy_memberships" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "funding"."policy_memberships" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "clinical"."reproductive_cycles" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "clinical"."reproductive_cycles" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "clinical"."reproductive_cycles" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "clinical"."reproductive_material_events" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "clinical"."reproductive_material_events" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "clinical"."reproductive_material_events" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "clinical"."oncology_stage_statements" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "clinical"."oncology_stage_statements" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "clinical"."oncology_stage_statements" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "clinical"."radiotherapy_plan_versions" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "clinical"."radiotherapy_plan_versions" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "clinical"."radiotherapy_plan_versions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "clinical"."radiotherapy_delivery_events" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "clinical"."radiotherapy_delivery_events" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "clinical"."radiotherapy_delivery_events" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "clinical"."dialysis_session_contexts" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "clinical"."dialysis_session_contexts" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "clinical"."dialysis_session_contexts" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "clinical"."transplant_pathway_events" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "clinical"."transplant_pathway_events" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "clinical"."transplant_pathway_events" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "clinical"."programme_enrolments" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "clinical"."programme_enrolments" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "clinical"."programme_enrolments" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "clinical"."exposure_assertions" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "clinical"."exposure_assertions" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "clinical"."exposure_assertions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "diagnostics"."microbiology_result_components" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "diagnostics"."microbiology_result_components" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "diagnostics"."microbiology_result_components" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "records"."disclosure_proposal_versions" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "records"."disclosure_proposal_versions" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "records"."disclosure_proposal_versions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "records"."disclosure_proposal_items" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "records"."disclosure_proposal_items" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "records"."disclosure_proposal_items" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "coordination"."work_queues" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "coordination"."work_queues" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "coordination"."work_queues" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "coordination"."queue_memberships" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "coordination"."queue_memberships" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "coordination"."queue_memberships" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "applications"."option_presentation_versions" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "applications"."option_presentation_versions" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "applications"."option_presentation_versions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "applications"."page_configuration_versions" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "applications"."page_configuration_versions" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "applications"."page_configuration_versions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
CREATE TRIGGER rikuj_common_record BEFORE INSERT OR UPDATE OR DELETE ON "funding"."verification_scope_items" FOR EACH ROW EXECUTE FUNCTION platform.guard_common_record();
CREATE TRIGGER rikuj_no_truncate BEFORE TRUNCATE ON "funding"."verification_scope_items" FOR EACH STATEMENT EXECUTE FUNCTION platform.guard_common_record();
CREATE CONSTRAINT TRIGGER rikuj_public_identity AFTER INSERT OR UPDATE ON "funding"."verification_scope_items" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_public_identity();

--> statement-breakpoint
RESET ROLE;
