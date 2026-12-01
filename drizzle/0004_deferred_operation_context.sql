-- Forward correction: operation/counter/root cycles close at commit, never through a fake operation.
SET LOCAL ROLE rikuj_owner;
--> statement-breakpoint
CREATE OR REPLACE FUNCTION platform.guard_common_record()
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
    PERFORM 1 FROM platform.logical_operations o WHERE o.id=operation
      AND (o.acting_actor_id<>writer OR o.command_key<>action OR o.data_space_id IS DISTINCT FROM space OR o.completed_at IS NOT NULL);
    IF FOUND THEN RAISE EXCEPTION USING ERRCODE='42501',MESSAGE='Operation context mismatch or already completed'; END IF;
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
    IF TG_TABLE_SCHEMA='platform' AND TG_TABLE_NAME='logical_operations' THEN
      IF NEW.acting_actor_id IS DISTINCT FROM OLD.acting_actor_id OR NEW.command_key IS DISTINCT FROM OLD.command_key
        OR NEW.idempotency_key IS DISTINCT FROM OLD.idempotency_key OR NEW.input_digest IS DISTINCT FROM OLD.input_digest
        OR NEW.input_contract_revision IS DISTINCT FROM OLD.input_contract_revision OR NEW.data_space_id IS DISTINCT FROM OLD.data_space_id THEN
        RAISE EXCEPTION USING ERRCODE='23514',MESSAGE='Operation input identity is immutable';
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
CREATE FUNCTION platform.guard_write_operation()
RETURNS trigger LANGUAGE plpgsql SECURITY INVOKER SET search_path=pg_catalog AS $function$
DECLARE writer uuid; operation uuid; action text; space uuid;
BEGIN
  writer:=platform.require_write_actor();
  operation:=nullif(current_setting('rikuj.operation_id',true),'')::uuid;
  action:=nullif(current_setting('rikuj.command_key',true),'');
  space:=nullif(current_setting('rikuj.data_space_id',true),'')::uuid;
  PERFORM 1 FROM platform.logical_operations o WHERE o.id=operation AND o.acting_actor_id=writer
    AND o.command_key=action AND o.data_space_id IS NOT DISTINCT FROM space;
  IF NOT FOUND THEN RAISE EXCEPTION USING ERRCODE='42501',MESSAGE='Write has no attributable matching operation at commit'; END IF;
  RETURN NEW;
END $function$;
REVOKE ALL ON FUNCTION platform.guard_write_operation() FROM PUBLIC,anon,authenticated,service_role,rikuj_runtime,rikuj_job,rikuj_bootstrap;

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "organisation"."parties" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "organisation"."party_person_capacities" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "organisation"."party_relationships" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "organisation"."facilities" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "organisation"."operating_responsibilities" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "organisation"."sites" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "organisation"."facility_site_uses" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "organisation"."locations" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "organisation"."departments" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "organisation"."department_site_assignments" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "organisation"."service_definitions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "organisation"."service_offers" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "organisation"."service_location_uses" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "organisation"."work_engagements" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "organisation"."engagement_party_roles" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "organisation"."work_assignments" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "organisation"."professional_credentials" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "organisation"."credential_checks" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "organisation"."record_authority_scopes" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "organisation"."resource_scope_bindings" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "identity"."persons" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "identity"."address_sources" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "identity"."address_uses" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "identity"."contact_points" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "identity"."contact_uses" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "identity"."issuer_identifiers" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "patient"."patient_records" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "patient"."patient_related_persons" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "patient"."patient_particulars" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "scheduling"."service_sessions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "scheduling"."session_offer_links" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "scheduling"."appointment_requests" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "scheduling"."appointments" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "scheduling"."attendances" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "scheduling"."appointment_session_links" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "scheduling"."appointment_attendance_links" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "clinical"."inpatient_stays" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "clinical"."clinical_contacts" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "clinical"."clinical_participations" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "records"."evidence_versions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "iam"."actors" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "iam"."auth_identity_bindings" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "iam"."capability_definitions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "iam"."role_templates" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "iam"."role_template_versions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "iam"."role_capability_bindings" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "iam"."authority_policy_versions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "iam"."field_projection_versions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "iam"."access_scopes" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "iam"."access_scope_members" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "iam"."scoped_role_assignments" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "iam"."bounded_delegations" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "iam"."delegation_capabilities" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "iam"."individual_clinical_scopes" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "iam"."clinical_scope_credential_links" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "iam"."access_restrictions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "iam"."authority_requests" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "iam"."authority_decisions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "iam"."approved_execution_events" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "iam"."action_audit_events" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "iam"."bootstrap_authority_events" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "platform"."data_spaces" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "platform"."identifier_namespaces" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "platform"."record_kinds" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "platform"."record_fields" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "platform"."identifier_counters" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "platform"."record_references" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "platform"."logical_operations" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "reference"."code_sets" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "reference"."code_set_versions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "reference"."code_values" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "identity"."actor_person_links" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "iam"."authority_effect_revisions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "patient"."registration_revisions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "scheduling"."appointment_date_preferences" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "iam"."subject_representation_grants" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "iam"."support_access_sessions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "identity"."source_associations" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "coordination"."communications" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "coordination"."follow_up_items" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "coordination"."handoff_records" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "coordination"."follow_up_plan_item_links" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "clinical"."anatomical_targets" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "clinical"."findings" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "clinical"."clinical_assessments" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "clinical"."finding_target_links" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "clinical"."assessment_finding_links" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "clinical"."plan_versions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "clinical"."plan_item_intents" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "clinical"."plan_item_versions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "clinical"."performed_works" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "clinical"."work_plan_links" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "clinical"."plan_assessment_links" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "clinical"."plan_revision_links" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "clinical"."plan_intent_replacement_links" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "clinical"."plan_item_target_links" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "clinical"."work_target_links" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "clinical"."work_evidence_links" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "clinical"."clinical_reviews" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "clinical"."review_evidence_links" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "clinical"."contact_evidence_links" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "clinical"."assessment_evidence_links" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "clinical"."assessment_review_links" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "clinical"."plan_review_links" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "clinical"."scoped_care_decisions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "clinical"."plan_item_decision_links" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "clinical"."work_decision_links" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "clinical"."decision_evidence_links" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "clinical"."decision_communication_links" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "diagnostics"."specimens" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "diagnostics"."specimen_custodies" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "diagnostics"."specimen_derivation_links" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "diagnostics"."work_specimen_links" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "catalogue"."product_definitions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "supply"."device_units" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "supply"."device_uses" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "supply"."device_custodies" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "finance"."estimate_versions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "finance"."charge_items" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "finance"."bills" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "finance"."bill_items" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "finance"."estimate_plan_item_links" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "finance"."estimate_charge_links" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "finance"."charge_work_links" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "finance"."bill_item_charge_links" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "finance"."collections" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "finance"."payment_allocations" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "finance"."refund_requests" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "finance"."refund_decisions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "finance"."refund_payouts" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "finance"."refund_request_collection_links" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "finance"."refund_payout_collection_links" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "records"."evidence_revision_links" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "records"."disclosure_requests" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "records"."disclosure_selection_items" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "records"."disclosure_delivery_events" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "organisation"."registration_applications" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "organisation"."registration_grants" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "organisation"."opening_projects" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "organisation"."readiness_items" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "commercial"."customer_accounts" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "commercial"."agreement_versions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "commercial"."agreement_services" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "commercial"."partner_agreement_versions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "organisation"."credential_evidence_links" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "organisation"."credential_review_items" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "iam"."domain_effect_bindings" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "patient"."identity_review_cases" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "patient"."particular_change_requests" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "patient"."identifier_associations" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "patient"."communication_preferences" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "scheduling"."resource_calendars" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "scheduling"."availability_intervals" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "scheduling"."reservations" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "scheduling"."booking_changes" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "scheduling"."queue_definitions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "scheduling"."queue_entries" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "scheduling"."queue_events" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "coordination"."work_items" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "coordination"."assignment_events" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "coordination"."blocker_links" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "coordination"."conversations" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "coordination"."messages" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "coordination"."message_audiences" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "coordination"."message_attachments" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "clinical"."note_versions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "clinical"."attestations" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "clinical"."history_items" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "clinical"."allergy_statements" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "clinical"."medicine_use_statements" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "clinical"."medicine_reconciliations" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "clinical"."medicine_reconciliation_items" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "clinical"."longitudinal_problem_links" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "clinical"."measurement_series" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "clinical"."measurement_series_items" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "clinical"."order_versions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "clinical"."order_items" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "clinical"."order_item_events" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "clinical"."prescription_versions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "clinical"."prescription_items" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "clinical"."care_courses" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "clinical"."course_session_links" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "clinical"."anatomical_charts" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "clinical"."chart_target_links" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "clinical"."patient_context_links" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "clinical"."protocol_version_references" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "hospital"."admission_requests" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "hospital"."admission_decisions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "hospital"."bed_positions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "hospital"."bed_allocations" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "hospital"."occupancy_events" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "hospital"."care_team_assignments" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "hospital"."capacity_observations" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "hospital"."nursing_assignments" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "hospital"."shift_endorsements" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "hospital"."administration_schedules" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "hospital"."medicine_administrations" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "hospital"."administration_clarifications" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "hospital"."emergency_presentations" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "hospital"."triage_assessments" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "hospital"."escalation_requests" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "hospital"."day_care_occurrences" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "hospital"."procedure_bookings" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "hospital"."procedure_events" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "hospital"."anaesthesia_records" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "supply"."sterile_sets" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "supply"."sterilisation_cycles" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "supply"."sterile_set_cycles" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "supply"."sterile_set_uses" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "hospital"."discharge_decisions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "hospital"."discharge_summary_versions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "hospital"."discharge_handovers" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "hospital"."departures" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "hospital"."bed_readiness_events" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "clinical"."pregnancy_contexts" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "hospital"."delivery_events" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "hospital"."newborn_links" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "hospital"."death_records" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "hospital"."certificate_issues" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "hospital"."body_custody_events" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "diagnostics"."lab_accessions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "diagnostics"."specimen_containers" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "diagnostics"."lab_test_items" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "diagnostics"."material_acceptance_events" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "diagnostics"."material_loans" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "diagnostics"."analysis_runs" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "diagnostics"."run_test_items" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "diagnostics"."quality_control_observations" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "diagnostics"."lab_result_items" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "diagnostics"."report_versions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "diagnostics"."report_result_links" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "diagnostics"."result_notifications" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "diagnostics"."imaging_studies" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "diagnostics"."study_objects" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "diagnostics"."study_report_links" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "diagnostics"."functional_recordings" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "blood"."donor_records" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "blood"."donation_events" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "blood"."components" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "blood"."screening_results" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "blood"."compatibility_requests" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "blood"."compatibility_results" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "blood"."component_events" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "blood"."transfusion_events" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "catalogue"."medicine_definitions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "catalogue"."product_presentations" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "pharmacy"."dispensing_events" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "pharmacy"."dispensed_items" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "pharmacy"."supply_returns" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "supply"."purchase_requests" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "supply"."purchase_order_versions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "supply"."purchase_order_items" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "supply"."goods_receipts" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "supply"."goods_receipt_items" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "supply"."supplier_returns" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "supply"."unit_conversions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "supply"."stock_lots" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "supply"."stock_movements" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "supply"."stock_reservations" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "supply"."stock_counts" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "supply"."recall_events" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "supply"."recall_lot_links" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "supply"."storage_observations" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "supply"."asset_commissioning_events" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "supply"."maintenance_plans" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "supply"."maintenance_events" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "finance"."tariff_versions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "finance"."tariff_items" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "finance"."package_versions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "finance"."package_items" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "finance"."bill_adjustments" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "finance"."financial_document_numbers" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "finance"."authority_periods" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "finance"."responsibility_portions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "finance"."source_balance_snapshots" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "finance"."balance_reconciliations" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "finance"."effect_versions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "finance"."movement_evidence" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "finance"."allocation_corrections" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "finance"."ledger_accounts" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "finance"."journal_entries" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "finance"."journal_lines" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "finance"."bank_transactions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "finance"."bank_matches" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "finance"."cash_handovers" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "finance"."supplier_invoices" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "finance"."supplier_invoice_items" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "finance"."period_closes" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "finance"."receivable_items" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "finance"."statement_versions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "finance"."statement_items" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "finance"."payment_plan_versions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "finance"."payment_plan_instalments" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "finance"."disputes" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "finance"."outreach_holds" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "funding"."payer_registry" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "funding"."payer_aliases" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "funding"."plan_versions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "funding"."participation_periods" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "funding"."coverages" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "funding"."coverage_coordination" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "funding"."coverage_assertions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "funding"."eligibility_checks" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "funding"."eligibility_verifications" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "funding"."authorisation_cases" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "funding"."authorisation_requests" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "funding"."authorisation_outcomes" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "funding"."authorisation_limits" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "funding"."authorisation_utilisations" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "funding"."claim_cases" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "funding"."claim_packet_versions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "funding"."claim_items" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "funding"."claim_document_links" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "funding"."claim_submissions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "funding"."claim_queries" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "funding"."claim_decisions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "funding"."claim_appeals" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "funding"."settlement_items" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "funding"."route_requirements" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "funding"."claim_deadline_instances" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "funding"."credit_authorities" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "funding"."assistance_requests" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "funding"."assistance_decisions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "funding"."benefit_applications" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "funding"."fund_movements" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "coordination"."referral_requests" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "coordination"."referral_responses" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "coordination"."transfer_packets" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "coordination"."transfer_packet_items" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "coordination"."receiving_events" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "coordination"."transport_trips" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "community"."service_requests" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "community"."care_assignments" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "community"."field_occurrences" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "community"."rental_periods" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "workforce"."positions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "workforce"."applications" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "workforce"."offers" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "workforce"."roster_entries" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "workforce"."attendance_events" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "workforce"."leave_decisions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "workforce"."training_records" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "workforce"."pay_input_versions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "workforce"."pay_settlements" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "workforce"."exit_cases" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "support"."service_requests" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "support"."utility_events" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "support"."cleaning_events" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "support"."linen_movements" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "support"."diet_instructions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "support"."meal_fulfilments" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "support"."waste_movements" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "support"."waste_disposal_evidence" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "support"."incidents" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "support"."grievances" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "support"."investigations" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "support"."improvement_actions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "records"."upload_sessions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "records"."file_objects" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "records"."file_checks" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "records"."evidence_file_links" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "records"."rendition_links" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "records"."retention_rules" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "records"."record_holds" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "records"."disposition_events" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "records"."consent_decisions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "records"."redaction_versions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "records"."external_receipts" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "integration"."connections" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "integration"."operation_attempts" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "integration"."outbox_items" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "integration"."inbox_receipts" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "integration"."reconciliation_cases" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "integration"."mapping_versions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "integration"."intake_batches" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "integration"."intake_items" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "workflow"."definition_versions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "workflow"."transition_rules" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "workflow"."state_events" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "workflow"."external_status_observations" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "reference"."terminology_releases" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "reference"."terminology_concepts" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "reference"."concept_designations" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "reference"."concept_relations" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "applications"."channel_memberships" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "applications"."preference_versions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "applications"."saved_views" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "applications"."public_content_versions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "applications"."public_enquiries" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "applications"."support_cases" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "applications"."software_adoption_records" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "communication"."template_versions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "communication"."notification_intents" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "communication"."delivery_attempts" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "analytics"."metric_definition_versions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "analytics"."report_definition_versions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "analytics"."report_runs" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "analytics"."metric_observations" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "analytics"."export_deliveries" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "analytics"."insight_reviews" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "automation"."definition_versions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "automation"."runs" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "automation"."step_attempts" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "automation"."knowledge_versions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "automation"."knowledge_source_links" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "automation"."input_selections" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "automation"."model_invocations" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "automation"."evaluations" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "automation"."proposal_reviews" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "commercial"."product_entitlement_versions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "commercial"."company_invoice_versions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "commercial"."company_invoice_items" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "commercial"."company_payment_allocations" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "supply"."sterile_set_items" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "supply"."purchase_request_items" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "finance"."supplier_payment_allocations" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "finance"."close_exceptions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "funding"."authorisation_clarifications" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "hospital"."census_observations" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "funding"."policy_versions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "funding"."policy_memberships" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "clinical"."reproductive_cycles" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "clinical"."reproductive_material_events" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "clinical"."oncology_stage_statements" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "clinical"."radiotherapy_plan_versions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "clinical"."radiotherapy_delivery_events" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "clinical"."dialysis_session_contexts" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "clinical"."transplant_pathway_events" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "clinical"."programme_enrolments" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "clinical"."exposure_assertions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "diagnostics"."microbiology_result_components" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "records"."disclosure_proposal_versions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "records"."disclosure_proposal_items" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "coordination"."work_queues" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "coordination"."queue_memberships" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "applications"."option_presentation_versions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "applications"."page_configuration_versions" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
CREATE CONSTRAINT TRIGGER rikuj_write_operation AFTER INSERT OR UPDATE ON "funding"."verification_scope_items" DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION platform.guard_write_operation();

--> statement-breakpoint
RESET ROLE;
