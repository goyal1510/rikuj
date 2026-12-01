-- Forward guard: canonical text is not permission to mint an unallocated number.
SET LOCAL ROLE rikuj_owner;
--> statement-breakpoint
CREATE OR REPLACE FUNCTION platform.guard_public_identity()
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
  IF NOT (TG_TABLE_SCHEMA='platform' AND TG_TABLE_NAME IN ('identifier_namespaces','record_kinds','identifier_counters')) THEN
    PERFORM 1 FROM platform.identifier_counters WHERE allocating_namespace_id=NEW.identifier_namespace_id
      AND record_kind_id=kind.id AND last_issued_value>=NEW.public_sequence;
    IF NOT FOUND THEN RAISE EXCEPTION USING ERRCODE='23514',MESSAGE='Public number exceeds its allocated range'; END IF;
  END IF;
  RETURN NEW;
END $function$;

--> statement-breakpoint
RESET ROLE;
