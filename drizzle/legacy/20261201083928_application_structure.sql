-- Generated structural baseline. Application writes are intentionally NOT enabled.

-- Source: docs/architecture/database/platform/specification.json

DO $role$ BEGIN IF EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'rikuj_owner') THEN IF EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'rikuj_owner' AND (rolcanlogin OR rolsuper OR rolbypassrls OR rolcreaterole OR rolcreatedb OR rolreplication OR rolinherit)) THEN RAISE EXCEPTION 'Existing role conflicts with disabled baseline'; END IF; ELSE CREATE ROLE "rikuj_owner" NOLOGIN NOINHERIT NOBYPASSRLS NOSUPERUSER NOCREATEROLE NOCREATEDB NOREPLICATION; END IF; END $role$;

DO $role$ BEGIN IF EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'rikuj_runtime') THEN IF EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'rikuj_runtime' AND (rolcanlogin OR rolsuper OR rolbypassrls OR rolcreaterole OR rolcreatedb OR rolreplication OR rolinherit)) THEN RAISE EXCEPTION 'Existing role conflicts with disabled baseline'; END IF; ELSE CREATE ROLE "rikuj_runtime" NOLOGIN NOINHERIT NOBYPASSRLS NOSUPERUSER NOCREATEROLE NOCREATEDB NOREPLICATION; END IF; END $role$;

DO $role$ BEGIN IF EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'rikuj_job') THEN IF EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'rikuj_job' AND (rolcanlogin OR rolsuper OR rolbypassrls OR rolcreaterole OR rolcreatedb OR rolreplication OR rolinherit)) THEN RAISE EXCEPTION 'Existing role conflicts with disabled baseline'; END IF; ELSE CREATE ROLE "rikuj_job" NOLOGIN NOINHERIT NOBYPASSRLS NOSUPERUSER NOCREATEROLE NOCREATEDB NOREPLICATION; END IF; END $role$;

DO $role$ BEGIN IF EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'rikuj_bootstrap') THEN IF EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'rikuj_bootstrap' AND (rolcanlogin OR rolsuper OR rolbypassrls OR rolcreaterole OR rolcreatedb OR rolreplication OR rolinherit)) THEN RAISE EXCEPTION 'Existing role conflicts with disabled baseline'; END IF; ELSE CREATE ROLE "rikuj_bootstrap" NOLOGIN NOINHERIT NOBYPASSRLS NOSUPERUSER NOCREATEROLE NOCREATEDB NOREPLICATION; END IF; END $role$;

GRANT rikuj_owner TO postgres;

GRANT CREATE ON DATABASE postgres TO rikuj_owner;

SET LOCAL ROLE rikuj_owner;

CREATE SCHEMA "analytics";

REVOKE ALL ON SCHEMA "analytics" FROM PUBLIC, anon, authenticated, service_role;

CREATE SCHEMA "applications";

REVOKE ALL ON SCHEMA "applications" FROM PUBLIC, anon, authenticated, service_role;

CREATE SCHEMA "automation";

REVOKE ALL ON SCHEMA "automation" FROM PUBLIC, anon, authenticated, service_role;

CREATE SCHEMA "blood";

REVOKE ALL ON SCHEMA "blood" FROM PUBLIC, anon, authenticated, service_role;

CREATE SCHEMA "catalogue";

REVOKE ALL ON SCHEMA "catalogue" FROM PUBLIC, anon, authenticated, service_role;

CREATE SCHEMA "clinical";

REVOKE ALL ON SCHEMA "clinical" FROM PUBLIC, anon, authenticated, service_role;

CREATE SCHEMA "commercial";

REVOKE ALL ON SCHEMA "commercial" FROM PUBLIC, anon, authenticated, service_role;

CREATE SCHEMA "communication";

REVOKE ALL ON SCHEMA "communication" FROM PUBLIC, anon, authenticated, service_role;

CREATE SCHEMA "community";

REVOKE ALL ON SCHEMA "community" FROM PUBLIC, anon, authenticated, service_role;

CREATE SCHEMA "coordination";

REVOKE ALL ON SCHEMA "coordination" FROM PUBLIC, anon, authenticated, service_role;

CREATE SCHEMA "diagnostics";

REVOKE ALL ON SCHEMA "diagnostics" FROM PUBLIC, anon, authenticated, service_role;

CREATE SCHEMA "finance";

REVOKE ALL ON SCHEMA "finance" FROM PUBLIC, anon, authenticated, service_role;

CREATE SCHEMA "funding";

REVOKE ALL ON SCHEMA "funding" FROM PUBLIC, anon, authenticated, service_role;

CREATE SCHEMA "hospital";

REVOKE ALL ON SCHEMA "hospital" FROM PUBLIC, anon, authenticated, service_role;

CREATE SCHEMA "iam";

REVOKE ALL ON SCHEMA "iam" FROM PUBLIC, anon, authenticated, service_role;

CREATE SCHEMA "identity";

REVOKE ALL ON SCHEMA "identity" FROM PUBLIC, anon, authenticated, service_role;

CREATE SCHEMA "integration";

REVOKE ALL ON SCHEMA "integration" FROM PUBLIC, anon, authenticated, service_role;

CREATE SCHEMA "organisation";

REVOKE ALL ON SCHEMA "organisation" FROM PUBLIC, anon, authenticated, service_role;

CREATE SCHEMA "patient";

REVOKE ALL ON SCHEMA "patient" FROM PUBLIC, anon, authenticated, service_role;

CREATE SCHEMA "pharmacy";

REVOKE ALL ON SCHEMA "pharmacy" FROM PUBLIC, anon, authenticated, service_role;

CREATE SCHEMA "platform";

REVOKE ALL ON SCHEMA "platform" FROM PUBLIC, anon, authenticated, service_role;

CREATE SCHEMA "records";

REVOKE ALL ON SCHEMA "records" FROM PUBLIC, anon, authenticated, service_role;

CREATE SCHEMA "reference";

REVOKE ALL ON SCHEMA "reference" FROM PUBLIC, anon, authenticated, service_role;

CREATE SCHEMA "scheduling";

REVOKE ALL ON SCHEMA "scheduling" FROM PUBLIC, anon, authenticated, service_role;

CREATE SCHEMA "supply";

REVOKE ALL ON SCHEMA "supply" FROM PUBLIC, anon, authenticated, service_role;

CREATE SCHEMA "support";

REVOKE ALL ON SCHEMA "support" FROM PUBLIC, anon, authenticated, service_role;

CREATE SCHEMA "workflow";

REVOKE ALL ON SCHEMA "workflow" FROM PUBLIC, anon, authenticated, service_role;

CREATE SCHEMA "workforce";

REVOKE ALL ON SCHEMA "workforce" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "organisation"."parties" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_issuer_party_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "source_evidence_version_id" uuid,
  "source_author_label" text,
  "party_kind_code" text NOT NULL,
  "party_kind_code_version_id" uuid NOT NULL,
  "recorded_name" text NOT NULL,
  "legal_name" text,
  "trading_name" text,
  "party_record_state_code" text NOT NULL,
  "party_record_state_code_version_id" uuid NOT NULL,
  "constitution_description" text,
  "active_from_on" date,
  "active_until_on" date,
  "source_limitation_note" text,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  CONSTRAINT "p_e4acdeb123d3dab506_ck" PRIMARY KEY ("id")
);

ALTER TABLE "organisation"."parties" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "organisation"."parties" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "organisation"."parties" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "organisation"."party_person_capacities" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_issuer_party_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "source_evidence_version_id" uuid,
  "source_author_label" text,
  "party_id" uuid NOT NULL,
  "person_id" uuid NOT NULL,
  "capacity_code" text NOT NULL,
  "capacity_code_version_id" uuid NOT NULL,
  "effective_from_on" date,
  "effective_until_on" date,
  "authority_basis_note" text,
  "authority_decision_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  CONSTRAINT "p_0aa8d8225e7be9c14e_ck" PRIMARY KEY ("id")
);

ALTER TABLE "organisation"."party_person_capacities" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "organisation"."party_person_capacities" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "organisation"."party_person_capacities" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "organisation"."party_relationships" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_issuer_party_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "source_evidence_version_id" uuid,
  "source_author_label" text,
  "from_party_id" uuid NOT NULL,
  "to_party_id" uuid NOT NULL,
  "relationship_kind_code" text NOT NULL,
  "relationship_kind_code_version_id" uuid NOT NULL,
  "effective_from_on" date,
  "effective_until_on" date,
  "relationship_scope_note" text NOT NULL,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  CONSTRAINT "p_cc934962b2716b4af7_ck" PRIMARY KEY ("id")
);

ALTER TABLE "organisation"."party_relationships" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "organisation"."party_relationships" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "organisation"."party_relationships" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "organisation"."facilities" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_issuer_party_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "source_evidence_version_id" uuid,
  "source_author_label" text,
  "recorded_name" text NOT NULL,
  "working_name" text,
  "facility_kind_code" text NOT NULL,
  "facility_kind_code_version_id" uuid NOT NULL,
  "facility_record_state_code" text NOT NULL,
  "facility_record_state_code_version_id" uuid NOT NULL,
  "opened_on" date,
  "closed_on" date,
  "medicine_system_description" text,
  "registration_scope_note" text,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  CONSTRAINT "p_7b49154bd1eb4790dd_ck" PRIMARY KEY ("id")
);

ALTER TABLE "organisation"."facilities" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "organisation"."facilities" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "organisation"."facilities" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "organisation"."operating_responsibilities" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_issuer_party_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "source_evidence_version_id" uuid,
  "source_author_label" text,
  "party_id" uuid NOT NULL,
  "facility_id" uuid NOT NULL,
  "responsibility_code" text NOT NULL,
  "responsibility_code_version_id" uuid NOT NULL,
  "effective_from_on" date,
  "effective_until_on" date,
  "responsibility_scope_note" text NOT NULL,
  "authority_decision_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  CONSTRAINT "p_15d9f07c7af93012ee_ck" PRIMARY KEY ("id")
);

ALTER TABLE "organisation"."operating_responsibilities" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "organisation"."operating_responsibilities" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "organisation"."operating_responsibilities" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "organisation"."sites" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_issuer_party_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "source_evidence_version_id" uuid,
  "source_author_label" text,
  "site_label" text NOT NULL,
  "site_kind_code" text NOT NULL,
  "site_kind_code_version_id" uuid NOT NULL,
  "premises_description" text,
  "active_from_on" date,
  "active_until_on" date,
  "time_zone_name" text,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  CONSTRAINT "p_e2eba0ddfb95fa7393_ck" PRIMARY KEY ("id")
);

ALTER TABLE "organisation"."sites" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "organisation"."sites" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "organisation"."sites" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "organisation"."facility_site_uses" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_issuer_party_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "source_evidence_version_id" uuid,
  "source_author_label" text,
  "facility_id" uuid NOT NULL,
  "site_id" uuid NOT NULL,
  "use_kind_code" text NOT NULL,
  "use_kind_code_version_id" uuid NOT NULL,
  "effective_from_on" date,
  "effective_until_on" date,
  "use_scope_note" text NOT NULL,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  CONSTRAINT "p_c7d4bfef6230c267f9_ck" PRIMARY KEY ("id")
);

ALTER TABLE "organisation"."facility_site_uses" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "organisation"."facility_site_uses" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "organisation"."facility_site_uses" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "organisation"."locations" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_issuer_party_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "source_evidence_version_id" uuid,
  "source_author_label" text,
  "site_id" uuid NOT NULL,
  "parent_location_id" uuid,
  "location_label" text NOT NULL,
  "location_kind_code" text NOT NULL,
  "location_kind_code_version_id" uuid NOT NULL,
  "active_from_on" date,
  "active_until_on" date,
  "location_description" text,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  CONSTRAINT "p_5730db77b9709aa739_ck" PRIMARY KEY ("id")
);

ALTER TABLE "organisation"."locations" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "organisation"."locations" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "organisation"."locations" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "organisation"."departments" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_issuer_party_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "source_evidence_version_id" uuid,
  "source_author_label" text,
  "facility_id" uuid,
  "party_id" uuid,
  "department_name" text NOT NULL,
  "function_description" text NOT NULL,
  "responsible_person_id" uuid,
  "effective_from_on" date,
  "effective_until_on" date,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  CONSTRAINT "p_6bc272e044ceb9cd6b_ck" PRIMARY KEY ("id")
);

ALTER TABLE "organisation"."departments" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "organisation"."departments" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "organisation"."departments" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "organisation"."department_site_assignments" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_issuer_party_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "source_evidence_version_id" uuid,
  "source_author_label" text,
  "department_id" uuid NOT NULL,
  "site_id" uuid NOT NULL,
  "location_id" uuid,
  "effective_from_on" date,
  "effective_until_on" date,
  "assignment_scope_note" text NOT NULL,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  CONSTRAINT "p_82055fb3442463b4f1_ck" PRIMARY KEY ("id")
);

ALTER TABLE "organisation"."department_site_assignments" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "organisation"."department_site_assignments" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "organisation"."department_site_assignments" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "organisation"."service_definitions" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_issuer_party_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "source_evidence_version_id" uuid,
  "source_author_label" text,
  "service_name" text NOT NULL,
  "service_kind_code" text NOT NULL,
  "service_kind_code_version_id" uuid NOT NULL,
  "version_label" text,
  "service_code" text,
  "service_code_system" text,
  "service_code_version" text,
  "service_description" text,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "service_code_version_id" uuid,
  CONSTRAINT "p_150826b78f4238c6d1_ck" PRIMARY KEY ("id")
);

ALTER TABLE "organisation"."service_definitions" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "organisation"."service_definitions" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "organisation"."service_definitions" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "organisation"."service_offers" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_issuer_party_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "source_evidence_version_id" uuid,
  "source_author_label" text,
  "facility_id" uuid NOT NULL,
  "service_definition_id" uuid NOT NULL,
  "department_id" uuid,
  "fulfilling_party_id" uuid,
  "fulfilment_kind_code" text NOT NULL,
  "fulfilment_kind_code_version_id" uuid NOT NULL,
  "effective_from_on" date,
  "effective_until_on" date,
  "offer_scope_note" text NOT NULL,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  CONSTRAINT "p_ba7aebb2ef7eb2a368_ck" PRIMARY KEY ("id")
);

ALTER TABLE "organisation"."service_offers" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "organisation"."service_offers" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "organisation"."service_offers" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "organisation"."service_location_uses" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_issuer_party_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "source_evidence_version_id" uuid,
  "source_author_label" text,
  "service_offer_id" uuid NOT NULL,
  "site_id" uuid NOT NULL,
  "location_id" uuid,
  "effective_from_on" date,
  "effective_until_on" date,
  "delivery_scope_note" text NOT NULL,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  CONSTRAINT "p_06950ae130a793ea0a_ck" PRIMARY KEY ("id")
);

ALTER TABLE "organisation"."service_location_uses" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "organisation"."service_location_uses" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "organisation"."service_location_uses" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "organisation"."work_engagements" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_issuer_party_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "source_evidence_version_id" uuid,
  "source_author_label" text,
  "person_id" uuid NOT NULL,
  "engagement_kind_code" text NOT NULL,
  "engagement_kind_code_version_id" uuid NOT NULL,
  "engagement_reference" text,
  "designation_text" text,
  "appointed_on" date,
  "joined_on" date,
  "ends_on" date,
  "source_period_note" text,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  CONSTRAINT "p_0f2dedfe8da0d0f86b_ck" PRIMARY KEY ("id")
);

ALTER TABLE "organisation"."work_engagements" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "organisation"."work_engagements" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "organisation"."work_engagements" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "organisation"."engagement_party_roles" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_issuer_party_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "source_evidence_version_id" uuid,
  "source_author_label" text,
  "work_engagement_id" uuid NOT NULL,
  "party_id" uuid NOT NULL,
  "party_role_code" text NOT NULL,
  "party_role_code_version_id" uuid NOT NULL,
  "effective_from_on" date,
  "effective_until_on" date,
  "role_scope_note" text NOT NULL,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  CONSTRAINT "p_49dc2bef7bfc110aeb_ck" PRIMARY KEY ("id")
);

ALTER TABLE "organisation"."engagement_party_roles" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "organisation"."engagement_party_roles" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "organisation"."engagement_party_roles" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "organisation"."work_assignments" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_issuer_party_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "source_evidence_version_id" uuid,
  "source_author_label" text,
  "person_id" uuid NOT NULL,
  "work_engagement_id" uuid,
  "facility_id" uuid NOT NULL,
  "site_id" uuid,
  "department_id" uuid,
  "service_offer_id" uuid,
  "assignment_role_code" text NOT NULL,
  "assignment_role_code_version_id" uuid NOT NULL,
  "effective_from_on" date,
  "effective_until_on" date,
  "assignment_limits" text,
  "individual_clinical_scope_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  CONSTRAINT "p_02c72168a6041acb98_ck" PRIMARY KEY ("id")
);

ALTER TABLE "organisation"."work_assignments" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "organisation"."work_assignments" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "organisation"."work_assignments" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "organisation"."professional_credentials" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_issuer_party_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "source_evidence_version_id" uuid,
  "source_author_label" text,
  "person_id" uuid NOT NULL,
  "credential_kind_code" text NOT NULL,
  "credential_kind_code_version_id" uuid NOT NULL,
  "credential_title" text NOT NULL,
  "issuing_body_label" text,
  "credential_reference" text,
  "qualification_year_text" text,
  "issued_on" date,
  "valid_until_on" date,
  "source_status_text" text,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  CONSTRAINT "p_052ea14dead4861f58_ck" PRIMARY KEY ("id")
);

ALTER TABLE "organisation"."professional_credentials" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "organisation"."professional_credentials" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "organisation"."professional_credentials" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "organisation"."credential_checks" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_issuer_party_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "source_evidence_version_id" uuid,
  "source_author_label" text,
  "professional_credential_id" uuid NOT NULL,
  "check_origin_code" text NOT NULL,
  "check_origin_code_version_id" uuid NOT NULL,
  "check_result_code" text NOT NULL,
  "check_result_code_version_id" uuid NOT NULL,
  "checked_at" timestamptz(6),
  "checker_actor_id" uuid,
  "source_checker_label" text,
  "check_method_source" text NOT NULL,
  "source_check_note" text,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  CONSTRAINT "p_d12b0a8d7c18cf8974_ck" PRIMARY KEY ("id")
);

ALTER TABLE "organisation"."credential_checks" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "organisation"."credential_checks" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "organisation"."credential_checks" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "organisation"."record_authority_scopes" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_issuer_party_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "source_evidence_version_id" uuid,
  "source_author_label" text,
  "responsible_party_id" uuid NOT NULL,
  "scope_label" text NOT NULL,
  "responsibility_basis_code" text NOT NULL,
  "responsibility_basis_code_version_id" uuid NOT NULL,
  "scope_record_state_code" text NOT NULL,
  "scope_record_state_code_version_id" uuid NOT NULL,
  "source_authority_note" text NOT NULL,
  "authority_decision_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  CONSTRAINT "p_bdfc5e1dcad3f9b119_ck" PRIMARY KEY ("id")
);

ALTER TABLE "organisation"."record_authority_scopes" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "organisation"."record_authority_scopes" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "organisation"."record_authority_scopes" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "organisation"."resource_scope_bindings" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_issuer_party_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "source_evidence_version_id" uuid,
  "source_author_label" text,
  "record_authority_scope_id" uuid NOT NULL,
  "resource_reference_id" uuid NOT NULL,
  "facility_id" uuid,
  "site_id" uuid,
  "scope_role_code" text NOT NULL,
  "scope_role_code_version_id" uuid NOT NULL,
  "binding_basis" text NOT NULL,
  "effective_from_at" timestamptz(6),
  "effective_until_at" timestamptz(6),
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  CONSTRAINT "p_d3372a975acf9fa01a_ck" PRIMARY KEY ("id")
);

ALTER TABLE "organisation"."resource_scope_bindings" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "organisation"."resource_scope_bindings" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "organisation"."resource_scope_bindings" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "identity"."persons" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "identity_state_code" text NOT NULL,
  "identity_state_code_version_id" uuid NOT NULL,
  "display_name" text,
  "given_name" text,
  "family_name" text,
  "identity_description" text,
  "date_of_birth" date,
  "birth_date_source_text" text,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  CONSTRAINT "p_47f4469d07a6254d6c_ck" PRIMARY KEY ("id")
);

ALTER TABLE "identity"."persons" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "identity"."persons" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "identity"."persons" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "identity"."address_sources" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_issuer_party_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "source_evidence_version_id" uuid,
  "source_author_label" text,
  "address_line_1" text,
  "address_line_2" text,
  "locality" text,
  "district" text,
  "state_region" text,
  "postal_code" text,
  "country_context" text,
  "original_address_text" text,
  "address_uncertainty_note" text,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "postal_code_version_id" uuid,
  CONSTRAINT "p_0213540f27e5cb450d_ck" PRIMARY KEY ("id")
);

ALTER TABLE "identity"."address_sources" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "identity"."address_sources" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "identity"."address_sources" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "identity"."address_uses" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_issuer_party_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "source_evidence_version_id" uuid,
  "source_author_label" text,
  "person_id" uuid,
  "patient_record_id" uuid,
  "party_id" uuid,
  "facility_id" uuid,
  "site_id" uuid,
  "address_source_id" uuid NOT NULL,
  "use_purpose_code" text NOT NULL,
  "use_purpose_code_version_id" uuid NOT NULL,
  "effective_from_on" date,
  "effective_until_on" date,
  "use_source_note" text,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  CONSTRAINT "p_fcb0ab92ad0d904b0d_ck" PRIMARY KEY ("id")
);

ALTER TABLE "identity"."address_uses" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "identity"."address_uses" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "identity"."address_uses" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "identity"."contact_points" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_issuer_party_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "source_evidence_version_id" uuid,
  "source_author_label" text,
  "channel_code" text NOT NULL,
  "channel_code_version_id" uuid NOT NULL,
  "contact_value" text NOT NULL,
  "normalised_value" text,
  "contactability_state_code" text NOT NULL,
  "contactability_state_code_version_id" uuid NOT NULL,
  "checked_at" timestamptz(6),
  "checker_actor_id" uuid,
  "contactability_evidence" text,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  CONSTRAINT "p_e1b95b7c7436ca8ee0_ck" PRIMARY KEY ("id")
);

ALTER TABLE "identity"."contact_points" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "identity"."contact_points" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "identity"."contact_points" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "identity"."contact_uses" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_issuer_party_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "source_evidence_version_id" uuid,
  "source_author_label" text,
  "person_id" uuid,
  "patient_record_id" uuid,
  "party_id" uuid,
  "facility_id" uuid,
  "site_id" uuid,
  "contact_point_id" uuid NOT NULL,
  "contact_person_id" uuid,
  "use_purpose_code" text NOT NULL,
  "use_purpose_code_version_id" uuid NOT NULL,
  "stated_relationship" text,
  "message_preference_code" text,
  "message_preference_code_version_id" uuid,
  "effective_from_on" date,
  "effective_until_on" date,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  CONSTRAINT "p_2e704e4154d2b51378_ck" PRIMARY KEY ("id")
);

ALTER TABLE "identity"."contact_uses" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "identity"."contact_uses" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "identity"."contact_uses" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "identity"."issuer_identifiers" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_issuer_party_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "source_evidence_version_id" uuid,
  "source_author_label" text,
  "person_id" uuid,
  "patient_record_id" uuid,
  "party_id" uuid,
  "facility_id" uuid,
  "site_id" uuid,
  "identifier_kind_code" text NOT NULL,
  "identifier_kind_code_version_id" uuid NOT NULL,
  "identifier_value" text NOT NULL,
  "issuer_party_id" uuid,
  "issuer_label" text,
  "identifier_scope_note" text NOT NULL,
  "valid_from_on" date,
  "valid_until_on" date,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  CONSTRAINT "p_ed04b2b2911b570bbf_ck" PRIMARY KEY ("id")
);

ALTER TABLE "identity"."issuer_identifiers" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "identity"."issuer_identifiers" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "identity"."issuer_identifiers" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "patient"."patient_records" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "issuing_facility_id" uuid NOT NULL,
  "person_id" uuid,
  "identity_state_code" text NOT NULL,
  "identity_state_code_version_id" uuid NOT NULL,
  "local_reference" text,
  "reference_kind" text,
  "recorded_name" text,
  "identity_description" text,
  "date_of_birth" date,
  "reported_age_value" numeric,
  "reported_age_unit_code" text,
  "reported_age_unit_code_version_id" uuid,
  "age_as_of_date" date,
  "age_source_text" text,
  "current_revision_id" uuid NOT NULL,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "reference_kind_version_id" uuid,
  CONSTRAINT "p_cf14182358d42100c5_ck" PRIMARY KEY ("id")
);

ALTER TABLE "patient"."patient_records" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "patient"."patient_records" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "patient"."patient_records" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "patient"."patient_related_persons" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_issuer_party_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "source_evidence_version_id" uuid,
  "source_author_label" text,
  "patient_record_id" uuid NOT NULL,
  "related_person_id" uuid,
  "source_person_label" text,
  "relationship_purpose_code" text NOT NULL,
  "relationship_purpose_code_version_id" uuid NOT NULL,
  "stated_relationship" text,
  "contact_use_id" uuid,
  "effective_from_on" date,
  "effective_until_on" date,
  "association_limits" text,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  CONSTRAINT "p_671aeeeb251ca90dc5_ck" PRIMARY KEY ("id")
);

ALTER TABLE "patient"."patient_related_persons" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "patient"."patient_related_persons" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "patient"."patient_related_persons" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "patient"."patient_particulars" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_issuer_party_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "source_evidence_version_id" uuid,
  "source_author_label" text,
  "patient_record_id" uuid NOT NULL,
  "preferred_name" text,
  "source_sex_text" text,
  "source_gender_text" text,
  "preferred_language_text" text,
  "communication_assistance_note" text,
  "recorded_as_of_on" date,
  "supersedes_particulars_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  CONSTRAINT "p_6660f3a8b93121798c_ck" PRIMARY KEY ("id")
);

ALTER TABLE "patient"."patient_particulars" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "patient"."patient_particulars" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "patient"."patient_particulars" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "scheduling"."service_sessions" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_issuer_party_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "source_evidence_version_id" uuid,
  "source_author_label" text,
  "facility_id" uuid NOT NULL,
  "site_id" uuid,
  "service_description" text NOT NULL,
  "scheduled_start_at" timestamptz(6),
  "scheduled_end_at" timestamptz(6),
  "scheduled_local_date" date,
  "availability_note" text,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  CONSTRAINT "p_2b3c65583931ac6cd3_ck" PRIMARY KEY ("id")
);

ALTER TABLE "scheduling"."service_sessions" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "scheduling"."service_sessions" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "scheduling"."service_sessions" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "scheduling"."session_offer_links" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_issuer_party_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "source_evidence_version_id" uuid,
  "source_author_label" text,
  "service_session_id" uuid NOT NULL,
  "service_offer_id" uuid NOT NULL,
  "association_basis" text NOT NULL,
  "intended_scope_note" text NOT NULL,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  CONSTRAINT "p_9c9d6cc42524f5d1be_ck" PRIMARY KEY ("id")
);

ALTER TABLE "scheduling"."session_offer_links" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "scheduling"."session_offer_links" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "scheduling"."session_offer_links" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "scheduling"."appointment_requests" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "patient_record_id" uuid,
  "subject_basis_code" text NOT NULL,
  "subject_basis_code_version_id" uuid NOT NULL,
  "source_subject_ref" text,
  "source_subject_issuer" text,
  "subject_description" text,
  "subject_evidence_version_id" uuid,
  "record_origin_code" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_issuer_party_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "source_evidence_version_id" uuid,
  "source_author_label" text,
  "requested_facility_id" uuid,
  "requested_service" text NOT NULL,
  "requested_person_id" uuid,
  "requester_name" text,
  "requester_person_id" uuid,
  "request_channel_code" text NOT NULL,
  "request_channel_code_version_id" uuid NOT NULL,
  "requested_at" timestamptz(6),
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  CONSTRAINT "p_f63596d6b76bcbc842_ck" PRIMARY KEY ("id")
);

ALTER TABLE "scheduling"."appointment_requests" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "scheduling"."appointment_requests" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "scheduling"."appointment_requests" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "scheduling"."appointments" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "patient_record_id" uuid,
  "subject_basis_code" text NOT NULL,
  "subject_basis_code_version_id" uuid NOT NULL,
  "source_subject_ref" text,
  "source_subject_issuer" text,
  "subject_description" text,
  "subject_evidence_version_id" uuid,
  "record_origin_code" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_issuer_party_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "source_evidence_version_id" uuid,
  "source_author_label" text,
  "appointment_request_id" uuid,
  "prior_appointment_id" uuid,
  "arrangement_state_code" text NOT NULL,
  "arrangement_state_code_version_id" uuid NOT NULL,
  "scheduled_start_at" timestamptz(6),
  "scheduled_end_at" timestamptz(6),
  "scheduled_local_date" date,
  "change_reason" text,
  "confirmation_evidence" text,
  "intended_service_description" text,
  "intended_site_description" text,
  "source_arrangement_note" text,
  "source_timing_text" text,
  "scheduled_person_id" uuid,
  "scheduled_service_offer_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  CONSTRAINT "p_1cd76939e7e2683ade_ck" PRIMARY KEY ("id")
);

ALTER TABLE "scheduling"."appointments" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "scheduling"."appointments" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "scheduling"."appointments" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "scheduling"."attendances" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "patient_record_id" uuid,
  "subject_basis_code" text NOT NULL,
  "subject_basis_code_version_id" uuid NOT NULL,
  "source_subject_ref" text,
  "source_subject_issuer" text,
  "subject_description" text,
  "subject_evidence_version_id" uuid,
  "record_origin_code" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_issuer_party_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "source_evidence_version_id" uuid,
  "source_author_label" text,
  "event_time_kind_code" text NOT NULL,
  "event_time_kind_code_version_id" uuid NOT NULL,
  "event_started_at" timestamptz(6),
  "event_ended_at" timestamptz(6),
  "event_local_date" date,
  "event_time_zone" text,
  "reported_event_text" text,
  "event_time_unknown_reason" text,
  "facility_id" uuid,
  "site_id" uuid,
  "check_in_at" timestamptz(6),
  "entry_route_code" text NOT NULL,
  "entry_route_code_version_id" uuid NOT NULL,
  "routing_description" text,
  "departure_without_care_note" text,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  CONSTRAINT "p_1da63629eb700b536d_ck" PRIMARY KEY ("id")
);

ALTER TABLE "scheduling"."attendances" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "scheduling"."attendances" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "scheduling"."attendances" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "scheduling"."appointment_session_links" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_issuer_party_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "source_evidence_version_id" uuid,
  "source_author_label" text,
  "appointment_id" uuid NOT NULL,
  "service_session_id" uuid NOT NULL,
  "association_basis" text NOT NULL,
  "intended_scope_note" text NOT NULL,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  CONSTRAINT "p_48927e5aaab96ef2a5_ck" PRIMARY KEY ("id")
);

ALTER TABLE "scheduling"."appointment_session_links" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "scheduling"."appointment_session_links" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "scheduling"."appointment_session_links" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "scheduling"."appointment_attendance_links" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_issuer_party_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "source_evidence_version_id" uuid,
  "source_author_label" text,
  "appointment_id" uuid NOT NULL,
  "attendance_id" uuid NOT NULL,
  "association_basis" text NOT NULL,
  "association_result_code" text NOT NULL,
  "association_result_code_version_id" uuid NOT NULL,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  CONSTRAINT "p_53b77c2f5e5cbb40c4_ck" PRIMARY KEY ("id")
);

ALTER TABLE "scheduling"."appointment_attendance_links" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "scheduling"."appointment_attendance_links" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "scheduling"."appointment_attendance_links" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "clinical"."inpatient_stays" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "patient_record_id" uuid,
  "subject_basis_code" text NOT NULL,
  "subject_basis_code_version_id" uuid NOT NULL,
  "source_subject_ref" text,
  "source_subject_issuer" text,
  "subject_description" text,
  "subject_evidence_version_id" uuid,
  "record_origin_code" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_issuer_party_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "source_evidence_version_id" uuid,
  "source_author_label" text,
  "event_time_kind_code" text NOT NULL,
  "event_time_kind_code_version_id" uuid NOT NULL,
  "event_started_at" timestamptz(6),
  "event_ended_at" timestamptz(6),
  "event_local_date" date,
  "event_time_zone" text,
  "reported_event_text" text,
  "event_time_unknown_reason" text,
  "admitting_facility_id" uuid,
  "stay_reference" text,
  "stay_reference_issuer" text,
  "stay_state_code" text NOT NULL,
  "stay_state_code_version_id" uuid NOT NULL,
  "actual_departed_at" timestamptz(6),
  "source_stay_note" text,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  CONSTRAINT "p_67d1b57d739d74dee8_ck" PRIMARY KEY ("id")
);

ALTER TABLE "clinical"."inpatient_stays" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "clinical"."inpatient_stays" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "clinical"."inpatient_stays" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "clinical"."clinical_contacts" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "patient_record_id" uuid,
  "subject_basis_code" text NOT NULL,
  "subject_basis_code_version_id" uuid NOT NULL,
  "source_subject_ref" text,
  "source_subject_issuer" text,
  "subject_description" text,
  "subject_evidence_version_id" uuid,
  "record_origin_code" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_issuer_party_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "source_evidence_version_id" uuid,
  "source_author_label" text,
  "event_time_kind_code" text NOT NULL,
  "event_time_kind_code_version_id" uuid NOT NULL,
  "event_started_at" timestamptz(6),
  "event_ended_at" timestamptz(6),
  "event_local_date" date,
  "event_time_zone" text,
  "reported_event_text" text,
  "event_time_unknown_reason" text,
  "primary_attendance_id" uuid,
  "primary_stay_id" uuid,
  "facility_id" uuid,
  "site_id" uuid,
  "care_setting_code" text NOT NULL,
  "care_setting_code_version_id" uuid NOT NULL,
  "contact_purpose" text NOT NULL,
  "recorded_summary" text,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  CONSTRAINT "p_f98dcdc3498d3487e3_ck" PRIMARY KEY ("id")
);

ALTER TABLE "clinical"."clinical_contacts" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "clinical"."clinical_contacts" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "clinical"."clinical_contacts" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "clinical"."clinical_participations" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_issuer_party_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "source_evidence_version_id" uuid,
  "source_author_label" text,
  "clinical_contact_id" uuid NOT NULL,
  "person_id" uuid,
  "source_person_label" text,
  "contributor_unknown_reason" text,
  "participation_role_code" text NOT NULL,
  "participation_role_code_version_id" uuid NOT NULL,
  "participation_started_at" timestamptz(6),
  "participation_ended_at" timestamptz(6),
  "actor_id" uuid,
  "work_assignment_id" uuid,
  "individual_clinical_scope_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  CONSTRAINT "p_60bf8da334d81398db_ck" PRIMARY KEY ("id")
);

ALTER TABLE "clinical"."clinical_participations" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "clinical"."clinical_participations" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "clinical"."clinical_participations" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "records"."evidence_versions" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "patient_record_id" uuid,
  "subject_basis_code" text NOT NULL,
  "subject_basis_code_version_id" uuid NOT NULL,
  "source_subject_ref" text,
  "source_subject_issuer" text,
  "subject_description" text,
  "subject_evidence_version_id" uuid,
  "evidence_kind_code" text NOT NULL,
  "evidence_kind_code_version_id" uuid NOT NULL,
  "source_reference" text,
  "source_issuer" text,
  "version_label" text,
  "source_issued_at" timestamptz(6),
  "source_issued_on" date,
  "received_at" timestamptz(6),
  "storage_object_id" uuid,
  "narrative_text" text,
  "source_locator" text,
  "source_author_person_id" uuid,
  "source_author_label" text,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  CONSTRAINT "p_b93237f15a8731156a_ck" PRIMARY KEY ("id")
);

ALTER TABLE "records"."evidence_versions" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "records"."evidence_versions" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "records"."evidence_versions" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "iam"."actors" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "record_origin_code" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_issuer_party_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "source_evidence_version_id" uuid,
  "source_author_label" text,
  "actor_kind_code" text NOT NULL,
  "actor_kind_code_version_id" uuid NOT NULL,
  "actor_label" text NOT NULL,
  "actor_state_code" text NOT NULL,
  "actor_state_code_version_id" uuid NOT NULL,
  "service_identity_ref" text,
  "bootstrap_basis_note" text,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  CONSTRAINT "p_4027a3e2b04093ea90_ck" PRIMARY KEY ("id")
);

ALTER TABLE "iam"."actors" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "iam"."actors" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "iam"."actors" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "iam"."auth_identity_bindings" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "record_origin_code" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_issuer_party_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "source_evidence_version_id" uuid,
  "source_author_label" text,
  "actor_id" uuid NOT NULL,
  "auth_issuer" text NOT NULL,
  "auth_subject" text NOT NULL,
  "binding_state_code" text NOT NULL,
  "binding_state_code_version_id" uuid NOT NULL,
  "verified_at" timestamptz(6),
  "verified_by_actor_id" uuid,
  "ended_at" timestamptz(6),
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  CONSTRAINT "p_6dbd366cf3ab5fd61e_ck" PRIMARY KEY ("id")
);

ALTER TABLE "iam"."auth_identity_bindings" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "iam"."auth_identity_bindings" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "iam"."auth_identity_bindings" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "iam"."capability_definitions" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "record_origin_code" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_issuer_party_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "source_evidence_version_id" uuid,
  "source_author_label" text,
  "capability_key" text NOT NULL,
  "domain_key" text NOT NULL,
  "resource_key" text NOT NULL,
  "action_key" text NOT NULL,
  "description" text NOT NULL,
  "is_sensitive" boolean NOT NULL,
  "code_contract_revision" text NOT NULL,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  CONSTRAINT "p_fb640c7f223a01d7c9_ck" PRIMARY KEY ("id")
);

ALTER TABLE "iam"."capability_definitions" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "iam"."capability_definitions" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "iam"."capability_definitions" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "iam"."role_templates" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_issuer_party_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "source_evidence_version_id" uuid,
  "source_author_label" text,
  "role_key" text NOT NULL,
  "display_name" text NOT NULL,
  "purpose_description" text NOT NULL,
  "record_authority_scope_id" uuid NOT NULL,
  "role_template_state_code" text NOT NULL,
  "role_template_state_code_version_id" uuid NOT NULL,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  CONSTRAINT "p_746e59265b3540c1ee_ck" PRIMARY KEY ("id")
);

ALTER TABLE "iam"."role_templates" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "iam"."role_templates" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "iam"."role_templates" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "iam"."role_template_versions" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_issuer_party_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "source_evidence_version_id" uuid,
  "source_author_label" text,
  "role_template_id" uuid NOT NULL,
  "version_number" integer NOT NULL,
  "role_version_state_code" text NOT NULL,
  "role_version_state_code_version_id" uuid NOT NULL,
  "authority_policy_version_id" uuid NOT NULL,
  "publication_decision_id" uuid,
  "effective_from_at" timestamptz(6),
  "effective_until_at" timestamptz(6),
  "material_revision" bigint NOT NULL DEFAULT 1,
  "sealed_at" timestamptz(6),
  "sealed_by_actor_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  CONSTRAINT "p_234e99c1b4285fc501_ck" PRIMARY KEY ("id")
);

ALTER TABLE "iam"."role_template_versions" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "iam"."role_template_versions" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "iam"."role_template_versions" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "iam"."role_capability_bindings" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_issuer_party_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "source_evidence_version_id" uuid,
  "source_author_label" text,
  "role_template_version_id" uuid NOT NULL,
  "capability_definition_id" uuid NOT NULL,
  "authority_policy_version_id" uuid NOT NULL,
  "field_projection_version_id" uuid NOT NULL,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  CONSTRAINT "p_55066f04616b8d9fa5_ck" PRIMARY KEY ("id")
);

ALTER TABLE "iam"."role_capability_bindings" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "iam"."role_capability_bindings" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "iam"."role_capability_bindings" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "iam"."authority_policy_versions" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_issuer_party_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "source_evidence_version_id" uuid,
  "source_author_label" text,
  "policy_key" text NOT NULL,
  "version_number" integer NOT NULL,
  "rule_bundle_key" text NOT NULL,
  "rule_contract_revision" text NOT NULL,
  "policy_state_code" text NOT NULL,
  "policy_state_code_version_id" uuid NOT NULL,
  "publication_decision_id" uuid,
  "effective_from_at" timestamptz(6),
  "effective_until_at" timestamptz(6),
  "bootstrap_basis_note" text,
  "bootstrap_authority_event_id" uuid,
  "material_revision" bigint NOT NULL DEFAULT 1,
  "sealed_at" timestamptz(6),
  "sealed_by_actor_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  CONSTRAINT "p_4aaf0c593f0643ece8_ck" PRIMARY KEY ("id")
);

ALTER TABLE "iam"."authority_policy_versions" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "iam"."authority_policy_versions" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "iam"."authority_policy_versions" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "iam"."field_projection_versions" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_issuer_party_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "source_evidence_version_id" uuid,
  "source_author_label" text,
  "projection_key" text NOT NULL,
  "version_number" integer NOT NULL,
  "record_kind_key" text NOT NULL,
  "operation_kind_code" text NOT NULL,
  "operation_kind_code_version_id" uuid NOT NULL,
  "allowed_field_keys" jsonb NOT NULL,
  "semantic_guard_key" text NOT NULL,
  "authority_policy_version_id" uuid NOT NULL,
  "material_revision" bigint NOT NULL DEFAULT 1,
  "sealed_at" timestamptz(6),
  "sealed_by_actor_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  CONSTRAINT "p_d9777f36488987de36_ck" PRIMARY KEY ("id")
);

ALTER TABLE "iam"."field_projection_versions" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "iam"."field_projection_versions" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "iam"."field_projection_versions" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "iam"."access_scopes" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_issuer_party_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "source_evidence_version_id" uuid,
  "source_author_label" text,
  "record_authority_scope_id" uuid NOT NULL,
  "purpose_key" text NOT NULL,
  "scope_label" text NOT NULL,
  "member_combination_code" text NOT NULL,
  "member_combination_code_version_id" uuid NOT NULL,
  "authority_policy_version_id" uuid NOT NULL,
  "material_revision" bigint NOT NULL DEFAULT 1,
  "sealed_at" timestamptz(6),
  "sealed_by_actor_id" uuid,
  "scope_key" uuid NOT NULL,
  "scope_revision" integer NOT NULL,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  CONSTRAINT "p_9f54a1653ef04f8004_ck" PRIMARY KEY ("id")
);

ALTER TABLE "iam"."access_scopes" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "iam"."access_scopes" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "iam"."access_scopes" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "iam"."access_scope_members" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_issuer_party_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "source_evidence_version_id" uuid,
  "source_author_label" text,
  "access_scope_id" uuid NOT NULL,
  "party_id" uuid,
  "facility_id" uuid,
  "site_id" uuid,
  "service_offer_id" uuid,
  "patient_record_id" uuid,
  "resource_reference_id" uuid,
  "selector_dimension_code" text NOT NULL,
  "selector_dimension_code_version_id" uuid NOT NULL,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  CONSTRAINT "p_260555063197198254_ck" PRIMARY KEY ("id")
);

ALTER TABLE "iam"."access_scope_members" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "iam"."access_scope_members" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "iam"."access_scope_members" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "iam"."scoped_role_assignments" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_issuer_party_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "source_evidence_version_id" uuid,
  "source_author_label" text,
  "actor_id" uuid NOT NULL,
  "role_template_version_id" uuid NOT NULL,
  "access_scope_id" uuid NOT NULL,
  "assignment_state_code" text NOT NULL,
  "assignment_state_code_version_id" uuid NOT NULL,
  "effective_from_at" timestamptz(6),
  "effective_until_at" timestamptz(6),
  "authority_decision_id" uuid,
  "removed_at" timestamptz(6),
  "removal_reason" text,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  CONSTRAINT "p_8e31bf0bb794119f54_ck" PRIMARY KEY ("id")
);

ALTER TABLE "iam"."scoped_role_assignments" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "iam"."scoped_role_assignments" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "iam"."scoped_role_assignments" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "iam"."bounded_delegations" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_issuer_party_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "source_evidence_version_id" uuid,
  "source_author_label" text,
  "source_assignment_id" uuid NOT NULL,
  "delegator_actor_id" uuid NOT NULL,
  "delegate_actor_id" uuid NOT NULL,
  "access_scope_id" uuid NOT NULL,
  "effective_from_at" timestamptz(6) NOT NULL,
  "effective_until_at" timestamptz(6) NOT NULL,
  "authority_decision_id" uuid NOT NULL,
  "revoked_at" timestamptz(6),
  "delegation_limits" text NOT NULL,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  CONSTRAINT "p_71c1261f275373efec_ck" PRIMARY KEY ("id")
);

ALTER TABLE "iam"."bounded_delegations" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "iam"."bounded_delegations" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "iam"."bounded_delegations" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "iam"."delegation_capabilities" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_issuer_party_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "source_evidence_version_id" uuid,
  "source_author_label" text,
  "bounded_delegation_id" uuid NOT NULL,
  "capability_definition_id" uuid NOT NULL,
  "field_projection_version_id" uuid NOT NULL,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  CONSTRAINT "p_05940ddbb9c1c0cd52_ck" PRIMARY KEY ("id")
);

ALTER TABLE "iam"."delegation_capabilities" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "iam"."delegation_capabilities" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "iam"."delegation_capabilities" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "iam"."individual_clinical_scopes" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_issuer_party_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "source_evidence_version_id" uuid,
  "source_author_label" text,
  "person_id" uuid NOT NULL,
  "access_scope_id" uuid NOT NULL,
  "clinical_scope_description" text NOT NULL,
  "supervision_limits" text,
  "effective_from_at" timestamptz(6),
  "effective_until_at" timestamptz(6),
  "clinical_scope_state_code" text NOT NULL,
  "clinical_scope_state_code_version_id" uuid NOT NULL,
  "authority_decision_id" uuid,
  "material_revision" bigint NOT NULL DEFAULT 1,
  "sealed_at" timestamptz(6),
  "sealed_by_actor_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  CONSTRAINT "p_cddb363ca8c334ccd3_ck" PRIMARY KEY ("id")
);

ALTER TABLE "iam"."individual_clinical_scopes" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "iam"."individual_clinical_scopes" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "iam"."individual_clinical_scopes" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "iam"."clinical_scope_credential_links" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_issuer_party_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "source_evidence_version_id" uuid,
  "source_author_label" text,
  "individual_clinical_scope_id" uuid NOT NULL,
  "professional_credential_id" uuid NOT NULL,
  "credential_check_id" uuid,
  "supported_scope_note" text NOT NULL,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  CONSTRAINT "p_2d1dbb1647a4944b50_ck" PRIMARY KEY ("id")
);

ALTER TABLE "iam"."clinical_scope_credential_links" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "iam"."clinical_scope_credential_links" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "iam"."clinical_scope_credential_links" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "iam"."access_restrictions" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_issuer_party_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "source_evidence_version_id" uuid,
  "source_author_label" text,
  "access_scope_id" uuid NOT NULL,
  "actor_id" uuid,
  "capability_definition_id" uuid NOT NULL,
  "restriction_extent_code" text NOT NULL,
  "restriction_extent_code_version_id" uuid NOT NULL,
  "restricted_field_keys" jsonb,
  "restriction_basis" text NOT NULL,
  "authority_decision_id" uuid NOT NULL,
  "effective_from_at" timestamptz(6) NOT NULL,
  "effective_until_at" timestamptz(6),
  "restriction_state_code" text NOT NULL,
  "restriction_state_code_version_id" uuid NOT NULL,
  "removal_decision_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  CONSTRAINT "p_d99d5d3946fb87d3a2_ck" PRIMARY KEY ("id")
);

ALTER TABLE "iam"."access_restrictions" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "iam"."access_restrictions" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "iam"."access_restrictions" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "iam"."authority_requests" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_issuer_party_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "source_evidence_version_id" uuid,
  "source_author_label" text,
  "requestor_actor_id" uuid NOT NULL,
  "capability_definition_id" uuid NOT NULL,
  "access_scope_id" uuid NOT NULL,
  "target_reference_id" uuid NOT NULL,
  "effect_revision_id" uuid NOT NULL,
  "authority_policy_version_id" uuid NOT NULL,
  "request_state_code" text NOT NULL,
  "request_state_code_version_id" uuid NOT NULL,
  "requested_at" timestamptz(6) NOT NULL,
  "request_reason" text NOT NULL,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  CONSTRAINT "p_9926cf9946481add66_ck" PRIMARY KEY ("id")
);

ALTER TABLE "iam"."authority_requests" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "iam"."authority_requests" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "iam"."authority_requests" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "iam"."authority_decisions" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_issuer_party_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "source_evidence_version_id" uuid,
  "source_author_label" text,
  "authority_request_id" uuid NOT NULL,
  "effect_revision_id" uuid NOT NULL,
  "deciding_actor_id" uuid NOT NULL,
  "authority_assignment_id" uuid,
  "bounded_delegation_id" uuid,
  "bootstrap_authority_event_id" uuid,
  "decision_outcome_code" text NOT NULL,
  "decision_outcome_code_version_id" uuid NOT NULL,
  "decided_at" timestamptz(6) NOT NULL,
  "decision_reason" text NOT NULL,
  "conflict_check_code" text NOT NULL,
  "conflict_check_code_version_id" uuid NOT NULL,
  "valid_until_at" timestamptz(6),
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  CONSTRAINT "p_bab8923d736f0d98c9_ck" PRIMARY KEY ("id")
);

ALTER TABLE "iam"."authority_decisions" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "iam"."authority_decisions" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "iam"."authority_decisions" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "iam"."approved_execution_events" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_issuer_party_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "source_evidence_version_id" uuid,
  "source_author_label" text,
  "authority_decision_id" uuid NOT NULL,
  "effect_revision_id" uuid NOT NULL,
  "executing_actor_id" uuid NOT NULL,
  "logical_operation_key" text NOT NULL,
  "execution_result_code" text NOT NULL,
  "execution_result_code_version_id" uuid NOT NULL,
  "instructed_at" timestamptz(6) NOT NULL,
  "confirmed_at" timestamptz(6),
  "result_evidence_version_id" uuid,
  "result_evidence_note" text,
  "logical_operation_id" uuid NOT NULL,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  CONSTRAINT "p_71db1deb4f11fb4968_ck" PRIMARY KEY ("id")
);

ALTER TABLE "iam"."approved_execution_events" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "iam"."approved_execution_events" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "iam"."approved_execution_events" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "iam"."action_audit_events" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_issuer_party_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "source_evidence_version_id" uuid,
  "source_author_label" text,
  "actor_id" uuid NOT NULL,
  "capability_definition_id" uuid NOT NULL,
  "target_reference_id" uuid,
  "access_scope_id" uuid,
  "occurred_at" timestamptz(6) NOT NULL,
  "audit_outcome_code" text NOT NULL,
  "audit_outcome_code_version_id" uuid NOT NULL,
  "logical_operation_key" text,
  "changed_field_keys" jsonb,
  "authority_decision_id" uuid,
  "safe_reason_code" text,
  "logical_operation_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "safe_reason_code_version_id" uuid,
  CONSTRAINT "p_7bbaeac7af217f7f28_ck" PRIMARY KEY ("id")
);

ALTER TABLE "iam"."action_audit_events" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "iam"."action_audit_events" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "iam"."action_audit_events" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "iam"."bootstrap_authority_events" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_issuer_party_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "source_evidence_version_id" uuid,
  "source_author_label" text,
  "actor_id" uuid NOT NULL,
  "record_authority_scope_id" uuid NOT NULL,
  "trusted_operator_basis" text NOT NULL,
  "allowed_setup_action_keys" text[] NOT NULL,
  "recorded_at" timestamptz(6) NOT NULL,
  "expires_at" timestamptz(6) NOT NULL,
  "bootstrap_state_code" text NOT NULL,
  "bootstrap_state_code_version_id" uuid NOT NULL,
  "basis_evidence_version_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  CONSTRAINT "p_33a963b93aa45c8f52_ck" PRIMARY KEY ("id")
);

ALTER TABLE "iam"."bootstrap_authority_events" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "iam"."bootstrap_authority_events" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "iam"."bootstrap_authority_events" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "platform"."data_spaces" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "space_label" text NOT NULL,
  "operator_party_id" uuid NOT NULL,
  "provisioned_at" timestamptz(6),
  "restricted_at" timestamptz(6),
  "closed_at" timestamptz(6),
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  CONSTRAINT "p_4ea12a572c0ae13150_ck" PRIMARY KEY ("id")
);

ALTER TABLE "platform"."data_spaces" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "platform"."data_spaces" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "platform"."data_spaces" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "platform"."identifier_namespaces" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid,
  "namespace_code" text NOT NULL,
  "retired_at" timestamptz(6),
  "first_issued_at" timestamptz(6),
  "namespace_code_version_id" uuid NOT NULL,
  CONSTRAINT "p_ea898febbc1717a8f0_ck" PRIMARY KEY ("id")
);

ALTER TABLE "platform"."identifier_namespaces" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "platform"."identifier_namespaces" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "platform"."identifier_namespaces" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "platform"."record_kinds" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "kind_key" text NOT NULL,
  "prefix_code" text NOT NULL,
  "schema_name" text NOT NULL,
  "table_name" text NOT NULL,
  "contract_revision" text NOT NULL,
  "enabled_at" timestamptz(6),
  "prefix_code_version_id" uuid NOT NULL,
  CONSTRAINT "p_6e79ea943b3b567506_ck" PRIMARY KEY ("id")
);

ALTER TABLE "platform"."record_kinds" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "platform"."record_kinds" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "platform"."record_kinds" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "platform"."record_fields" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "record_kind_id" uuid NOT NULL,
  "field_key" text NOT NULL,
  "physical_owner" text NOT NULL,
  "logical_type_key" text NOT NULL,
  "sensitivity_key" text NOT NULL,
  "contract_revision" text NOT NULL,
  "allowed_operations" text[] NOT NULL,
  CONSTRAINT "p_c03a2cf45f9df7d24b_ck" PRIMARY KEY ("id")
);

ALTER TABLE "platform"."record_fields" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "platform"."record_fields" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "platform"."record_fields" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "platform"."identifier_counters" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "allocating_namespace_id" uuid NOT NULL,
  "record_kind_id" uuid NOT NULL,
  "last_issued_value" bigint NOT NULL DEFAULT 0,
  "last_committed_issue_at" timestamptz(6),
  CONSTRAINT "p_91893f6bff7e99c23f_ck" PRIMARY KEY ("id")
);

ALTER TABLE "platform"."identifier_counters" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "platform"."identifier_counters" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "platform"."identifier_counters" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "platform"."record_references" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid,
  "target_kind_key" text NOT NULL,
  CONSTRAINT "p_b011a981eec5248c51_ck" PRIMARY KEY ("id")
);

ALTER TABLE "platform"."record_references" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "platform"."record_references" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "platform"."record_references" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "platform"."logical_operations" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid,
  "acting_actor_id" uuid NOT NULL,
  "initiating_actor_id" uuid,
  "command_key" text NOT NULL,
  "idempotency_key" text NOT NULL,
  "input_contract_revision" text NOT NULL,
  "input_digest" bytea NOT NULL,
  "target_reference_id" uuid,
  "result_reference_id" uuid,
  "completed_at" timestamptz(6),
  "safe_outcome_key" text,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  CONSTRAINT "p_d883d1aa4c073150f9_ck" PRIMARY KEY ("id")
);

ALTER TABLE "platform"."logical_operations" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "platform"."logical_operations" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "platform"."logical_operations" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "reference"."code_sets" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "set_key" text NOT NULL,
  "display_name" text NOT NULL,
  "purpose" text NOT NULL,
  CONSTRAINT "p_f70b56dc59c47e8d25_ck" PRIMARY KEY ("id")
);

ALTER TABLE "reference"."code_sets" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "reference"."code_sets" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "reference"."code_sets" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "reference"."code_set_versions" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "code_set_id" uuid NOT NULL,
  "version_number" integer NOT NULL,
  "published_at" timestamptz(6),
  "retired_at" timestamptz(6),
  "source_description" text NOT NULL,
  CONSTRAINT "p_c3994e01aa486a470f_ck" PRIMARY KEY ("id")
);

ALTER TABLE "reference"."code_set_versions" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "reference"."code_set_versions" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "reference"."code_set_versions" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "reference"."code_values" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "code_set_version_id" uuid NOT NULL,
  "code" text NOT NULL,
  "display_label" text NOT NULL,
  "description" text,
  "chip_color_key" text,
  "sort_order" integer NOT NULL DEFAULT 0,
  CONSTRAINT "p_e8d6ec252094528c50_ck" PRIMARY KEY ("id")
);

ALTER TABLE "reference"."code_values" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "reference"."code_values" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "reference"."code_values" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "identity"."actor_person_links" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "actor_id" uuid NOT NULL,
  "person_id" uuid NOT NULL,
  "association_basis" text NOT NULL,
  "effective_from_at" timestamptz(6) NOT NULL,
  "effective_until_at" timestamptz(6),
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  CONSTRAINT "p_8ef81d863e918b2447_ck" PRIMARY KEY ("id")
);

ALTER TABLE "identity"."actor_person_links" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "identity"."actor_person_links" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "identity"."actor_person_links" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "iam"."authority_effect_revisions" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "effect_contract_key" text NOT NULL,
  "revision_number" integer NOT NULL,
  "target_reference_id" uuid NOT NULL,
  "target_material_revision" bigint,
  "proposed_actor_id" uuid,
  "proposed_role_version_id" uuid,
  "proposed_access_scope_id" uuid,
  "proposed_effective_from_at" timestamptz(6),
  "proposed_effective_until_at" timestamptz(6),
  "supersedes_effect_id" uuid,
  "proposal_reason" text NOT NULL,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  CONSTRAINT "p_9e1a8689a028b0b5c2_ck" PRIMARY KEY ("id")
);

ALTER TABLE "iam"."authority_effect_revisions" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "iam"."authority_effect_revisions" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "iam"."authority_effect_revisions" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "patient"."registration_revisions" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "patient_record_id" uuid NOT NULL,
  "revision_number" bigint NOT NULL,
  "supersedes_revision_id" uuid,
  "change_reason" text NOT NULL,
  "issuing_facility_id" uuid NOT NULL,
  "person_id" uuid,
  "identity_state_code" text NOT NULL,
  "identity_state_code_version_id" uuid NOT NULL,
  "local_reference" text,
  "reference_kind" text,
  "recorded_name" text,
  "identity_description" text,
  "date_of_birth" date,
  "reported_age_value" numeric,
  "reported_age_unit_code" text,
  "reported_age_unit_code_version_id" uuid,
  "age_as_of_date" date,
  "age_source_text" text,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "reference_kind_version_id" uuid,
  CONSTRAINT "p_586d2753dcdf931527_ck" PRIMARY KEY ("id")
);

ALTER TABLE "patient"."registration_revisions" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "patient"."registration_revisions" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "patient"."registration_revisions" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "scheduling"."appointment_date_preferences" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "appointment_request_id" uuid NOT NULL,
  "preference_rank" integer NOT NULL,
  "preferred_date" date NOT NULL,
  "preference_note" text,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  CONSTRAINT "p_12f9f862ea7334040d_ck" PRIMARY KEY ("id")
);

ALTER TABLE "scheduling"."appointment_date_preferences" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "scheduling"."appointment_date_preferences" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "scheduling"."appointment_date_preferences" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "iam"."subject_representation_grants" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "source_issuer_party_id" uuid,
  "source_author_label" text,
  "representative_actor_id" uuid NOT NULL,
  "patient_record_id" uuid NOT NULL,
  "access_scope_id" uuid NOT NULL,
  "accepted_capacity_note" text NOT NULL,
  "authority_decision_id" uuid NOT NULL,
  "effective_from_at" timestamptz(6) NOT NULL,
  "effective_until_at" timestamptz(6),
  "representation_state_code" text NOT NULL,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "representation_state_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_3fb0d966e24ed84b06_ck" PRIMARY KEY ("id")
);

ALTER TABLE "iam"."subject_representation_grants" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "iam"."subject_representation_grants" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "iam"."subject_representation_grants" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "iam"."support_access_sessions" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "source_issuer_party_id" uuid,
  "source_author_label" text,
  "support_actor_id" uuid NOT NULL,
  "scoped_role_assignment_id" uuid NOT NULL,
  "authority_decision_id" uuid NOT NULL,
  "support_request_reference" text NOT NULL,
  "starts_at" timestamptz(6) NOT NULL,
  "ends_at" timestamptz(6) NOT NULL,
  "activated_at" timestamptz(6),
  "terminated_at" timestamptz(6),
  "assistance_purpose" text NOT NULL,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_7bcbe90e7e6b503a78_ck" PRIMARY KEY ("id")
);

ALTER TABLE "iam"."support_access_sessions" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "iam"."support_access_sessions" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "iam"."support_access_sessions" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "identity"."source_associations" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "source_issuer_party_id" uuid,
  "source_author_label" text,
  "patient_record_id" uuid NOT NULL,
  "external_subject_ref" text NOT NULL,
  "external_subject_issuer" text NOT NULL,
  "association_state_code" text NOT NULL,
  "association_basis" text NOT NULL,
  "reviewer_person_id" uuid,
  "reviewed_at" timestamptz(6),
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "association_state_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_6193e92b9f1466303a_ck" PRIMARY KEY ("id")
);

ALTER TABLE "identity"."source_associations" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "identity"."source_associations" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "identity"."source_associations" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "coordination"."communications" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "source_issuer_party_id" uuid,
  "source_author_label" text,
  "event_time_kind_code" text NOT NULL,
  "event_started_at" timestamptz(6),
  "event_ended_at" timestamptz(6),
  "event_local_date" date,
  "event_time_zone" text,
  "reported_event_text" text,
  "event_time_unknown_reason" text,
  "purpose" text NOT NULL,
  "intended_recipient" text NOT NULL,
  "channel_code" text NOT NULL,
  "communication_result_code" text NOT NULL,
  "content_summary" text NOT NULL,
  "evidence_version_id" uuid,
  "receipt_evidence" text,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "event_time_kind_code_version_id" uuid NOT NULL,
  "channel_code_version_id" uuid NOT NULL,
  "communication_result_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_ffda6670cbe4461d8e_ck" PRIMARY KEY ("id")
);

ALTER TABLE "coordination"."communications" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "coordination"."communications" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "coordination"."communications" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "coordination"."follow_up_items" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "patient_record_id" uuid,
  "subject_basis_code" text NOT NULL,
  "source_subject_ref" text,
  "source_subject_issuer" text,
  "subject_description" text,
  "subject_evidence_version_id" uuid,
  "source_issuer_party_id" uuid,
  "source_author_label" text,
  "proposing_review_id" uuid,
  "action_description" text NOT NULL,
  "follow_up_state_code" text NOT NULL,
  "reason_text" text NOT NULL,
  "maintaining_function" text NOT NULL,
  "intended_receiver" text,
  "intended_review_on" date,
  "resolution_evidence" text,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "subject_basis_code_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "follow_up_state_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_b10790847f43306028_ck" PRIMARY KEY ("id")
);

ALTER TABLE "coordination"."follow_up_items" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "coordination"."follow_up_items" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "coordination"."follow_up_items" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "coordination"."handoff_records" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "source_issuer_party_id" uuid,
  "source_author_label" text,
  "event_time_kind_code" text NOT NULL,
  "event_started_at" timestamptz(6),
  "event_ended_at" timestamptz(6),
  "event_local_date" date,
  "event_time_zone" text,
  "reported_event_text" text,
  "event_time_unknown_reason" text,
  "follow_up_item_id" uuid NOT NULL,
  "sending_function" text NOT NULL,
  "intended_receiving_function" text NOT NULL,
  "handoff_result_code" text NOT NULL,
  "actual_receiving_function" text,
  "acceptance_evidence" text,
  "limitation_note" text,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "event_time_kind_code_version_id" uuid NOT NULL,
  "handoff_result_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_1c03a3aaed472fafba_ck" PRIMARY KEY ("id")
);

ALTER TABLE "coordination"."handoff_records" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "coordination"."handoff_records" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "coordination"."handoff_records" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "coordination"."follow_up_plan_item_links" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "source_issuer_party_id" uuid,
  "source_author_label" text,
  "follow_up_item_id" uuid NOT NULL,
  "plan_item_version_id" uuid NOT NULL,
  "association_basis" text NOT NULL,
  "remaining_scope_note" text NOT NULL,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  CONSTRAINT "p_d97218f0720288232b_ck" PRIMARY KEY ("id")
);

ALTER TABLE "coordination"."follow_up_plan_item_links" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "coordination"."follow_up_plan_item_links" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "coordination"."follow_up_plan_item_links" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "clinical"."anatomical_targets" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "patient_record_id" uuid,
  "subject_basis_code" text NOT NULL,
  "source_subject_ref" text,
  "source_subject_issuer" text,
  "subject_description" text,
  "subject_evidence_version_id" uuid,
  "source_issuer_party_id" uuid,
  "source_author_label" text,
  "target_kind_code" text NOT NULL,
  "target_description" text NOT NULL,
  "anatomy_code" text,
  "anatomy_code_system" text,
  "anatomy_code_version" text,
  "laterality_code" text,
  "surface_or_subsite" text,
  "dentition_context" text,
  "as_of_date" date,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "subject_basis_code_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "target_kind_code_version_id" uuid NOT NULL,
  "anatomy_code_version_id" uuid,
  "laterality_code_version_id" uuid,
  "source_timing_text" text,
  CONSTRAINT "p_8dccf3bec541bef4a1_ck" PRIMARY KEY ("id")
);

ALTER TABLE "clinical"."anatomical_targets" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "clinical"."anatomical_targets" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "clinical"."anatomical_targets" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "clinical"."findings" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "patient_record_id" uuid,
  "subject_basis_code" text NOT NULL,
  "source_subject_ref" text,
  "source_subject_issuer" text,
  "subject_description" text,
  "subject_evidence_version_id" uuid,
  "source_issuer_party_id" uuid,
  "source_author_label" text,
  "event_time_kind_code" text NOT NULL,
  "event_started_at" timestamptz(6),
  "event_ended_at" timestamptz(6),
  "event_local_date" date,
  "event_time_zone" text,
  "reported_event_text" text,
  "event_time_unknown_reason" text,
  "clinical_contact_id" uuid,
  "finding_kind" text NOT NULL,
  "value_kind_code" text NOT NULL,
  "value_decimal" numeric(24,6),
  "unit_code" text,
  "unit_system" text,
  "unit_basis_note" text,
  "value_text" text,
  "value_boolean" boolean,
  "value_code" text,
  "value_code_system" text,
  "missing_value_reason" text,
  "measurement_method" text,
  "observer_person_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "subject_basis_code_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "event_time_kind_code_version_id" uuid NOT NULL,
  "value_kind_code_version_id" uuid NOT NULL,
  "finding_kind_version_id" uuid NOT NULL,
  "unit_code_version_id" uuid,
  "value_code_version_id" uuid,
  "source_timing_text" text,
  CONSTRAINT "p_10861a4273ff6f7f55_ck" PRIMARY KEY ("id")
);

ALTER TABLE "clinical"."findings" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "clinical"."findings" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "clinical"."findings" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "clinical"."clinical_assessments" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "patient_record_id" uuid,
  "subject_basis_code" text NOT NULL,
  "source_subject_ref" text,
  "source_subject_issuer" text,
  "subject_description" text,
  "subject_evidence_version_id" uuid,
  "source_issuer_party_id" uuid,
  "source_author_label" text,
  "event_time_kind_code" text NOT NULL,
  "event_started_at" timestamptz(6),
  "event_ended_at" timestamptz(6),
  "event_local_date" date,
  "event_time_zone" text,
  "reported_event_text" text,
  "event_time_unknown_reason" text,
  "clinical_contact_id" uuid,
  "assessment_text" text NOT NULL,
  "assessment_certainty_code" text NOT NULL,
  "diagnosis_code" text,
  "diagnosis_code_system" text,
  "diagnosis_code_version" text,
  "author_person_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "subject_basis_code_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "event_time_kind_code_version_id" uuid NOT NULL,
  "assessment_certainty_code_version_id" uuid NOT NULL,
  "diagnosis_code_version_id" uuid,
  "source_timing_text" text,
  CONSTRAINT "p_e2fbef2e29f1cfda92_ck" PRIMARY KEY ("id")
);

ALTER TABLE "clinical"."clinical_assessments" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "clinical"."clinical_assessments" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "clinical"."clinical_assessments" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "clinical"."finding_target_links" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "source_issuer_party_id" uuid,
  "source_author_label" text,
  "finding_id" uuid NOT NULL,
  "anatomical_target_id" uuid NOT NULL,
  "association_basis" text NOT NULL,
  "site_qualifier" text,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  CONSTRAINT "p_a1563c0089f3a007f5_ck" PRIMARY KEY ("id")
);

ALTER TABLE "clinical"."finding_target_links" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "clinical"."finding_target_links" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "clinical"."finding_target_links" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "clinical"."assessment_finding_links" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "source_issuer_party_id" uuid,
  "source_author_label" text,
  "clinical_assessment_id" uuid NOT NULL,
  "finding_id" uuid NOT NULL,
  "association_basis" text NOT NULL,
  "considered_scope_note" text,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  CONSTRAINT "p_be5161f9f6fc31bb56_ck" PRIMARY KEY ("id")
);

ALTER TABLE "clinical"."assessment_finding_links" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "clinical"."assessment_finding_links" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "clinical"."assessment_finding_links" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "clinical"."plan_versions" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "patient_record_id" uuid,
  "subject_basis_code" text NOT NULL,
  "source_subject_ref" text,
  "source_subject_issuer" text,
  "subject_description" text,
  "subject_evidence_version_id" uuid,
  "source_issuer_party_id" uuid,
  "source_author_label" text,
  "plan_title" text NOT NULL,
  "version_label" text,
  "plan_record_state_code" text NOT NULL,
  "author_person_id" uuid,
  "author_label" text,
  "authored_at" timestamptz(6),
  "issued_at" timestamptz(6),
  "issued_on" date,
  "revision_reason" text,
  "source_timing_note" text,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "subject_basis_code_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "plan_record_state_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_4c31bb430530e23043_ck" PRIMARY KEY ("id")
);

ALTER TABLE "clinical"."plan_versions" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "clinical"."plan_versions" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "clinical"."plan_versions" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "clinical"."plan_item_intents" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "patient_record_id" uuid,
  "subject_basis_code" text NOT NULL,
  "source_subject_ref" text,
  "source_subject_issuer" text,
  "subject_description" text,
  "subject_evidence_version_id" uuid,
  "source_issuer_party_id" uuid,
  "source_author_label" text,
  "intent_description" text NOT NULL,
  "identity_basis" text NOT NULL,
  "source_intent_ref" text,
  "source_intent_issuer" text,
  "identity_uncertainty_note" text,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "subject_basis_code_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  CONSTRAINT "p_a4cd8b6409addcbba4_ck" PRIMARY KEY ("id")
);

ALTER TABLE "clinical"."plan_item_intents" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "clinical"."plan_item_intents" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "clinical"."plan_item_intents" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "clinical"."plan_item_versions" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "source_issuer_party_id" uuid,
  "source_author_label" text,
  "plan_version_id" uuid NOT NULL,
  "plan_item_intent_id" uuid NOT NULL,
  "intended_work_description" text NOT NULL,
  "stage_label" text,
  "sequence_number" bigint,
  "scope_note" text NOT NULL,
  "item_disposition_code" text NOT NULL,
  "planned_start_on" date,
  "planned_end_on" date,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "item_disposition_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_f8d65ea6178887d565_ck" PRIMARY KEY ("id")
);

ALTER TABLE "clinical"."plan_item_versions" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "clinical"."plan_item_versions" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "clinical"."plan_item_versions" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "clinical"."performed_works" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "patient_record_id" uuid,
  "subject_basis_code" text NOT NULL,
  "source_subject_ref" text,
  "source_subject_issuer" text,
  "subject_description" text,
  "subject_evidence_version_id" uuid,
  "source_issuer_party_id" uuid,
  "source_author_label" text,
  "event_time_kind_code" text NOT NULL,
  "event_started_at" timestamptz(6),
  "event_ended_at" timestamptz(6),
  "event_local_date" date,
  "event_time_zone" text,
  "reported_event_text" text,
  "event_time_unknown_reason" text,
  "clinical_contact_id" uuid,
  "work_description" text NOT NULL,
  "work_completion_code" text NOT NULL,
  "actual_scope_note" text NOT NULL,
  "performer_person_id" uuid,
  "performer_label" text,
  "performer_unknown_reason" text,
  "quantity_performed" numeric(24,6),
  "quantity_unit" text,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "subject_basis_code_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "event_time_kind_code_version_id" uuid NOT NULL,
  "work_completion_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_f71620d84abd6289a1_ck" PRIMARY KEY ("id")
);

ALTER TABLE "clinical"."performed_works" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "clinical"."performed_works" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "clinical"."performed_works" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "clinical"."work_plan_links" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "source_issuer_party_id" uuid,
  "source_author_label" text,
  "performed_work_id" uuid NOT NULL,
  "plan_item_version_id" uuid NOT NULL,
  "link_purpose_code" text NOT NULL,
  "fulfilled_scope_note" text NOT NULL,
  "association_basis" text NOT NULL,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "link_purpose_code_version_id" uuid NOT NULL,
  CONSTRAINT "p_b024861bd138165012_ck" PRIMARY KEY ("id")
);

ALTER TABLE "clinical"."work_plan_links" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "clinical"."work_plan_links" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "clinical"."work_plan_links" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "clinical"."plan_assessment_links" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "source_issuer_party_id" uuid,
  "source_author_label" text,
  "plan_version_id" uuid NOT NULL,
  "clinical_assessment_id" uuid NOT NULL,
  "association_basis" text NOT NULL,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  CONSTRAINT "p_6683471cd3ae9332fd_ck" PRIMARY KEY ("id")
);

ALTER TABLE "clinical"."plan_assessment_links" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "clinical"."plan_assessment_links" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "clinical"."plan_assessment_links" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "clinical"."plan_revision_links" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "source_issuer_party_id" uuid,
  "source_author_label" text,
  "new_plan_version_id" uuid NOT NULL,
  "prior_plan_version_id" uuid NOT NULL,
  "association_basis" text NOT NULL,
  "revision_scope" text NOT NULL,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  CONSTRAINT "p_122635433699822c1c_ck" PRIMARY KEY ("id")
);

ALTER TABLE "clinical"."plan_revision_links" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "clinical"."plan_revision_links" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "clinical"."plan_revision_links" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "clinical"."plan_intent_replacement_links" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "source_issuer_party_id" uuid,
  "source_author_label" text,
  "new_intent_id" uuid NOT NULL,
  "prior_intent_id" uuid NOT NULL,
  "association_basis" text NOT NULL,
  "decision_evidence_version_id" uuid,
  "replacement_scope" text NOT NULL,
  "decision_on" date,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_3e1b83f2dce9af3b93_ck" PRIMARY KEY ("id")
);

ALTER TABLE "clinical"."plan_intent_replacement_links" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "clinical"."plan_intent_replacement_links" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "clinical"."plan_intent_replacement_links" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "clinical"."plan_item_target_links" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "source_issuer_party_id" uuid,
  "source_author_label" text,
  "plan_item_version_id" uuid NOT NULL,
  "anatomical_target_id" uuid NOT NULL,
  "association_basis" text NOT NULL,
  "intended_scope_note" text NOT NULL,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  CONSTRAINT "p_06bb3b509a1b4889a0_ck" PRIMARY KEY ("id")
);

ALTER TABLE "clinical"."plan_item_target_links" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "clinical"."plan_item_target_links" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "clinical"."plan_item_target_links" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "clinical"."work_target_links" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "source_issuer_party_id" uuid,
  "source_author_label" text,
  "performed_work_id" uuid NOT NULL,
  "anatomical_target_id" uuid NOT NULL,
  "association_basis" text NOT NULL,
  "actual_scope_note" text NOT NULL,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  CONSTRAINT "p_a41445af511f077aa3_ck" PRIMARY KEY ("id")
);

ALTER TABLE "clinical"."work_target_links" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "clinical"."work_target_links" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "clinical"."work_target_links" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "clinical"."work_evidence_links" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "source_issuer_party_id" uuid,
  "source_author_label" text,
  "performed_work_id" uuid NOT NULL,
  "evidence_version_id" uuid NOT NULL,
  "association_basis" text NOT NULL,
  "evidence_role_code" text NOT NULL,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "evidence_role_code_version_id" uuid NOT NULL,
  CONSTRAINT "p_1e6062865488aef0a3_ck" PRIMARY KEY ("id")
);

ALTER TABLE "clinical"."work_evidence_links" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "clinical"."work_evidence_links" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "clinical"."work_evidence_links" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "clinical"."clinical_reviews" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "patient_record_id" uuid,
  "subject_basis_code" text NOT NULL,
  "source_subject_ref" text,
  "source_subject_issuer" text,
  "subject_description" text,
  "subject_evidence_version_id" uuid,
  "source_issuer_party_id" uuid,
  "source_author_label" text,
  "event_time_kind_code" text NOT NULL,
  "event_started_at" timestamptz(6),
  "event_ended_at" timestamptz(6),
  "event_local_date" date,
  "event_time_zone" text,
  "reported_event_text" text,
  "event_time_unknown_reason" text,
  "clinical_contact_id" uuid,
  "reviewer_person_id" uuid,
  "reviewer_label" text,
  "reviewer_unknown_reason" text,
  "review_record_state_code" text NOT NULL,
  "review_note" text,
  "resulting_action_text" text,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "subject_basis_code_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "event_time_kind_code_version_id" uuid NOT NULL,
  "review_record_state_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_a9930bc92f5cea3d42_ck" PRIMARY KEY ("id")
);

ALTER TABLE "clinical"."clinical_reviews" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "clinical"."clinical_reviews" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "clinical"."clinical_reviews" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "clinical"."review_evidence_links" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "source_issuer_party_id" uuid,
  "source_author_label" text,
  "clinical_review_id" uuid NOT NULL,
  "evidence_version_id" uuid NOT NULL,
  "reviewed_scope" text,
  "association_basis" text NOT NULL,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  CONSTRAINT "p_1aaefa2f93670481a4_ck" PRIMARY KEY ("id")
);

ALTER TABLE "clinical"."review_evidence_links" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "clinical"."review_evidence_links" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "clinical"."review_evidence_links" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "clinical"."contact_evidence_links" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "source_issuer_party_id" uuid,
  "source_author_label" text,
  "clinical_contact_id" uuid NOT NULL,
  "evidence_version_id" uuid NOT NULL,
  "association_basis" text NOT NULL,
  "documentation_purpose_code" text NOT NULL,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "documentation_purpose_code_version_id" uuid NOT NULL,
  CONSTRAINT "p_f3e4b6863136f3ca25_ck" PRIMARY KEY ("id")
);

ALTER TABLE "clinical"."contact_evidence_links" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "clinical"."contact_evidence_links" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "clinical"."contact_evidence_links" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "clinical"."assessment_evidence_links" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "source_issuer_party_id" uuid,
  "source_author_label" text,
  "clinical_assessment_id" uuid NOT NULL,
  "evidence_version_id" uuid NOT NULL,
  "association_basis" text NOT NULL,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  CONSTRAINT "p_9c578768f60d2b2c75_ck" PRIMARY KEY ("id")
);

ALTER TABLE "clinical"."assessment_evidence_links" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "clinical"."assessment_evidence_links" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "clinical"."assessment_evidence_links" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "clinical"."assessment_review_links" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "source_issuer_party_id" uuid,
  "source_author_label" text,
  "clinical_assessment_id" uuid NOT NULL,
  "clinical_review_id" uuid NOT NULL,
  "association_basis" text NOT NULL,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  CONSTRAINT "p_ab69f6cae50b819ab8_ck" PRIMARY KEY ("id")
);

ALTER TABLE "clinical"."assessment_review_links" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "clinical"."assessment_review_links" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "clinical"."assessment_review_links" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "clinical"."plan_review_links" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "source_issuer_party_id" uuid,
  "source_author_label" text,
  "plan_version_id" uuid NOT NULL,
  "clinical_review_id" uuid NOT NULL,
  "association_basis" text NOT NULL,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  CONSTRAINT "p_203fcfa2f92ebd7e2d_ck" PRIMARY KEY ("id")
);

ALTER TABLE "clinical"."plan_review_links" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "clinical"."plan_review_links" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "clinical"."plan_review_links" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "clinical"."scoped_care_decisions" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "patient_record_id" uuid,
  "subject_basis_code" text NOT NULL,
  "source_subject_ref" text,
  "source_subject_issuer" text,
  "subject_description" text,
  "subject_evidence_version_id" uuid,
  "source_issuer_party_id" uuid,
  "source_author_label" text,
  "event_time_kind_code" text NOT NULL,
  "event_started_at" timestamptz(6),
  "event_ended_at" timestamptz(6),
  "event_local_date" date,
  "event_time_zone" text,
  "reported_event_text" text,
  "event_time_unknown_reason" text,
  "decision_purpose" text NOT NULL,
  "decision_result_code" text NOT NULL,
  "stating_person_id" uuid,
  "stating_person_label" text,
  "stated_capacity" text NOT NULL,
  "authority_evidence_note" text,
  "decision_note" text NOT NULL,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "subject_basis_code_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "event_time_kind_code_version_id" uuid NOT NULL,
  "decision_result_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_79a7af6147082fa05e_ck" PRIMARY KEY ("id")
);

ALTER TABLE "clinical"."scoped_care_decisions" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "clinical"."scoped_care_decisions" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "clinical"."scoped_care_decisions" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "clinical"."plan_item_decision_links" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "source_issuer_party_id" uuid,
  "source_author_label" text,
  "plan_item_version_id" uuid NOT NULL,
  "scoped_care_decision_id" uuid NOT NULL,
  "association_basis" text NOT NULL,
  "decision_scope_note" text NOT NULL,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  CONSTRAINT "p_5b9e977d13e1dfd7d1_ck" PRIMARY KEY ("id")
);

ALTER TABLE "clinical"."plan_item_decision_links" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "clinical"."plan_item_decision_links" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "clinical"."plan_item_decision_links" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "clinical"."work_decision_links" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "source_issuer_party_id" uuid,
  "source_author_label" text,
  "performed_work_id" uuid NOT NULL,
  "scoped_care_decision_id" uuid NOT NULL,
  "association_basis" text NOT NULL,
  "association_purpose_code" text NOT NULL,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "association_purpose_code_version_id" uuid NOT NULL,
  CONSTRAINT "p_69b545dbf3a5889ef6_ck" PRIMARY KEY ("id")
);

ALTER TABLE "clinical"."work_decision_links" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "clinical"."work_decision_links" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "clinical"."work_decision_links" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "clinical"."decision_evidence_links" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "source_issuer_party_id" uuid,
  "source_author_label" text,
  "scoped_care_decision_id" uuid NOT NULL,
  "evidence_version_id" uuid NOT NULL,
  "association_basis" text NOT NULL,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  CONSTRAINT "p_dbb204e14099079c69_ck" PRIMARY KEY ("id")
);

ALTER TABLE "clinical"."decision_evidence_links" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "clinical"."decision_evidence_links" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "clinical"."decision_evidence_links" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "clinical"."decision_communication_links" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "source_issuer_party_id" uuid,
  "source_author_label" text,
  "scoped_care_decision_id" uuid NOT NULL,
  "communication_id" uuid NOT NULL,
  "association_basis" text NOT NULL,
  "communicated_scope_note" text NOT NULL,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  CONSTRAINT "p_da0aa82305a1fbce8d_ck" PRIMARY KEY ("id")
);

ALTER TABLE "clinical"."decision_communication_links" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "clinical"."decision_communication_links" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "clinical"."decision_communication_links" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "diagnostics"."specimens" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "patient_record_id" uuid,
  "subject_basis_code" text NOT NULL,
  "source_subject_ref" text,
  "source_subject_issuer" text,
  "subject_description" text,
  "subject_evidence_version_id" uuid,
  "source_issuer_party_id" uuid,
  "source_author_label" text,
  "material_description" text NOT NULL,
  "specimen_reference" text,
  "reference_issuer" text,
  "collection_at" timestamptz(6),
  "collection_on" date,
  "received_at" timestamptz(6),
  "specimen_origin_code" text NOT NULL,
  "container_reference" text,
  "condition_note" text,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "subject_basis_code_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "specimen_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_1968a6c3224eeb0f96_ck" PRIMARY KEY ("id")
);

ALTER TABLE "diagnostics"."specimens" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "diagnostics"."specimens" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "diagnostics"."specimens" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "diagnostics"."specimen_custodies" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "source_issuer_party_id" uuid,
  "source_author_label" text,
  "event_time_kind_code" text NOT NULL,
  "event_started_at" timestamptz(6),
  "event_ended_at" timestamptz(6),
  "event_local_date" date,
  "event_time_zone" text,
  "reported_event_text" text,
  "event_time_unknown_reason" text,
  "specimen_id" uuid NOT NULL,
  "sending_custodian" text,
  "receiving_custodian" text,
  "custody_event_code" text NOT NULL,
  "quantity" numeric(24,6),
  "quantity_unit" text,
  "acceptance_evidence" text,
  "limitation_note" text,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "event_time_kind_code_version_id" uuid NOT NULL,
  "custody_event_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_0c83cc901c81bfb918_ck" PRIMARY KEY ("id")
);

ALTER TABLE "diagnostics"."specimen_custodies" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "diagnostics"."specimen_custodies" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "diagnostics"."specimen_custodies" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "diagnostics"."specimen_derivation_links" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "source_issuer_party_id" uuid,
  "source_author_label" text,
  "derived_specimen_id" uuid NOT NULL,
  "source_specimen_id" uuid NOT NULL,
  "association_basis" text NOT NULL,
  "process_description" text NOT NULL,
  "processed_at" timestamptz(6),
  "source_quantity" numeric(24,6),
  "quantity_unit" text,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_01f0df9e44e6ea7517_ck" PRIMARY KEY ("id")
);

ALTER TABLE "diagnostics"."specimen_derivation_links" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "diagnostics"."specimen_derivation_links" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "diagnostics"."specimen_derivation_links" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "diagnostics"."work_specimen_links" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "source_issuer_party_id" uuid,
  "source_author_label" text,
  "performed_work_id" uuid NOT NULL,
  "specimen_id" uuid NOT NULL,
  "association_basis" text NOT NULL,
  "material_role_code" text NOT NULL,
  "role_scope_note" text NOT NULL,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "material_role_code_version_id" uuid NOT NULL,
  CONSTRAINT "p_b8c65de53eb82e9d4a_ck" PRIMARY KEY ("id")
);

ALTER TABLE "diagnostics"."work_specimen_links" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "diagnostics"."work_specimen_links" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "diagnostics"."work_specimen_links" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "catalogue"."product_definitions" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "source_issuer_party_id" uuid,
  "source_author_label" text,
  "product_name" text NOT NULL,
  "manufacturer_name" text,
  "model_reference" text,
  "product_code" text,
  "product_code_system" text,
  "product_kind_code" text,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "product_kind_code_version_id" uuid,
  "product_code_version_id" uuid,
  CONSTRAINT "p_a3dbc3b893d9d54553_ck" PRIMARY KEY ("id")
);

ALTER TABLE "catalogue"."product_definitions" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "catalogue"."product_definitions" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "catalogue"."product_definitions" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "supply"."device_units" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "source_issuer_party_id" uuid,
  "source_author_label" text,
  "product_definition_id" uuid,
  "unit_description" text NOT NULL,
  "serial_number" text,
  "batch_reference" text,
  "external_unit_reference" text,
  "external_unit_issuer" text,
  "identity_uncertainty_note" text,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  CONSTRAINT "p_4bae3f6fcabdfc80e6_ck" PRIMARY KEY ("id")
);

ALTER TABLE "supply"."device_units" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "supply"."device_units" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "supply"."device_units" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "supply"."device_uses" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "patient_record_id" uuid,
  "subject_basis_code" text NOT NULL,
  "source_subject_ref" text,
  "source_subject_issuer" text,
  "subject_description" text,
  "subject_evidence_version_id" uuid,
  "source_issuer_party_id" uuid,
  "source_author_label" text,
  "event_time_kind_code" text NOT NULL,
  "event_started_at" timestamptz(6),
  "event_ended_at" timestamptz(6),
  "event_local_date" date,
  "event_time_zone" text,
  "reported_event_text" text,
  "event_time_unknown_reason" text,
  "device_unit_id" uuid,
  "product_definition_id" uuid,
  "performed_work_id" uuid,
  "product_description" text,
  "use_basis_code" text NOT NULL,
  "use_description" text NOT NULL,
  "patient_site_description" text,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "subject_basis_code_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "event_time_kind_code_version_id" uuid NOT NULL,
  "use_basis_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_bea5b7068ad85aeb1c_ck" PRIMARY KEY ("id")
);

ALTER TABLE "supply"."device_uses" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "supply"."device_uses" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "supply"."device_uses" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "supply"."device_custodies" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "source_issuer_party_id" uuid,
  "source_author_label" text,
  "event_time_kind_code" text NOT NULL,
  "event_started_at" timestamptz(6),
  "event_ended_at" timestamptz(6),
  "event_local_date" date,
  "event_time_zone" text,
  "reported_event_text" text,
  "event_time_unknown_reason" text,
  "device_unit_id" uuid NOT NULL,
  "sending_custodian" text,
  "receiving_custodian" text,
  "custody_event_code" text NOT NULL,
  "acceptance_evidence" text,
  "limitation_note" text,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "event_time_kind_code_version_id" uuid NOT NULL,
  "custody_event_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_c1b649c1331f91464c_ck" PRIMARY KEY ("id")
);

ALTER TABLE "supply"."device_custodies" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "supply"."device_custodies" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "supply"."device_custodies" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "finance"."estimate_versions" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "patient_record_id" uuid,
  "subject_basis_code" text NOT NULL,
  "source_subject_ref" text,
  "source_subject_issuer" text,
  "subject_description" text,
  "subject_evidence_version_id" uuid,
  "source_issuer_party_id" uuid,
  "source_author_label" text,
  "amount_state_code" text NOT NULL,
  "amount" numeric(24,6),
  "currency_code" text,
  "estimate_title" text NOT NULL,
  "version_label" text,
  "estimate_scope_code" text NOT NULL,
  "estimate_state_code" text NOT NULL,
  "priced_scope_note" text NOT NULL,
  "issued_on" date,
  "financial_issuer_party_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "subject_basis_code_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "amount_state_code_version_id" uuid NOT NULL,
  "estimate_scope_code_version_id" uuid NOT NULL,
  "estimate_state_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_a6ae2b331f346a32a6_ck" PRIMARY KEY ("id")
);

ALTER TABLE "finance"."estimate_versions" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "finance"."estimate_versions" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "finance"."estimate_versions" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "finance"."charge_items" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "patient_record_id" uuid,
  "subject_basis_code" text NOT NULL,
  "source_subject_ref" text,
  "source_subject_issuer" text,
  "subject_description" text,
  "subject_evidence_version_id" uuid,
  "source_issuer_party_id" uuid,
  "source_author_label" text,
  "amount_state_code" text NOT NULL,
  "amount" numeric(24,6),
  "currency_code" text,
  "charge_description" text NOT NULL,
  "charge_state_code" text NOT NULL,
  "agreed_basis_note" text NOT NULL,
  "quantity" numeric(24,8),
  "quantity_unit" text,
  "unit_price" numeric(24,6),
  "financial_issuer_party_id" uuid,
  "unit_price_currency_code" text,
  "price_unit_description" text,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "subject_basis_code_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "amount_state_code_version_id" uuid NOT NULL,
  "charge_state_code_version_id" uuid NOT NULL,
  CONSTRAINT "p_00821594682c5b382b_ck" PRIMARY KEY ("id")
);

ALTER TABLE "finance"."charge_items" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "finance"."charge_items" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "finance"."charge_items" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "finance"."bills" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "patient_record_id" uuid,
  "subject_basis_code" text NOT NULL,
  "source_subject_ref" text,
  "source_subject_issuer" text,
  "subject_description" text,
  "subject_evidence_version_id" uuid,
  "source_issuer_party_id" uuid,
  "source_author_label" text,
  "amount_state_code" text NOT NULL,
  "amount" numeric(24,6),
  "currency_code" text,
  "bill_reference" text,
  "bill_issuer_label" text,
  "bill_issuer_party_id" uuid,
  "bill_state_code" text NOT NULL,
  "bill_date" date,
  "source_limitation_note" text,
  "replaces_bill_id" uuid,
  "amount_scope_note" text NOT NULL,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "subject_basis_code_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "amount_state_code_version_id" uuid NOT NULL,
  "bill_state_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_2507339cd97d455af2_ck" PRIMARY KEY ("id")
);

ALTER TABLE "finance"."bills" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "finance"."bills" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "finance"."bills" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "finance"."bill_items" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "source_issuer_party_id" uuid,
  "source_author_label" text,
  "amount_state_code" text NOT NULL,
  "amount" numeric(24,6),
  "currency_code" text,
  "bill_id" uuid NOT NULL,
  "description" text NOT NULL,
  "line_reference" text,
  "quantity" numeric(24,8),
  "quantity_unit" text,
  "responsibility_basis" text,
  "responsible_party_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "amount_state_code_version_id" uuid NOT NULL,
  CONSTRAINT "p_ee2316e0681869689c_ck" PRIMARY KEY ("id")
);

ALTER TABLE "finance"."bill_items" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "finance"."bill_items" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "finance"."bill_items" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "finance"."estimate_plan_item_links" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "source_issuer_party_id" uuid,
  "source_author_label" text,
  "estimate_version_id" uuid NOT NULL,
  "plan_item_version_id" uuid NOT NULL,
  "association_basis" text NOT NULL,
  "pricing_scope_code" text NOT NULL,
  "quoted_amount" numeric(24,6),
  "currency_code" text,
  "priced_scope_note" text NOT NULL,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "pricing_scope_code_version_id" uuid NOT NULL,
  CONSTRAINT "p_cb33508818d624b50b_ck" PRIMARY KEY ("id")
);

ALTER TABLE "finance"."estimate_plan_item_links" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "finance"."estimate_plan_item_links" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "finance"."estimate_plan_item_links" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "finance"."estimate_charge_links" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "source_issuer_party_id" uuid,
  "source_author_label" text,
  "estimate_version_id" uuid NOT NULL,
  "charge_item_id" uuid NOT NULL,
  "association_basis" text NOT NULL,
  "pricing_relationship_note" text NOT NULL,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  CONSTRAINT "p_9a6beb0c9e73ff0bd3_ck" PRIMARY KEY ("id")
);

ALTER TABLE "finance"."estimate_charge_links" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "finance"."estimate_charge_links" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "finance"."estimate_charge_links" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "finance"."charge_work_links" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "source_issuer_party_id" uuid,
  "source_author_label" text,
  "charge_item_id" uuid NOT NULL,
  "performed_work_id" uuid NOT NULL,
  "association_basis" text NOT NULL,
  "supported_scope_note" text NOT NULL,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  CONSTRAINT "p_831b25bc27aab775fb_ck" PRIMARY KEY ("id")
);

ALTER TABLE "finance"."charge_work_links" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "finance"."charge_work_links" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "finance"."charge_work_links" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "finance"."bill_item_charge_links" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "source_issuer_party_id" uuid,
  "source_author_label" text,
  "bill_item_id" uuid NOT NULL,
  "charge_item_id" uuid NOT NULL,
  "association_basis" text NOT NULL,
  "association_kind_code" text NOT NULL,
  "attributed_amount" numeric(24,6),
  "currency_code" text,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "association_kind_code_version_id" uuid NOT NULL,
  CONSTRAINT "p_d032d537840870289f_ck" PRIMARY KEY ("id")
);

ALTER TABLE "finance"."bill_item_charge_links" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "finance"."bill_item_charge_links" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "finance"."bill_item_charge_links" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "finance"."collections" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "source_issuer_party_id" uuid,
  "source_author_label" text,
  "event_time_kind_code" text NOT NULL,
  "event_started_at" timestamptz(6),
  "event_ended_at" timestamptz(6),
  "event_local_date" date,
  "event_time_zone" text,
  "reported_event_text" text,
  "event_time_unknown_reason" text,
  "amount_state_code" text NOT NULL,
  "amount" numeric(24,6),
  "currency_code" text,
  "collection_kind_code" text NOT NULL,
  "realisation_state_code" text NOT NULL,
  "receiving_party_id" uuid,
  "receiving_party_label" text,
  "paid_by_party_id" uuid,
  "paid_by_label" text,
  "receipt_reference" text,
  "transaction_reference" text,
  "confirmation_evidence" text,
  "unmatched_reason" text,
  "payment_method_code" text NOT NULL,
  "transaction_reference_issuer" text,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "event_time_kind_code_version_id" uuid NOT NULL,
  "amount_state_code_version_id" uuid NOT NULL,
  "collection_kind_code_version_id" uuid NOT NULL,
  "realisation_state_code_version_id" uuid NOT NULL,
  "payment_method_code_version_id" uuid NOT NULL,
  "authority_period_id" uuid,
  "source_event_key" text,
  "journal_entry_id" uuid,
  "source_timing_text" text,
  CONSTRAINT "p_c3e6a27931dbb53467_ck" PRIMARY KEY ("id")
);

ALTER TABLE "finance"."collections" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "finance"."collections" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "finance"."collections" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "finance"."payment_allocations" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "source_issuer_party_id" uuid,
  "source_author_label" text,
  "amount_state_code" text NOT NULL,
  "amount" numeric(24,6),
  "currency_code" text,
  "collection_id" uuid NOT NULL,
  "bill_id" uuid NOT NULL,
  "bill_item_id" uuid,
  "allocation_state_code" text NOT NULL,
  "allocation_basis" text NOT NULL,
  "applied_at" timestamptz(6),
  "corrects_allocation_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "amount_state_code_version_id" uuid NOT NULL,
  "allocation_state_code_version_id" uuid NOT NULL,
  "authority_period_id" uuid,
  "source_event_key" text,
  "journal_entry_id" uuid,
  "source_timing_text" text,
  CONSTRAINT "p_472e116a00f39b2c1e_ck" PRIMARY KEY ("id")
);

ALTER TABLE "finance"."payment_allocations" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "finance"."payment_allocations" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "finance"."payment_allocations" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "finance"."refund_requests" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "source_issuer_party_id" uuid,
  "source_author_label" text,
  "amount_state_code" text NOT NULL,
  "amount" numeric(24,6),
  "currency_code" text,
  "request_state_code" text NOT NULL,
  "reason_text" text NOT NULL,
  "requester_person_id" uuid,
  "requester_label" text,
  "proposed_payee_label" text,
  "requested_on" date,
  "supporting_evidence_note" text,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "amount_state_code_version_id" uuid NOT NULL,
  "request_state_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_a512bd6127c2388a72_ck" PRIMARY KEY ("id")
);

ALTER TABLE "finance"."refund_requests" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "finance"."refund_requests" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "finance"."refund_requests" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "finance"."refund_decisions" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "source_issuer_party_id" uuid,
  "source_author_label" text,
  "amount_state_code" text NOT NULL,
  "amount" numeric(24,6),
  "currency_code" text,
  "refund_request_id" uuid,
  "decision_state_code" text NOT NULL,
  "decision_reason" text NOT NULL,
  "reviewer_actor_id" uuid,
  "source_reviewer_label" text,
  "payee_basis" text,
  "decision_evidence" text,
  "decided_at" timestamptz(6),
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "amount_state_code_version_id" uuid NOT NULL,
  "decision_state_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_0eaf6608add87f0155_ck" PRIMARY KEY ("id")
);

ALTER TABLE "finance"."refund_decisions" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "finance"."refund_decisions" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "finance"."refund_decisions" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "finance"."refund_payouts" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "source_issuer_party_id" uuid,
  "source_author_label" text,
  "event_time_kind_code" text NOT NULL,
  "event_started_at" timestamptz(6),
  "event_ended_at" timestamptz(6),
  "event_local_date" date,
  "event_time_zone" text,
  "reported_event_text" text,
  "event_time_unknown_reason" text,
  "amount_state_code" text NOT NULL,
  "amount" numeric(24,6),
  "currency_code" text,
  "refund_decision_id" uuid,
  "payout_state_code" text NOT NULL,
  "payee_label" text NOT NULL,
  "transaction_reference" text,
  "confirmation_evidence" text,
  "source_authorisation_note" text,
  "remaining_difference_note" text,
  "payment_method_code" text NOT NULL,
  "transaction_reference_issuer" text,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "event_time_kind_code_version_id" uuid NOT NULL,
  "amount_state_code_version_id" uuid NOT NULL,
  "payout_state_code_version_id" uuid NOT NULL,
  "payment_method_code_version_id" uuid NOT NULL,
  "authority_period_id" uuid,
  "source_event_key" text,
  "journal_entry_id" uuid,
  "effect_version_id" uuid,
  "source_timing_text" text,
  CONSTRAINT "p_3099c988b0ba920721_ck" PRIMARY KEY ("id")
);

ALTER TABLE "finance"."refund_payouts" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "finance"."refund_payouts" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "finance"."refund_payouts" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "finance"."refund_request_collection_links" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "source_issuer_party_id" uuid,
  "source_author_label" text,
  "refund_request_id" uuid NOT NULL,
  "collection_id" uuid NOT NULL,
  "association_basis" text NOT NULL,
  "requested_return_amount" numeric(24,6),
  "currency_code" text,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  CONSTRAINT "p_f6f8195e53a311992f_ck" PRIMARY KEY ("id")
);

ALTER TABLE "finance"."refund_request_collection_links" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "finance"."refund_request_collection_links" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "finance"."refund_request_collection_links" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "finance"."refund_payout_collection_links" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "source_issuer_party_id" uuid,
  "source_author_label" text,
  "refund_payout_id" uuid NOT NULL,
  "collection_id" uuid NOT NULL,
  "association_basis" text NOT NULL,
  "mapping_state_code" text NOT NULL,
  "returned_amount" numeric(24,6),
  "currency_code" text,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "mapping_state_code_version_id" uuid NOT NULL,
  CONSTRAINT "p_b99c31ad81840afede_ck" PRIMARY KEY ("id")
);

ALTER TABLE "finance"."refund_payout_collection_links" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "finance"."refund_payout_collection_links" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "finance"."refund_payout_collection_links" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "records"."evidence_revision_links" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "source_issuer_party_id" uuid,
  "source_author_label" text,
  "new_evidence_version_id" uuid NOT NULL,
  "prior_evidence_version_id" uuid NOT NULL,
  "association_basis" text NOT NULL,
  "change_scope_note" text NOT NULL,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  CONSTRAINT "p_a6c6a8a92285414f04_ck" PRIMARY KEY ("id")
);

ALTER TABLE "records"."evidence_revision_links" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "records"."evidence_revision_links" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "records"."evidence_revision_links" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "records"."disclosure_requests" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "source_issuer_party_id" uuid,
  "source_author_label" text,
  "requestor_actor_id" uuid,
  "source_requestor_label" text,
  "patient_record_id" uuid,
  "subject_evidence_version_id" uuid,
  "request_purpose" text NOT NULL,
  "intended_recipient_label" text NOT NULL,
  "recipient_contact_use_id" uuid,
  "claimed_authority_basis" text NOT NULL,
  "authority_request_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  CONSTRAINT "p_ecf2d45d44bca82d3c_ck" PRIMARY KEY ("id")
);

ALTER TABLE "records"."disclosure_requests" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "records"."disclosure_requests" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "records"."disclosure_requests" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "records"."disclosure_selection_items" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "source_issuer_party_id" uuid,
  "source_author_label" text,
  "disclosure_request_id" uuid NOT NULL,
  "source_ref" uuid NOT NULL,
  "field_projection_version_id" uuid,
  "document_selection_note" text,
  "derivative_evidence_version_id" uuid,
  "authority_decision_id" uuid NOT NULL,
  "recipient_purpose_scope" text NOT NULL,
  "future_access_until_at" timestamptz(6),
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  "proposal_item_id" uuid,
  CONSTRAINT "p_7821186a8770451f85_ck" PRIMARY KEY ("id")
);

ALTER TABLE "records"."disclosure_selection_items" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "records"."disclosure_selection_items" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "records"."disclosure_selection_items" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "records"."disclosure_delivery_events" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "source_issuer_party_id" uuid,
  "source_author_label" text,
  "disclosure_selection_item_id" uuid NOT NULL,
  "issuing_actor_id" uuid NOT NULL,
  "recipient_contact_use_id" uuid,
  "recipient_source_label" text,
  "logical_operation_key" text NOT NULL,
  "issued_at" timestamptz(6) NOT NULL,
  "transport_result_code" text NOT NULL,
  "acknowledged_at" timestamptz(6),
  "acknowledgement_evidence" text,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "transport_result_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_37907d649f5b44e62e_ck" PRIMARY KEY ("id")
);

ALTER TABLE "records"."disclosure_delivery_events" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "records"."disclosure_delivery_events" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "records"."disclosure_delivery_events" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "organisation"."registration_applications" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "application_purpose" text NOT NULL,
  "submitted_on" date,
  "source_reference" text,
  "issuing_authority_name" text,
  "jurisdiction_text" text,
  "facility_id" uuid NOT NULL,
  "evidence_version_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_2c60aaee0118ce611e_ck" PRIMARY KEY ("id")
);

ALTER TABLE "organisation"."registration_applications" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "organisation"."registration_applications" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "organisation"."registration_applications" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "organisation"."registration_grants" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "registration_reference" text NOT NULL,
  "granted_on" date,
  "valid_from" date,
  "valid_until" date,
  "registered_scope" text NOT NULL,
  "revision_reason" text,
  "application_id" uuid,
  "previous_grant_id" uuid,
  "facility_id" uuid NOT NULL,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_d89f175d4f73460177_ck" PRIMARY KEY ("id")
);

ALTER TABLE "organisation"."registration_grants" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "organisation"."registration_grants" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "organisation"."registration_grants" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "organisation"."opening_projects" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "project_purpose" text NOT NULL,
  "planned_opening_on" date,
  "actual_opening_on" date,
  "budget_basis" text,
  "readiness_scope" text NOT NULL,
  "facility_id" uuid NOT NULL,
  "site_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_df06131297e73171d8_ck" PRIMARY KEY ("id")
);

ALTER TABLE "organisation"."opening_projects" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "organisation"."opening_projects" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "organisation"."opening_projects" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "organisation"."readiness_items" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "item_purpose" text NOT NULL,
  "responsible_function" text,
  "due_on" date,
  "recorded_state" text,
  "resolution_note" text,
  "checked_at" timestamptz(6),
  "project_id" uuid NOT NULL,
  "evidence_version_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "recorded_state_version_id" uuid,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_96f571f882f5bf8214_ck" PRIMARY KEY ("id")
);

ALTER TABLE "organisation"."readiness_items" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "organisation"."readiness_items" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "organisation"."readiness_items" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "commercial"."customer_accounts" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "account_name" text NOT NULL,
  "commercial_state" text NOT NULL,
  "opened_on" date,
  "closed_on" date,
  "contracting_party_id" uuid NOT NULL,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "commercial_state_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_a97672b17f08cb45db_ck" PRIMARY KEY ("id")
);

ALTER TABLE "commercial"."customer_accounts" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "commercial"."customer_accounts" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "commercial"."customer_accounts" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "commercial"."agreement_versions" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "agreement_reference" text,
  "effective_from" date,
  "effective_until" date,
  "agreement_purpose" text NOT NULL,
  "signed_on" date,
  "source_system_owner" text,
  "account_id" uuid NOT NULL,
  "evidence_version_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_c3a4174469d0052881_ck" PRIMARY KEY ("id")
);

ALTER TABLE "commercial"."agreement_versions" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "commercial"."agreement_versions" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "commercial"."agreement_versions" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "commercial"."agreement_services" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "service_scope" text NOT NULL,
  "effective_from" date,
  "effective_until" date,
  "handling_responsibility" text,
  "source_of_truth_note" text,
  "agreement_version_id" uuid NOT NULL,
  "facility_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_9e62f8a7848b066f99_ck" PRIMARY KEY ("id")
);

ALTER TABLE "commercial"."agreement_services" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "commercial"."agreement_services" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "commercial"."agreement_services" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "commercial"."partner_agreement_versions" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "agreement_purpose" text NOT NULL,
  "effective_from" date,
  "effective_until" date,
  "accepted_scope" text NOT NULL,
  "commercial_terms_reference" text,
  "party_id" uuid NOT NULL,
  "evidence_version_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_006f6eebcc6337d70e_ck" PRIMARY KEY ("id")
);

ALTER TABLE "commercial"."partner_agreement_versions" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "commercial"."partner_agreement_versions" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "commercial"."partner_agreement_versions" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "organisation"."credential_evidence_links" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "evidence_purpose" text NOT NULL,
  "checked_source" text,
  "captured_on" date,
  "credential_id" uuid NOT NULL,
  "evidence_version_id" uuid NOT NULL,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_5ed4352504eb8e175b_ck" PRIMARY KEY ("id")
);

ALTER TABLE "organisation"."credential_evidence_links" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "organisation"."credential_evidence_links" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "organisation"."credential_evidence_links" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "organisation"."credential_review_items" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "review_reason" text NOT NULL,
  "due_on" date,
  "responsible_function" text,
  "review_result" text,
  "completed_at" timestamptz(6),
  "credential_id" uuid NOT NULL,
  "check_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_81989353ec01e1e767_ck" PRIMARY KEY ("id")
);

ALTER TABLE "organisation"."credential_review_items" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "organisation"."credential_review_items" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "organisation"."credential_review_items" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "iam"."domain_effect_bindings" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "effect_kind" text NOT NULL,
  "expected_revision" bigint NOT NULL,
  "effect_digest" bytea NOT NULL,
  "permitted_action" text NOT NULL,
  "valid_until" timestamptz(6),
  "request_id" uuid NOT NULL,
  "effect_reference_id" uuid NOT NULL,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "effect_kind_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_9313b4197e9b3477f0_ck" PRIMARY KEY ("id")
);

ALTER TABLE "iam"."domain_effect_bindings" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "iam"."domain_effect_bindings" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "iam"."domain_effect_bindings" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "patient"."identity_review_cases" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "review_purpose" text NOT NULL,
  "original_particulars_summary" text,
  "match_basis" text,
  "resolution_note" text,
  "resolved_at" timestamptz(6),
  "patient_record_id" uuid NOT NULL,
  "other_patient_record_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_915bee6f8694bb6af6_ck" PRIMARY KEY ("id")
);

ALTER TABLE "patient"."identity_review_cases" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "patient"."identity_review_cases" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "patient"."identity_review_cases" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "patient"."particular_change_requests" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "change_purpose" text NOT NULL,
  "supplied_value_summary" text,
  "previous_revision" bigint,
  "requested_at" timestamptz(6),
  "decision_note" text,
  "patient_record_id" uuid NOT NULL,
  "evidence_version_id" uuid,
  "authority_request_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_f66d95dfa9f634776c_ck" PRIMARY KEY ("id")
);

ALTER TABLE "patient"."particular_change_requests" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "patient"."particular_change_requests" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "patient"."particular_change_requests" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "patient"."identifier_associations" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "association_purpose" text NOT NULL,
  "issuer_context" text,
  "confidence_context" text,
  "effective_from" date,
  "effective_until" date,
  "patient_record_id" uuid NOT NULL,
  "issuer_identifier_id" uuid NOT NULL,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_b4f6e179b29797b020_ck" PRIMARY KEY ("id")
);

ALTER TABLE "patient"."identifier_associations" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "patient"."identifier_associations" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "patient"."identifier_associations" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "patient"."communication_preferences" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "communication_purpose" text NOT NULL,
  "channel_code" text NOT NULL,
  "preference_basis" text,
  "effective_from" date,
  "effective_until" date,
  "patient_record_id" uuid NOT NULL,
  "contact_use_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "channel_code_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_77bc35b0194480e3a0_ck" PRIMARY KEY ("id")
);

ALTER TABLE "patient"."communication_preferences" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "patient"."communication_preferences" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "patient"."communication_preferences" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "scheduling"."resource_calendars" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "resource_kind" text NOT NULL,
  "time_zone" text NOT NULL,
  "effective_from" date,
  "effective_until" date,
  "scheduling_purpose" text NOT NULL,
  "site_id" uuid,
  "assignment_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "resource_kind_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_8185ecb5665d9ef982_ck" PRIMARY KEY ("id")
);

ALTER TABLE "scheduling"."resource_calendars" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "scheduling"."resource_calendars" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "scheduling"."resource_calendars" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "scheduling"."availability_intervals" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "interval_kind" text NOT NULL,
  "starts_at" timestamptz(6),
  "ends_at" timestamptz(6),
  "local_date" date,
  "source_time_zone" text,
  "exception_reason" text,
  "calendar_id" uuid NOT NULL,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "interval_kind_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_3681e11f073584d269_ck" PRIMARY KEY ("id")
);

ALTER TABLE "scheduling"."availability_intervals" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "scheduling"."availability_intervals" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "scheduling"."availability_intervals" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "scheduling"."reservations" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "reservation_purpose" text NOT NULL,
  "starts_at" timestamptz(6),
  "ends_at" timestamptz(6),
  "quantity" numeric(24,8),
  "unit_code" text,
  "reservation_state" text,
  "calendar_id" uuid NOT NULL,
  "appointment_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "unit_code_version_id" uuid,
  "reservation_state_version_id" uuid,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_61e2c1bd21e890039f_ck" PRIMARY KEY ("id")
);

ALTER TABLE "scheduling"."reservations" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "scheduling"."reservations" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "scheduling"."reservations" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "scheduling"."booking_changes" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "change_kind" text NOT NULL,
  "original_timing_context" text,
  "revised_timing_context" text,
  "reason_code" text,
  "occurred_at" timestamptz(6),
  "appointment_id" uuid NOT NULL,
  "evidence_version_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "change_kind_version_id" uuid NOT NULL,
  "reason_code_version_id" uuid,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_70e6a94ea44b67553f_ck" PRIMARY KEY ("id")
);

ALTER TABLE "scheduling"."booking_changes" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "scheduling"."booking_changes" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "scheduling"."booking_changes" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "scheduling"."queue_definitions" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "queue_purpose" text NOT NULL,
  "token_issuer_context" text,
  "active_from" date,
  "active_until" date,
  "site_id" uuid NOT NULL,
  "service_offer_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_764819250adaf2a1d2_ck" PRIMARY KEY ("id")
);

ALTER TABLE "scheduling"."queue_definitions" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "scheduling"."queue_definitions" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "scheduling"."queue_definitions" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "scheduling"."queue_entries" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "token_reference" text,
  "entered_at" timestamptz(6),
  "requested_priority_context" text,
  "current_routing_state" text,
  "queue_id" uuid NOT NULL,
  "attendance_id" uuid NOT NULL,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "current_routing_state_version_id" uuid,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_4c8493d3617c7fc5ac_ck" PRIMARY KEY ("id")
);

ALTER TABLE "scheduling"."queue_entries" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "scheduling"."queue_entries" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "scheduling"."queue_entries" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "scheduling"."queue_events" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "event_kind" text NOT NULL,
  "occurred_at" timestamptz(6),
  "reason_text" text,
  "source_context" text,
  "entry_id" uuid NOT NULL,
  "next_entry_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "event_kind_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_30a255f0336c1dd53b_ck" PRIMARY KEY ("id")
);

ALTER TABLE "scheduling"."queue_events" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "scheduling"."queue_events" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "scheduling"."queue_events" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "coordination"."work_items" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "work_kind" text NOT NULL,
  "status_code" text NOT NULL,
  "reason_code" text,
  "outcome_code" text,
  "owner_queue_code" text NOT NULL,
  "due_at" timestamptz(6),
  "blocked_reason" text,
  "context_reference_id" uuid NOT NULL,
  "patient_record_id" uuid,
  "closed_at" timestamptz(6),
  "current_assignee_actor_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "work_kind_version_id" uuid NOT NULL,
  "status_code_version_id" uuid NOT NULL,
  "reason_code_version_id" uuid,
  "outcome_code_version_id" uuid,
  "owner_queue_code_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  "owner_queue_id" uuid NOT NULL,
  CONSTRAINT "p_8b163ba215f5433d82_ck" PRIMARY KEY ("id")
);

ALTER TABLE "coordination"."work_items" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "coordination"."work_items" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "coordination"."work_items" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "coordination"."assignment_events" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "event_kind" text NOT NULL,
  "occurred_at" timestamptz(6),
  "assignment_reason" text,
  "accepted_at" timestamptz(6),
  "work_item_id" uuid NOT NULL,
  "assignee_actor_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "event_kind_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_82cf91727f8a906cd9_ck" PRIMARY KEY ("id")
);

ALTER TABLE "coordination"."assignment_events" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "coordination"."assignment_events" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "coordination"."assignment_events" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "coordination"."blocker_links" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "blocker_kind" text NOT NULL,
  "raised_at" timestamptz(6),
  "cleared_at" timestamptz(6),
  "clearance_basis" text,
  "work_item_id" uuid NOT NULL,
  "evidence_version_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "blocker_kind_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_ba0df57a55e20ffe19_ck" PRIMARY KEY ("id")
);

ALTER TABLE "coordination"."blocker_links" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "coordination"."blocker_links" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "coordination"."blocker_links" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "coordination"."conversations" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "conversation_purpose" text NOT NULL,
  "opened_at" timestamptz(6),
  "closed_at" timestamptz(6),
  "context_reference_id" uuid NOT NULL,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_258b72ed0aa0efbdac_ck" PRIMARY KEY ("id")
);

ALTER TABLE "coordination"."conversations" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "coordination"."conversations" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "coordination"."conversations" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "coordination"."messages" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "authored_at" timestamptz(6),
  "body_text" text,
  "message_kind" text NOT NULL,
  "conversation_id" uuid NOT NULL,
  "supersedes_message_id" uuid,
  "author_actor_id" uuid,
  "source_author_label" text,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "message_kind_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_e40aab1e6c5b69744d_ck" PRIMARY KEY ("id")
);

ALTER TABLE "coordination"."messages" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "coordination"."messages" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "coordination"."messages" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "coordination"."message_audiences" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "audience_purpose" text NOT NULL,
  "granted_at" timestamptz(6),
  "revoked_at" timestamptz(6),
  "message_id" uuid NOT NULL,
  "actor_id" uuid NOT NULL,
  "projection_version_id" uuid NOT NULL,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_ab6c31753ff9833805_ck" PRIMARY KEY ("id")
);

ALTER TABLE "coordination"."message_audiences" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "coordination"."message_audiences" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "coordination"."message_audiences" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "coordination"."message_attachments" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "attachment_purpose" text NOT NULL,
  "attached_at" timestamptz(6),
  "message_id" uuid NOT NULL,
  "evidence_version_id" uuid NOT NULL,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_9c40262544a9555f8a_ck" PRIMARY KEY ("id")
);

ALTER TABLE "coordination"."message_attachments" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "coordination"."message_attachments" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "coordination"."message_attachments" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "clinical"."note_versions" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "note_kind" text NOT NULL,
  "body_text" text NOT NULL,
  "authored_at" timestamptz(6),
  "entered_at" timestamptz(6),
  "amendment_reason" text,
  "source_context" text,
  "contact_id" uuid,
  "previous_version_id" uuid,
  "evidence_version_id" uuid,
  "patient_record_id" uuid,
  "subject_basis_code" text NOT NULL,
  "source_subject_ref" text,
  "source_subject_issuer" text,
  "subject_description" text,
  "subject_evidence_version_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "note_kind_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "subject_basis_code_version_id" uuid NOT NULL,
  "author_participation_id" uuid,
  "source_author_label" text,
  "source_timing_text" text,
  CONSTRAINT "p_2d3585994cbb576f3f_ck" PRIMARY KEY ("id")
);

ALTER TABLE "clinical"."note_versions" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "clinical"."note_versions" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "clinical"."note_versions" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "clinical"."attestations" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "attestation_purpose" text NOT NULL,
  "attested_at" timestamptz(6),
  "recorded_signer_name" text,
  "source_signature_context" text,
  "note_version_id" uuid NOT NULL,
  "signer_participation_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "signed_material_digest" bytea NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_efdefe9bffaf1b1142_ck" PRIMARY KEY ("id")
);

ALTER TABLE "clinical"."attestations" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "clinical"."attestations" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "clinical"."attestations" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "clinical"."history_items" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "history_kind" text NOT NULL,
  "statement_text" text NOT NULL,
  "reported_at" timestamptz(6),
  "recorded_at" timestamptz(6),
  "knowledge_state" text NOT NULL,
  "patient_record_id" uuid,
  "subject_basis_code" text NOT NULL,
  "source_subject_ref" text,
  "source_subject_issuer" text,
  "subject_description" text,
  "subject_evidence_version_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "history_kind_version_id" uuid NOT NULL,
  "knowledge_state_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "subject_basis_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_9e2fc5dbd88fa642bc_ck" PRIMARY KEY ("id")
);

ALTER TABLE "clinical"."history_items" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "clinical"."history_items" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "clinical"."history_items" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "clinical"."allergy_statements" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "substance_text" text,
  "reaction_text" text,
  "knowledge_state" text NOT NULL,
  "reported_at" timestamptz(6),
  "reviewed_at" timestamptz(6),
  "patient_record_id" uuid,
  "evidence_version_id" uuid,
  "subject_basis_code" text NOT NULL,
  "source_subject_ref" text,
  "source_subject_issuer" text,
  "subject_description" text,
  "subject_evidence_version_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "knowledge_state_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "subject_basis_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_cdef53fac7060619f5_ck" PRIMARY KEY ("id")
);

ALTER TABLE "clinical"."allergy_statements" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "clinical"."allergy_statements" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "clinical"."allergy_statements" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "clinical"."medicine_use_statements" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "medicine_text" text,
  "use_context" text NOT NULL,
  "reported_start" date,
  "reported_end" date,
  "knowledge_state" text NOT NULL,
  "patient_record_id" uuid,
  "evidence_version_id" uuid,
  "subject_basis_code" text NOT NULL,
  "source_subject_ref" text,
  "source_subject_issuer" text,
  "subject_description" text,
  "subject_evidence_version_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "knowledge_state_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "subject_basis_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_7a2773781cfe592d17_ck" PRIMARY KEY ("id")
);

ALTER TABLE "clinical"."medicine_use_statements" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "clinical"."medicine_use_statements" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "clinical"."medicine_use_statements" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "clinical"."medicine_reconciliations" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "reviewed_at" timestamptz(6),
  "discrepancy_note" text,
  "review_result" text NOT NULL,
  "contact_id" uuid,
  "reviewer_participation_id" uuid,
  "patient_record_id" uuid,
  "subject_basis_code" text NOT NULL,
  "source_subject_ref" text,
  "source_subject_issuer" text,
  "subject_description" text,
  "subject_evidence_version_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "subject_basis_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_77d64fa1795a1d3413_ck" PRIMARY KEY ("id")
);

ALTER TABLE "clinical"."medicine_reconciliations" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "clinical"."medicine_reconciliations" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "clinical"."medicine_reconciliations" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "clinical"."medicine_reconciliation_items" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "reconciliation_disposition" text NOT NULL,
  "clarification_note" text,
  "reconciliation_id" uuid NOT NULL,
  "statement_id" uuid NOT NULL,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  CONSTRAINT "p_55342f3a0f13bad883_ck" PRIMARY KEY ("id")
);

ALTER TABLE "clinical"."medicine_reconciliation_items" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "clinical"."medicine_reconciliation_items" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "clinical"."medicine_reconciliation_items" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "clinical"."longitudinal_problem_links" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "tracking_purpose" text NOT NULL,
  "first_recorded_on" date,
  "last_reviewed_at" timestamptz(6),
  "resolution_context" text,
  "assessment_id" uuid NOT NULL,
  "patient_record_id" uuid,
  "subject_basis_code" text NOT NULL,
  "source_subject_ref" text,
  "source_subject_issuer" text,
  "subject_description" text,
  "subject_evidence_version_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "subject_basis_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_5d96c8e123ec0d0f98_ck" PRIMARY KEY ("id")
);

ALTER TABLE "clinical"."longitudinal_problem_links" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "clinical"."longitudinal_problem_links" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "clinical"."longitudinal_problem_links" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "clinical"."measurement_series" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "series_purpose" text NOT NULL,
  "unit_basis" text,
  "method_context" text,
  "instrument_context" text,
  "chart_version_reference" text,
  "patient_record_id" uuid,
  "subject_basis_code" text NOT NULL,
  "source_subject_ref" text,
  "source_subject_issuer" text,
  "subject_description" text,
  "subject_evidence_version_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "subject_basis_code_version_id" uuid NOT NULL,
  CONSTRAINT "p_5ee4ea7d68abefe644_ck" PRIMARY KEY ("id")
);

ALTER TABLE "clinical"."measurement_series" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "clinical"."measurement_series" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "clinical"."measurement_series" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "clinical"."measurement_series_items" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "sequence_label" text,
  "measured_at" timestamptz(6),
  "source_timing_context" text,
  "series_id" uuid NOT NULL,
  "finding_id" uuid NOT NULL,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_dc6636a83710e72a4d_ck" PRIMARY KEY ("id")
);

ALTER TABLE "clinical"."measurement_series_items" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "clinical"."measurement_series_items" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "clinical"."measurement_series_items" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "clinical"."order_versions" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "order_kind" text NOT NULL,
  "issued_at" timestamptz(6),
  "requested_timing" text,
  "source_order_reference" text,
  "amendment_reason" text,
  "contact_id" uuid,
  "previous_version_id" uuid,
  "patient_record_id" uuid,
  "subject_basis_code" text NOT NULL,
  "source_subject_ref" text,
  "source_subject_issuer" text,
  "subject_description" text,
  "subject_evidence_version_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "order_kind_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "subject_basis_code_version_id" uuid NOT NULL,
  "author_participation_id" uuid,
  "source_author_label" text,
  "source_timing_text" text,
  CONSTRAINT "p_2d694a8f8fb4535bf1_ck" PRIMARY KEY ("id")
);

ALTER TABLE "clinical"."order_versions" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "clinical"."order_versions" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "clinical"."order_versions" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "clinical"."order_items" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "requested_item_text" text NOT NULL,
  "requested_quantity" numeric(24,8),
  "quantity_unit" text,
  "intended_receiver_context" text,
  "item_instruction" text,
  "order_version_id" uuid NOT NULL,
  "plan_item_version_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  CONSTRAINT "p_efa82ae67d3dfd0a87_ck" PRIMARY KEY ("id")
);

ALTER TABLE "clinical"."order_items" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "clinical"."order_items" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "clinical"."order_items" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "clinical"."order_item_events" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "event_kind" text NOT NULL,
  "occurred_at" timestamptz(6),
  "affected_quantity" numeric(24,8),
  "reason_text" text,
  "order_item_id" uuid NOT NULL,
  "performed_work_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "event_kind_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_4d38b8ca18e721e78f_ck" PRIMARY KEY ("id")
);

ALTER TABLE "clinical"."order_item_events" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "clinical"."order_item_events" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "clinical"."order_item_events" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "clinical"."prescription_versions" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "prescribed_at" timestamptz(6),
  "source_prescription_reference" text,
  "instruction_context" text NOT NULL,
  "revision_reason" text,
  "contact_id" uuid,
  "previous_version_id" uuid,
  "patient_record_id" uuid,
  "subject_basis_code" text NOT NULL,
  "source_subject_ref" text,
  "source_subject_issuer" text,
  "subject_description" text,
  "subject_evidence_version_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "subject_basis_code_version_id" uuid NOT NULL,
  "author_participation_id" uuid,
  "source_author_label" text,
  "source_timing_text" text,
  CONSTRAINT "p_7ea3000c8b052d8972_ck" PRIMARY KEY ("id")
);

ALTER TABLE "clinical"."prescription_versions" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "clinical"."prescription_versions" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "clinical"."prescription_versions" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "clinical"."prescription_items" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "medicine_text" text NOT NULL,
  "strength_text" text,
  "form_text" text,
  "intended_dose_text" text,
  "route_text" text,
  "frequency_text" text,
  "duration_text" text,
  "intended_quantity" numeric(24,8),
  "quantity_unit" text,
  "prescription_version_id" uuid NOT NULL,
  "product_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  CONSTRAINT "p_ad289e50c751437c2b_ck" PRIMARY KEY ("id")
);

ALTER TABLE "clinical"."prescription_items" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "clinical"."prescription_items" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "clinical"."prescription_items" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "clinical"."care_courses" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "course_kind" text NOT NULL,
  "goal_context" text,
  "planned_window" text,
  "source_protocol_reference" text,
  "patient_record_id" uuid,
  "plan_version_id" uuid,
  "subject_basis_code" text NOT NULL,
  "source_subject_ref" text,
  "source_subject_issuer" text,
  "subject_description" text,
  "subject_evidence_version_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "course_kind_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "subject_basis_code_version_id" uuid NOT NULL,
  CONSTRAINT "p_716b79395fb70f8e60_ck" PRIMARY KEY ("id")
);

ALTER TABLE "clinical"."care_courses" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "clinical"."care_courses" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "clinical"."care_courses" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "clinical"."course_session_links" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "session_number" bigint,
  "planned_duration" numeric(24,8),
  "actual_duration" numeric(24,8),
  "duration_unit" text,
  "completion_context" text,
  "course_id" uuid NOT NULL,
  "work_id" uuid,
  "plan_item_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  CONSTRAINT "p_f58ebd6818db76d001_ck" PRIMARY KEY ("id")
);

ALTER TABLE "clinical"."course_session_links" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "clinical"."course_session_links" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "clinical"."course_session_links" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "clinical"."anatomical_charts" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "chart_kind" text NOT NULL,
  "source_convention" text,
  "charted_at" timestamptz(6),
  "revision_reason" text,
  "patient_record_id" uuid,
  "previous_chart_id" uuid,
  "subject_basis_code" text NOT NULL,
  "source_subject_ref" text,
  "source_subject_issuer" text,
  "subject_description" text,
  "subject_evidence_version_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "chart_kind_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "subject_basis_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_6779cc8e60feb1dd4d_ck" PRIMARY KEY ("id")
);

ALTER TABLE "clinical"."anatomical_charts" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "clinical"."anatomical_charts" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "clinical"."anatomical_charts" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "clinical"."chart_target_links" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "source_target_label" text,
  "finding_context" text,
  "chart_id" uuid NOT NULL,
  "target_id" uuid NOT NULL,
  "finding_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  CONSTRAINT "p_8509021043479a9181_ck" PRIMARY KEY ("id")
);

ALTER TABLE "clinical"."chart_target_links" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "clinical"."chart_target_links" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "clinical"."chart_target_links" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "clinical"."patient_context_links" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "relationship_purpose" text NOT NULL,
  "asserted_at" timestamptz(6),
  "accepted_basis" text,
  "effective_from" date,
  "effective_until" date,
  "patient_record_id" uuid,
  "related_patient_record_id" uuid,
  "evidence_version_id" uuid,
  "subject_basis_code" text NOT NULL,
  "source_subject_ref" text,
  "source_subject_issuer" text,
  "subject_description" text,
  "subject_evidence_version_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "subject_basis_code_version_id" uuid NOT NULL,
  "source_related_subject_context" text,
  "source_timing_text" text,
  CONSTRAINT "p_025759e5df4fe69400_ck" PRIMARY KEY ("id")
);

ALTER TABLE "clinical"."patient_context_links" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "clinical"."patient_context_links" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "clinical"."patient_context_links" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "clinical"."protocol_version_references" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "protocol_purpose" text NOT NULL,
  "publisher" text NOT NULL,
  "version_label" text NOT NULL,
  "effective_from" date,
  "effective_until" date,
  "source_locator" text,
  "evidence_version_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_f39a965b0b0428c7ea_ck" PRIMARY KEY ("id")
);

ALTER TABLE "clinical"."protocol_version_references" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "clinical"."protocol_version_references" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "clinical"."protocol_version_references" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "hospital"."admission_requests" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "requested_at" timestamptz(6),
  "route_context" text,
  "recommended_service" text,
  "requested_start" text,
  "source_reference" text,
  "patient_record_id" uuid NOT NULL,
  "contact_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_31a5322282503f8cd5_ck" PRIMARY KEY ("id")
);

ALTER TABLE "hospital"."admission_requests" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "hospital"."admission_requests" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "hospital"."admission_requests" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "hospital"."admission_decisions" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "decision_code" text NOT NULL,
  "decided_at" timestamptz(6),
  "scope_note" text,
  "reason_text" text,
  "request_id" uuid NOT NULL,
  "stay_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "decision_code_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_4575dc553bfb9b3764_ck" PRIMARY KEY ("id")
);

ALTER TABLE "hospital"."admission_decisions" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "hospital"."admission_decisions" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "hospital"."admission_decisions" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "hospital"."bed_positions" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "bed_label" text NOT NULL,
  "bed_kind" text NOT NULL,
  "operational_from" text,
  "operational_until" text,
  "declared_capability_context" text,
  "location_id" uuid NOT NULL,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "bed_kind_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  CONSTRAINT "p_76082c5dba1b038532_ck" PRIMARY KEY ("id")
);

ALTER TABLE "hospital"."bed_positions" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "hospital"."bed_positions" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "hospital"."bed_positions" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "hospital"."bed_allocations" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "allocated_from" timestamptz(6),
  "allocated_until" timestamptz(6),
  "allocation_purpose" text NOT NULL,
  "stay_id" uuid NOT NULL,
  "bed_position_id" uuid NOT NULL,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_53fafdf5201bc7ab74_ck" PRIMARY KEY ("id")
);

ALTER TABLE "hospital"."bed_allocations" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "hospital"."bed_allocations" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "hospital"."bed_allocations" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "hospital"."occupancy_events" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "event_kind" text NOT NULL,
  "occurred_at" timestamptz(6),
  "source_time_context" text,
  "movement_reason" text,
  "stay_id" uuid NOT NULL,
  "bed_position_id" uuid,
  "prior_event_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "event_kind_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_379bb516efbcce2521_ck" PRIMARY KEY ("id")
);

ALTER TABLE "hospital"."occupancy_events" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "hospital"."occupancy_events" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "hospital"."occupancy_events" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "hospital"."care_team_assignments" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "assignment_purpose" text NOT NULL,
  "accepted_at" timestamptz(6),
  "effective_from" date,
  "effective_until" date,
  "stay_id" uuid NOT NULL,
  "work_assignment_id" uuid NOT NULL,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_73cf60af36a8abe917_ck" PRIMARY KEY ("id")
);

ALTER TABLE "hospital"."care_team_assignments" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "hospital"."care_team_assignments" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "hospital"."care_team_assignments" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "hospital"."capacity_observations" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "capacity_kind" text NOT NULL,
  "observed_at" timestamptz(6),
  "quantity" numeric(24,8) NOT NULL,
  "unit_basis" text NOT NULL,
  "unavailable_reason" text,
  "site_id" uuid NOT NULL,
  "location_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "capacity_kind_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_636f66dbd196aa7c03_ck" PRIMARY KEY ("id")
);

ALTER TABLE "hospital"."capacity_observations" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "hospital"."capacity_observations" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "hospital"."capacity_observations" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "hospital"."nursing_assignments" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "shift_label" text,
  "assigned_from" timestamptz(6),
  "assigned_until" timestamptz(6),
  "accepted_at" timestamptz(6),
  "cover_context" text,
  "stay_id" uuid NOT NULL,
  "assignment_id" uuid NOT NULL,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_17d274f9e0471281f7_ck" PRIMARY KEY ("id")
);

ALTER TABLE "hospital"."nursing_assignments" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "hospital"."nursing_assignments" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "hospital"."nursing_assignments" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "hospital"."shift_endorsements" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "handed_over_at" timestamptz(6),
  "received_at" timestamptz(6),
  "pending_work_summary" text,
  "unresolved_context" text,
  "from_assignment_id" uuid NOT NULL,
  "to_assignment_id" uuid NOT NULL,
  "evidence_version_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_d7eb4a9775d650e9b8_ck" PRIMARY KEY ("id")
);

ALTER TABLE "hospital"."shift_endorsements" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "hospital"."shift_endorsements" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "hospital"."shift_endorsements" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "hospital"."administration_schedules" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "intended_at" timestamptz(6),
  "source_timing_context" text,
  "intended_quantity" numeric(24,8),
  "quantity_unit" text,
  "revision_context" text,
  "prescription_item_id" uuid NOT NULL,
  "stay_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_89d523e454825547f3_ck" PRIMARY KEY ("id")
);

ALTER TABLE "hospital"."administration_schedules" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "hospital"."administration_schedules" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "hospital"."administration_schedules" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "hospital"."medicine_administrations" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "occurrence_kind" text NOT NULL,
  "occurred_at" timestamptz(6),
  "entered_at" timestamptz(6),
  "actual_quantity" numeric(24,8),
  "unit_text" text,
  "exception_reason" text,
  "source_context" text,
  "schedule_id" uuid,
  "prescription_item_id" uuid NOT NULL,
  "performer_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "occurrence_kind_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "dispensed_item_id" uuid,
  "source_timing_text" text,
  CONSTRAINT "p_2ec45c6e4c5c8a251f_ck" PRIMARY KEY ("id")
);

ALTER TABLE "hospital"."medicine_administrations" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "hospital"."medicine_administrations" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "hospital"."medicine_administrations" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "hospital"."administration_clarifications" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "raised_at" timestamptz(6),
  "question_text" text NOT NULL,
  "resolved_at" timestamptz(6),
  "response_text" text,
  "prescription_item_id" uuid NOT NULL,
  "work_item_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_8587c0fa639376003f_ck" PRIMARY KEY ("id")
);

ALTER TABLE "hospital"."administration_clarifications" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "hospital"."administration_clarifications" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "hospital"."administration_clarifications" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "hospital"."emergency_presentations" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "arrived_at" timestamptz(6),
  "route_context" text,
  "presenting_information" text,
  "source_priority_text" text,
  "patient_record_id" uuid,
  "contact_id" uuid,
  "subject_basis_code" text NOT NULL,
  "source_subject_ref" text,
  "source_subject_issuer" text,
  "subject_description" text,
  "subject_evidence_version_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "subject_basis_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_e24b0df73f3f6a53c4_ck" PRIMARY KEY ("id")
);

ALTER TABLE "hospital"."emergency_presentations" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "hospital"."emergency_presentations" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "hospital"."emergency_presentations" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "hospital"."triage_assessments" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "assessed_at" timestamptz(6),
  "recorded_category" text NOT NULL,
  "method_reference" text NOT NULL,
  "reassessment_reason" text,
  "presentation_id" uuid NOT NULL,
  "evidence_version_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_fe2c3cca05a812b204_ck" PRIMARY KEY ("id")
);

ALTER TABLE "hospital"."triage_assessments" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "hospital"."triage_assessments" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "hospital"."triage_assessments" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "hospital"."escalation_requests" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "requested_at" timestamptz(6),
  "requested_destination" text NOT NULL,
  "response_at" timestamptz(6),
  "response_context" text,
  "contact_id" uuid,
  "stay_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_4f1b8dfac22e40230a_ck" PRIMARY KEY ("id")
);

ALTER TABLE "hospital"."escalation_requests" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "hospital"."escalation_requests" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "hospital"."escalation_requests" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "hospital"."day_care_occurrences" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "planned_start" timestamptz(6),
  "actual_start" text,
  "actual_end" text,
  "completion_context" text,
  "patient_record_id" uuid,
  "contact_id" uuid,
  "subject_basis_code" text NOT NULL,
  "source_subject_ref" text,
  "source_subject_issuer" text,
  "subject_description" text,
  "subject_evidence_version_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "subject_basis_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_a43dbee75e825ae51a_ck" PRIMARY KEY ("id")
);

ALTER TABLE "hospital"."day_care_occurrences" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "hospital"."day_care_occurrences" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "hospital"."day_care_occurrences" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "hospital"."procedure_bookings" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "requested_at" timestamptz(6),
  "intended_start" text,
  "accepted_start" text,
  "procedure_context" text NOT NULL,
  "cancellation_reason" text,
  "order_item_id" uuid,
  "location_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_12081ca4c9928b888f_ck" PRIMARY KEY ("id")
);

ALTER TABLE "hospital"."procedure_bookings" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "hospital"."procedure_bookings" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "hospital"."procedure_bookings" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "hospital"."procedure_events" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "event_kind" text NOT NULL,
  "started_at" timestamptz(6),
  "ended_at" timestamptz(6),
  "actual_scope" text NOT NULL,
  "source_event_reference" text,
  "booking_id" uuid,
  "performed_work_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "event_kind_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_2253d7c3da30159bde_ck" PRIMARY KEY ("id")
);

ALTER TABLE "hospital"."procedure_events" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "hospital"."procedure_events" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "hospital"."procedure_events" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "hospital"."anaesthesia_records" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "record_kind" text NOT NULL,
  "occurred_at" timestamptz(6),
  "source_method_context" text,
  "procedure_event_id" uuid NOT NULL,
  "evidence_version_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_kind_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_1a7e7e8ce8fda884d8_ck" PRIMARY KEY ("id")
);

ALTER TABLE "hospital"."anaesthesia_records" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "hospital"."anaesthesia_records" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "hospital"."anaesthesia_records" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "supply"."sterile_sets" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "set_label" text NOT NULL,
  "version_label" text NOT NULL,
  "assembled_at" timestamptz(6),
  "composition_basis" text,
  "device_unit_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_d5846daf3c9066520c_ck" PRIMARY KEY ("id")
);

ALTER TABLE "supply"."sterile_sets" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "supply"."sterile_sets" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "supply"."sterile_sets" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "supply"."sterilisation_cycles" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "cycle_reference" text NOT NULL,
  "started_at" timestamptz(6),
  "ended_at" timestamptz(6),
  "release_state" text NOT NULL,
  "release_recorded_at" timestamptz(6),
  "evidence_version_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "release_state_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_6dd0a33eab584616a4_ck" PRIMARY KEY ("id")
);

ALTER TABLE "supply"."sterilisation_cycles" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "supply"."sterilisation_cycles" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "supply"."sterilisation_cycles" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "supply"."sterile_set_cycles" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "received_at" timestamptz(6),
  "released_at" timestamptz(6),
  "exception_context" text,
  "set_id" uuid NOT NULL,
  "cycle_id" uuid NOT NULL,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_ec1803c351918a5ad7_ck" PRIMARY KEY ("id")
);

ALTER TABLE "supply"."sterile_set_cycles" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "supply"."sterile_set_cycles" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "supply"."sterile_set_cycles" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "supply"."sterile_set_uses" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "issued_at" timestamptz(6),
  "used_at" timestamptz(6),
  "returned_at" timestamptz(6),
  "return_condition" text,
  "set_id" uuid NOT NULL,
  "procedure_event_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_c7d4b4f7723c016d06_ck" PRIMARY KEY ("id")
);

ALTER TABLE "supply"."sterile_set_uses" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "supply"."sterile_set_uses" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "supply"."sterile_set_uses" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "hospital"."discharge_decisions" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "decision_kind" text NOT NULL,
  "decided_at" timestamptz(6),
  "intended_exit" text,
  "source_disposition_text" text,
  "stay_id" uuid NOT NULL,
  "care_decision_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "decision_kind_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_2d7a2d13b7bc619721_ck" PRIMARY KEY ("id")
);

ALTER TABLE "hospital"."discharge_decisions" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "hospital"."discharge_decisions" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "hospital"."discharge_decisions" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "hospital"."discharge_summary_versions" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "authored_at" timestamptz(6),
  "signed_at" timestamptz(6),
  "summary_kind" text NOT NULL,
  "revision_reason" text,
  "stay_id" uuid NOT NULL,
  "evidence_version_id" uuid NOT NULL,
  "previous_summary_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "summary_kind_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_124349312269385f5f_ck" PRIMARY KEY ("id")
);

ALTER TABLE "hospital"."discharge_summary_versions" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "hospital"."discharge_summary_versions" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "hospital"."discharge_summary_versions" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "hospital"."discharge_handovers" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "delivered_at" timestamptz(6),
  "recipient_context" text NOT NULL,
  "acknowledged_at" timestamptz(6),
  "delivery_purpose" text NOT NULL,
  "summary_version_id" uuid NOT NULL,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_bd4252736d9e279c26_ck" PRIMARY KEY ("id")
);

ALTER TABLE "hospital"."discharge_handovers" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "hospital"."discharge_handovers" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "hospital"."discharge_handovers" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "hospital"."departures" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "departed_at" timestamptz(6),
  "source_time_context" text,
  "departure_kind" text NOT NULL,
  "unresolved_work_note" text,
  "stay_id" uuid NOT NULL,
  "decision_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "departure_kind_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_7742bfeb3e02a4f73d_ck" PRIMARY KEY ("id")
);

ALTER TABLE "hospital"."departures" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "hospital"."departures" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "hospital"."departures" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "hospital"."bed_readiness_events" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "event_kind" text NOT NULL,
  "occurred_at" timestamptz(6),
  "check_result" text,
  "limiting_resource_context" text,
  "bed_position_id" uuid NOT NULL,
  "support_request_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "event_kind_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_945a722cf08155536f_ck" PRIMARY KEY ("id")
);

ALTER TABLE "hospital"."bed_readiness_events" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "hospital"."bed_readiness_events" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "hospital"."bed_readiness_events" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "clinical"."pregnancy_contexts" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "source_pregnancy_reference" text,
  "recorded_start" text,
  "estimated_dates_context" text,
  "closure_context" text,
  "patient_record_id" uuid,
  "subject_basis_code" text NOT NULL,
  "source_subject_ref" text,
  "source_subject_issuer" text,
  "subject_description" text,
  "subject_evidence_version_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "subject_basis_code_version_id" uuid NOT NULL,
  CONSTRAINT "p_4fc513a69e0ad13a9b_ck" PRIMARY KEY ("id")
);

ALTER TABLE "clinical"."pregnancy_contexts" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "clinical"."pregnancy_contexts" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "clinical"."pregnancy_contexts" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "hospital"."delivery_events" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "occurred_at" timestamptz(6),
  "source_timing_context" text,
  "recorded_outcome_context" text,
  "pregnancy_id" uuid NOT NULL,
  "evidence_version_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_df1dff0f6701b66d68_ck" PRIMARY KEY ("id")
);

ALTER TABLE "hospital"."delivery_events" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "hospital"."delivery_events" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "hospital"."delivery_events" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "hospital"."newborn_links" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "source_birth_order" text,
  "relationship_basis" text,
  "linked_at" timestamptz(6),
  "delivery_event_id" uuid NOT NULL,
  "newborn_patient_id" uuid NOT NULL,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_b059bf6d530e0ed4ec_ck" PRIMARY KEY ("id")
);

ALTER TABLE "hospital"."newborn_links" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "hospital"."newborn_links" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "hospital"."newborn_links" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "hospital"."death_records" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "recorded_death_at" timestamptz(6),
  "time_uncertainty" text,
  "source_reference" text,
  "record_purpose" text NOT NULL,
  "patient_record_id" uuid,
  "evidence_version_id" uuid,
  "subject_basis_code" text NOT NULL,
  "source_subject_ref" text,
  "source_subject_issuer" text,
  "subject_description" text,
  "subject_evidence_version_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "subject_basis_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_bf7959327eec2cde14_ck" PRIMARY KEY ("id")
);

ALTER TABLE "hospital"."death_records" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "hospital"."death_records" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "hospital"."death_records" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "hospital"."certificate_issues" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "certificate_kind" text NOT NULL,
  "issued_at" timestamptz(6),
  "issuer_reference" text,
  "recipient_context" text,
  "death_record_id" uuid,
  "evidence_version_id" uuid NOT NULL,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "certificate_kind_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_f40f2855e350965666_ck" PRIMARY KEY ("id")
);

ALTER TABLE "hospital"."certificate_issues" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "hospital"."certificate_issues" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "hospital"."certificate_issues" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "hospital"."body_custody_events" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "event_kind" text NOT NULL,
  "occurred_at" timestamptz(6),
  "from_custodian" text,
  "to_custodian" text,
  "authority_basis" text,
  "death_record_id" uuid NOT NULL,
  "evidence_version_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "event_kind_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_a99d259b5f0fb3520b_ck" PRIMARY KEY ("id")
);

ALTER TABLE "hospital"."body_custody_events" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "hospital"."body_custody_events" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "hospital"."body_custody_events" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "diagnostics"."lab_accessions" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "accession_reference" text,
  "received_at" timestamptz(6),
  "issuer_context" text,
  "request_source" text,
  "patient_record_id" uuid,
  "order_version_id" uuid,
  "subject_basis_code" text NOT NULL,
  "source_subject_ref" text,
  "source_subject_issuer" text,
  "subject_description" text,
  "subject_evidence_version_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "subject_basis_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_d982395e59dc525771_ck" PRIMARY KEY ("id")
);

ALTER TABLE "diagnostics"."lab_accessions" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "diagnostics"."lab_accessions" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "diagnostics"."lab_accessions" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "diagnostics"."specimen_containers" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "container_reference" text,
  "container_kind" text NOT NULL,
  "label_context" text,
  "received_condition" text,
  "specimen_id" uuid NOT NULL,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "container_kind_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  CONSTRAINT "p_e3268fb498eb3c6130_ck" PRIMARY KEY ("id")
);

ALTER TABLE "diagnostics"."specimen_containers" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "diagnostics"."specimen_containers" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "diagnostics"."specimen_containers" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "diagnostics"."lab_test_items" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "test_source_code" text,
  "test_description" text NOT NULL,
  "accepted_at" timestamptz(6),
  "intended_reporting_context" text,
  "outsourced_context" text,
  "accession_id" uuid NOT NULL,
  "order_item_id" uuid,
  "specimen_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "test_source_code_version_id" uuid,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_971ab4b077822d5408_ck" PRIMARY KEY ("id")
);

ALTER TABLE "diagnostics"."lab_test_items" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "diagnostics"."lab_test_items" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "diagnostics"."lab_test_items" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "diagnostics"."material_acceptance_events" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "decision_kind" text NOT NULL,
  "decided_at" timestamptz(6),
  "reason_text" text,
  "affected_material_context" text,
  "test_item_id" uuid NOT NULL,
  "specimen_id" uuid,
  "evidence_version_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "decision_kind_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_fee4d03d979912a8e3_ck" PRIMARY KEY ("id")
);

ALTER TABLE "diagnostics"."material_acceptance_events" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "diagnostics"."material_acceptance_events" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "diagnostics"."material_acceptance_events" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "diagnostics"."material_loans" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "issued_at" timestamptz(6),
  "recipient_context" text NOT NULL,
  "due_back_on" date,
  "returned_at" timestamptz(6),
  "condition_context" text,
  "specimen_id" uuid NOT NULL,
  "evidence_version_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_33b4e682ed9eaeb9c0_ck" PRIMARY KEY ("id")
);

ALTER TABLE "diagnostics"."material_loans" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "diagnostics"."material_loans" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "diagnostics"."material_loans" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "diagnostics"."analysis_runs" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "run_reference" text NOT NULL,
  "started_at" timestamptz(6),
  "ended_at" timestamptz(6),
  "method_version_context" text NOT NULL,
  "processing_result" text,
  "device_unit_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_68b2a478d24294f474_ck" PRIMARY KEY ("id")
);

ALTER TABLE "diagnostics"."analysis_runs" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "diagnostics"."analysis_runs" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "diagnostics"."analysis_runs" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "diagnostics"."run_test_items" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "processed_at" timestamptz(6),
  "exception_context" text,
  "repeat_reason" text,
  "run_id" uuid NOT NULL,
  "test_item_id" uuid NOT NULL,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_bf43a51ff4b0702c3d_ck" PRIMARY KEY ("id")
);

ALTER TABLE "diagnostics"."run_test_items" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "diagnostics"."run_test_items" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "diagnostics"."run_test_items" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "diagnostics"."quality_control_observations" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "observed_at" timestamptz(6),
  "control_source_text" text NOT NULL,
  "value_text" text,
  "unit_text" text,
  "recorded_disposition" text NOT NULL,
  "run_id" uuid NOT NULL,
  "evidence_version_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_f503b068ccada04a0d_ck" PRIMARY KEY ("id")
);

ALTER TABLE "diagnostics"."quality_control_observations" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "diagnostics"."quality_control_observations" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "diagnostics"."quality_control_observations" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "diagnostics"."lab_result_items" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "result_text" text,
  "numeric_value" numeric(30,10),
  "unit_text" text,
  "source_range_text" text,
  "observed_at" timestamptz(6),
  "result_revision_reason" text,
  "test_item_id" uuid NOT NULL,
  "run_id" uuid,
  "previous_result_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_d05509d6d2e21be627_ck" PRIMARY KEY ("id")
);

ALTER TABLE "diagnostics"."lab_result_items" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "diagnostics"."lab_result_items" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "diagnostics"."lab_result_items" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "diagnostics"."report_versions" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "report_kind" text NOT NULL,
  "report_reference" text,
  "authored_at" timestamptz(6),
  "verified_at" timestamptz(6),
  "released_at" timestamptz(6),
  "amendment_reason" text,
  "evidence_version_id" uuid NOT NULL,
  "previous_report_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "report_kind_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "author_actor_id" uuid,
  "verifier_actor_id" uuid,
  "source_timing_text" text,
  CONSTRAINT "p_488412edfc43a641c3_ck" PRIMARY KEY ("id")
);

ALTER TABLE "diagnostics"."report_versions" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "diagnostics"."report_versions" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "diagnostics"."report_versions" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "diagnostics"."report_result_links" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "inclusion_purpose" text NOT NULL,
  "source_section_label" text,
  "report_version_id" uuid NOT NULL,
  "result_item_id" uuid NOT NULL,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  CONSTRAINT "p_d991975224cc6b6b6a_ck" PRIMARY KEY ("id")
);

ALTER TABLE "diagnostics"."report_result_links" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "diagnostics"."report_result_links" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "diagnostics"."report_result_links" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "diagnostics"."result_notifications" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "notification_purpose" text NOT NULL,
  "attempted_at" timestamptz(6),
  "delivered_at" timestamptz(6),
  "acknowledged_at" timestamptz(6),
  "recipient_context" text,
  "report_version_id" uuid NOT NULL,
  "review_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_06fa8ee7082eb84107_ck" PRIMARY KEY ("id")
);

ALTER TABLE "diagnostics"."result_notifications" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "diagnostics"."result_notifications" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "diagnostics"."result_notifications" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "diagnostics"."imaging_studies" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "source_study_uid" text,
  "accession_reference" text,
  "modality_text" text,
  "acquired_at" timestamptz(6),
  "acquisition_site_context" text,
  "order_item_id" uuid,
  "patient_record_id" uuid,
  "subject_basis_code" text NOT NULL,
  "source_subject_ref" text,
  "source_subject_issuer" text,
  "subject_description" text,
  "subject_evidence_version_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "subject_basis_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_0f13247351132a4ed8_ck" PRIMARY KEY ("id")
);

ALTER TABLE "diagnostics"."imaging_studies" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "diagnostics"."imaging_studies" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "diagnostics"."imaging_studies" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "diagnostics"."study_objects" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "object_kind" text NOT NULL,
  "source_series_uid" text,
  "source_object_uid" text,
  "media_type" text,
  "archive_locator" text,
  "source_integrity_hash" bytea,
  "study_id" uuid NOT NULL,
  "evidence_version_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "object_kind_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  CONSTRAINT "p_89b45cafb6bca0de4d_ck" PRIMARY KEY ("id")
);

ALTER TABLE "diagnostics"."study_objects" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "diagnostics"."study_objects" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "diagnostics"."study_objects" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "diagnostics"."study_report_links" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "reporting_scope" text,
  "reading_context" text,
  "study_id" uuid NOT NULL,
  "report_version_id" uuid NOT NULL,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  CONSTRAINT "p_527c44ddcda3b83280_ck" PRIMARY KEY ("id")
);

ALTER TABLE "diagnostics"."study_report_links" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "diagnostics"."study_report_links" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "diagnostics"."study_report_links" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "diagnostics"."functional_recordings" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "recording_kind" text NOT NULL,
  "started_at" timestamptz(6),
  "ended_at" timestamptz(6),
  "sample_unit" text,
  "source_method" text,
  "channel_context" text,
  "study_id" uuid NOT NULL,
  "evidence_version_id" uuid NOT NULL,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "recording_kind_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_a2e3a8c74f375e48a3_ck" PRIMARY KEY ("id")
);

ALTER TABLE "diagnostics"."functional_recordings" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "diagnostics"."functional_recordings" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "diagnostics"."functional_recordings" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "blood"."donor_records" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "donor_reference" text,
  "issuer_context" text,
  "registered_on" date,
  "source_particulars_context" text,
  "person_id" uuid NOT NULL,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_a550b8822b23490616_ck" PRIMARY KEY ("id")
);

ALTER TABLE "blood"."donor_records" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "blood"."donor_records" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "blood"."donor_records" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "blood"."donation_events" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "donation_reference" text NOT NULL,
  "occurred_at" timestamptz(6),
  "recorded_eligibility_context" text,
  "donor_id" uuid NOT NULL,
  "evidence_version_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_7e87db714642a25c46_ck" PRIMARY KEY ("id")
);

ALTER TABLE "blood"."donation_events" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "blood"."donation_events" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "blood"."donation_events" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "blood"."components" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "component_reference" text NOT NULL,
  "component_kind" text NOT NULL,
  "collected_at" timestamptz(6),
  "source_expiry" text,
  "storage_context" text,
  "donation_id" uuid,
  "parent_component_id" uuid,
  "specimen_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "component_kind_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_158a6c74ef258ca607_ck" PRIMARY KEY ("id")
);

ALTER TABLE "blood"."components" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "blood"."components" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "blood"."components" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "blood"."screening_results" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "screening_kind" text NOT NULL,
  "tested_at" timestamptz(6),
  "recorded_result" text,
  "method_context" text,
  "component_id" uuid NOT NULL,
  "evidence_version_id" uuid NOT NULL,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "screening_kind_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_9fb7e7a20bd94e1a8a_ck" PRIMARY KEY ("id")
);

ALTER TABLE "blood"."screening_results" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "blood"."screening_results" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "blood"."screening_results" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "blood"."compatibility_requests" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "requested_quantity" numeric(24,8),
  "unit_basis" text,
  "requested_at" timestamptz(6),
  "source_requirements" text,
  "patient_record_id" uuid,
  "order_item_id" uuid,
  "subject_basis_code" text NOT NULL,
  "source_subject_ref" text,
  "source_subject_issuer" text,
  "subject_description" text,
  "subject_evidence_version_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "subject_basis_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_2cf4bfb2548bd00215_ck" PRIMARY KEY ("id")
);

ALTER TABLE "blood"."compatibility_requests" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "blood"."compatibility_requests" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "blood"."compatibility_requests" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "blood"."compatibility_results" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "tested_at" timestamptz(6),
  "recorded_result" text,
  "method_context" text,
  "request_id" uuid NOT NULL,
  "component_id" uuid NOT NULL,
  "evidence_version_id" uuid NOT NULL,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_cab2701e0611450c04_ck" PRIMARY KEY ("id")
);

ALTER TABLE "blood"."compatibility_results" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "blood"."compatibility_results" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "blood"."compatibility_results" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "blood"."component_events" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "event_kind" text NOT NULL,
  "occurred_at" timestamptz(6),
  "condition_context" text,
  "recipient_context" text,
  "component_id" uuid NOT NULL,
  "request_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "event_kind_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_4f251a498ea19d2d6f_ck" PRIMARY KEY ("id")
);

ALTER TABLE "blood"."component_events" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "blood"."component_events" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "blood"."component_events" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "blood"."transfusion_events" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "event_kind" text NOT NULL,
  "occurred_at" timestamptz(6),
  "actual_quantity" numeric(24,8),
  "unit_text" text,
  "recorded_reaction_context" text,
  "component_id" uuid NOT NULL,
  "patient_record_id" uuid,
  "work_id" uuid,
  "subject_basis_code" text NOT NULL,
  "source_subject_ref" text,
  "source_subject_issuer" text,
  "subject_description" text,
  "subject_evidence_version_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "event_kind_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "subject_basis_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_21242d49b27dca175f_ck" PRIMARY KEY ("id")
);

ALTER TABLE "blood"."transfusion_events" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "blood"."transfusion_events" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "blood"."transfusion_events" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "catalogue"."medicine_definitions" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "source_code" text,
  "source_release" text,
  "generic_name" text,
  "formulation_text" text,
  "strength_text" text,
  "route_context" text,
  "product_id" uuid NOT NULL,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  CONSTRAINT "p_0ad75e640d7cc9b34e_ck" PRIMARY KEY ("id")
);

ALTER TABLE "catalogue"."medicine_definitions" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "catalogue"."medicine_definitions" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "catalogue"."medicine_definitions" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "catalogue"."product_presentations" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "brand_text" text,
  "manufacturer_text" text,
  "pack_quantity" numeric(24,8),
  "pack_unit" text,
  "effective_from" date,
  "effective_until" date,
  "product_id" uuid NOT NULL,
  "medicine_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_e0d66587f7f74336a7_ck" PRIMARY KEY ("id")
);

ALTER TABLE "catalogue"."product_presentations" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "catalogue"."product_presentations" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "catalogue"."product_presentations" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "pharmacy"."dispensing_events" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "dispensed_at" timestamptz(6),
  "dispensing_source" text,
  "recipient_context" text,
  "patient_record_id" uuid,
  "prescription_version_id" uuid,
  "subject_basis_code" text NOT NULL,
  "source_subject_ref" text,
  "source_subject_issuer" text,
  "subject_description" text,
  "subject_evidence_version_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "subject_basis_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_9f6e0826d1e8b755d8_ck" PRIMARY KEY ("id")
);

ALTER TABLE "pharmacy"."dispensing_events" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "pharmacy"."dispensing_events" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "pharmacy"."dispensing_events" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "pharmacy"."dispensed_items" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "supplied_quantity" numeric(24,8) NOT NULL,
  "supplied_unit" text NOT NULL,
  "substitution_basis" text,
  "supply_status" text,
  "source_price_basis" text,
  "dispensing_id" uuid NOT NULL,
  "prescription_item_id" uuid,
  "stock_lot_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "stock_movement_id" uuid,
  CONSTRAINT "p_a51083389747c7f80c_ck" PRIMARY KEY ("id")
);

ALTER TABLE "pharmacy"."dispensed_items" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "pharmacy"."dispensed_items" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "pharmacy"."dispensed_items" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "pharmacy"."supply_returns" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "returned_at" timestamptz(6),
  "returned_quantity" numeric(24,8) NOT NULL,
  "unit_text" text NOT NULL,
  "return_reason" text,
  "recorded_disposition" text,
  "dispensed_item_id" uuid NOT NULL,
  "evidence_version_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_e3f4c25fbd4205ad00_ck" PRIMARY KEY ("id")
);

ALTER TABLE "pharmacy"."supply_returns" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "pharmacy"."supply_returns" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "pharmacy"."supply_returns" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "supply"."purchase_requests" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "requested_at" timestamptz(6),
  "needed_by" text,
  "justification_text" text,
  "requested_state" text,
  "site_id" uuid NOT NULL,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "requested_state_version_id" uuid,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_da28c1fa5025287185_ck" PRIMARY KEY ("id")
);

ALTER TABLE "supply"."purchase_requests" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "supply"."purchase_requests" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "supply"."purchase_requests" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "supply"."purchase_order_versions" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "order_reference" text NOT NULL,
  "issued_at" timestamptz(6),
  "expected_on" date,
  "revision_reason" text,
  "currency_code" text,
  "supplier_party_id" uuid NOT NULL,
  "request_id" uuid,
  "previous_version_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_5349a4063b08cd1ee2_ck" PRIMARY KEY ("id")
);

ALTER TABLE "supply"."purchase_order_versions" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "supply"."purchase_order_versions" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "supply"."purchase_order_versions" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "supply"."purchase_order_items" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "ordered_quantity" numeric(24,8) NOT NULL,
  "quantity_unit" text NOT NULL,
  "unit_price" numeric(24,6),
  "price_currency" text,
  "source_price_unit" text,
  "order_version_id" uuid NOT NULL,
  "product_id" uuid,
  "request_item_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  CONSTRAINT "p_867eb4f22fda6e5ea9_ck" PRIMARY KEY ("id")
);

ALTER TABLE "supply"."purchase_order_items" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "supply"."purchase_order_items" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "supply"."purchase_order_items" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "supply"."goods_receipts" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "delivery_reference" text,
  "received_at" timestamptz(6),
  "receiving_context" text NOT NULL,
  "order_version_id" uuid,
  "evidence_version_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_8c813071c4283fb002_ck" PRIMARY KEY ("id")
);

ALTER TABLE "supply"."goods_receipts" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "supply"."goods_receipts" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "supply"."goods_receipts" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "supply"."goods_receipt_items" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "received_quantity" numeric(24,8) NOT NULL,
  "accepted_quantity" numeric(24,8),
  "rejected_quantity" numeric(24,8),
  "quantity_unit" text NOT NULL,
  "rejection_reason" text,
  "receipt_id" uuid NOT NULL,
  "order_item_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  CONSTRAINT "p_8a2e1e41e2e2139307_ck" PRIMARY KEY ("id")
);

ALTER TABLE "supply"."goods_receipt_items" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "supply"."goods_receipt_items" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "supply"."goods_receipt_items" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "supply"."supplier_returns" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "returned_quantity" numeric(24,8) NOT NULL,
  "quantity_unit" text NOT NULL,
  "dispatched_at" timestamptz(6),
  "acknowledged_at" timestamptz(6),
  "return_reason" text,
  "receipt_item_id" uuid NOT NULL,
  "evidence_version_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_69b8343482e0797ef5_ck" PRIMARY KEY ("id")
);

ALTER TABLE "supply"."supplier_returns" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "supply"."supplier_returns" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "supply"."supplier_returns" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "supply"."unit_conversions" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "from_unit" text NOT NULL,
  "to_unit" text NOT NULL,
  "conversion_numerator" numeric(24,8) NOT NULL,
  "conversion_denominator" numeric(24,8) NOT NULL,
  "effective_from" date,
  "effective_until" date,
  "product_id" uuid NOT NULL,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_aa3038105c66ca0c29_ck" PRIMARY KEY ("id")
);

ALTER TABLE "supply"."unit_conversions" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "supply"."unit_conversions" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "supply"."unit_conversions" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "supply"."stock_lots" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "batch_reference" text,
  "manufacture_on" date,
  "expiry_on" date,
  "source_lot_context" text,
  "product_id" uuid NOT NULL,
  "receipt_item_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_c5e8b826e4fd4d6e89_ck" PRIMARY KEY ("id")
);

ALTER TABLE "supply"."stock_lots" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "supply"."stock_lots" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "supply"."stock_lots" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "supply"."stock_movements" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "movement_kind" text NOT NULL,
  "occurred_at" timestamptz(6),
  "quantity" numeric(24,8) NOT NULL,
  "unit_code" text NOT NULL,
  "from_location_context" text,
  "to_location_context" text,
  "reason_text" text,
  "lot_id" uuid NOT NULL,
  "source_reference_id" uuid,
  "from_location_id" uuid,
  "to_location_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "movement_kind_version_id" uuid NOT NULL,
  "unit_code_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_805660b4993aa13618_ck" PRIMARY KEY ("id")
);

ALTER TABLE "supply"."stock_movements" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "supply"."stock_movements" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "supply"."stock_movements" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "supply"."stock_reservations" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "reserved_quantity" numeric(24,8) NOT NULL,
  "unit_code" text NOT NULL,
  "reserved_from" timestamptz(6),
  "released_at" timestamptz(6),
  "reservation_purpose" text NOT NULL,
  "lot_id" uuid NOT NULL,
  "order_item_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "unit_code_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_15fb9a17e8f30bb09d_ck" PRIMARY KEY ("id")
);

ALTER TABLE "supply"."stock_reservations" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "supply"."stock_reservations" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "supply"."stock_reservations" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "supply"."stock_counts" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "counted_at" timestamptz(6),
  "counted_quantity" numeric(24,8) NOT NULL,
  "unit_code" text NOT NULL,
  "variance_context" text,
  "lot_id" uuid NOT NULL,
  "location_id" uuid NOT NULL,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "unit_code_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_48dfdcdce18029a772_ck" PRIMARY KEY ("id")
);

ALTER TABLE "supply"."stock_counts" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "supply"."stock_counts" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "supply"."stock_counts" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "supply"."recall_events" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "recall_reference" text NOT NULL,
  "notified_at" timestamptz(6),
  "affected_scope" text,
  "resolution_context" text,
  "product_id" uuid NOT NULL,
  "evidence_version_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_47b750c3b2434377b6_ck" PRIMARY KEY ("id")
);

ALTER TABLE "supply"."recall_events" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "supply"."recall_events" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "supply"."recall_events" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "supply"."recall_lot_links" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "scope_basis" text,
  "quarantined_at" timestamptz(6),
  "disposition_context" text,
  "recall_id" uuid NOT NULL,
  "lot_id" uuid NOT NULL,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_62a0ba7d618dfcc2bd_ck" PRIMARY KEY ("id")
);

ALTER TABLE "supply"."recall_lot_links" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "supply"."recall_lot_links" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "supply"."recall_lot_links" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "supply"."storage_observations" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "observed_at" timestamptz(6) NOT NULL,
  "value_text" text,
  "unit_text" text,
  "source_condition_context" text NOT NULL,
  "exception_note" text,
  "lot_id" uuid,
  "device_unit_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_3e4e6fb8adb1cf6296_ck" PRIMARY KEY ("id")
);

ALTER TABLE "supply"."storage_observations" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "supply"."storage_observations" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "supply"."storage_observations" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "supply"."asset_commissioning_events" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "event_kind" text NOT NULL,
  "occurred_at" timestamptz(6),
  "source_check_result" text,
  "warranty_context" text,
  "device_unit_id" uuid NOT NULL,
  "evidence_version_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "event_kind_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_d28419f4caa714b05b_ck" PRIMARY KEY ("id")
);

ALTER TABLE "supply"."asset_commissioning_events" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "supply"."asset_commissioning_events" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "supply"."asset_commissioning_events" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "supply"."maintenance_plans" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "plan_purpose" text NOT NULL,
  "effective_from" date,
  "effective_until" date,
  "source_interval_text" text,
  "next_due_on" date,
  "device_unit_id" uuid NOT NULL,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_9efc077cafec9b24a2_ck" PRIMARY KEY ("id")
);

ALTER TABLE "supply"."maintenance_plans" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "supply"."maintenance_plans" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "supply"."maintenance_plans" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "supply"."maintenance_events" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "event_kind" text NOT NULL,
  "started_at" timestamptz(6),
  "completed_at" timestamptz(6),
  "result_context" text,
  "unavailable_from" timestamptz(6),
  "available_at" timestamptz(6),
  "device_unit_id" uuid NOT NULL,
  "plan_id" uuid,
  "service_request_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "event_kind_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_1c59e9d042478f6547_ck" PRIMARY KEY ("id")
);

ALTER TABLE "supply"."maintenance_events" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "supply"."maintenance_events" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "supply"."maintenance_events" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "finance"."tariff_versions" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "tariff_name" text NOT NULL,
  "effective_from" date,
  "effective_until" date,
  "currency_code" text NOT NULL,
  "source_reference" text,
  "agreement_version_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_ab8c55612bf22e8f4e_ck" PRIMARY KEY ("id")
);

ALTER TABLE "finance"."tariff_versions" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "finance"."tariff_versions" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "finance"."tariff_versions" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "finance"."tariff_items" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "source_item_code" text,
  "unit_price" numeric(24,6),
  "currency_code" text,
  "price_unit" text NOT NULL,
  "inclusions_context" text,
  "tariff_version_id" uuid NOT NULL,
  "service_id" uuid,
  "product_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "source_item_code_version_id" uuid,
  "record_origin_code_version_id" uuid NOT NULL,
  CONSTRAINT "p_9974a1a988d0b93cc8_ck" PRIMARY KEY ("id")
);

ALTER TABLE "finance"."tariff_items" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "finance"."tariff_items" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "finance"."tariff_items" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "finance"."package_versions" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "package_code" text NOT NULL,
  "package_name" text NOT NULL,
  "effective_from" date,
  "effective_until" date,
  "route_context" text,
  "source_terms" text,
  "tariff_version_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "package_code_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_713d6e6b5bd8841a79_ck" PRIMARY KEY ("id")
);

ALTER TABLE "finance"."package_versions" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "finance"."package_versions" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "finance"."package_versions" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "finance"."package_items" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "inclusion_kind" text NOT NULL,
  "quantity_basis" text,
  "unit_basis" text,
  "item_limit_context" text,
  "package_version_id" uuid NOT NULL,
  "tariff_item_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "inclusion_kind_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  CONSTRAINT "p_9661ed654b29552409_ck" PRIMARY KEY ("id")
);

ALTER TABLE "finance"."package_items" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "finance"."package_items" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "finance"."package_items" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "finance"."bill_adjustments" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "adjustment_kind" text NOT NULL,
  "proposed_amount" numeric(24,6) NOT NULL,
  "currency_code" text NOT NULL,
  "reason_text" text,
  "effective_at" timestamptz(6),
  "bill_item_id" uuid NOT NULL,
  "authority_request_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "adjustment_kind_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "authority_period_id" uuid,
  "source_event_key" text,
  "journal_entry_id" uuid,
  "source_timing_text" text,
  CONSTRAINT "p_8879de0ec428597054_ck" PRIMARY KEY ("id")
);

ALTER TABLE "finance"."bill_adjustments" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "finance"."bill_adjustments" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "finance"."bill_adjustments" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "finance"."financial_document_numbers" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "document_kind" text NOT NULL,
  "issuer_number" text NOT NULL,
  "sequence_period" text NOT NULL,
  "issued_on" date,
  "revision_context" text,
  "bill_id" uuid,
  "issuer_party_id" uuid NOT NULL,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "document_kind_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_5eb87ddadfeef070b2_ck" PRIMARY KEY ("id")
);

ALTER TABLE "finance"."financial_document_numbers" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "finance"."financial_document_numbers" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "finance"."financial_document_numbers" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "finance"."authority_periods" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "financial_scope" text NOT NULL,
  "effective_from" date,
  "effective_until" date,
  "authority_kind" text NOT NULL,
  "cutover_basis" text,
  "agreement_service_id" uuid NOT NULL,
  "authority_scope_reference_id" uuid NOT NULL,
  "event_family_code" text NOT NULL,
  "currency_code" text NOT NULL,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "authority_kind_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "event_family_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_a92c7f23070a69c18f_ck" PRIMARY KEY ("id")
);

ALTER TABLE "finance"."authority_periods" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "finance"."authority_periods" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "finance"."authority_periods" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "finance"."responsibility_portions" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "responsibility_kind" text NOT NULL,
  "amount" numeric(24,6) NOT NULL,
  "currency_code" text NOT NULL,
  "effective_from" date,
  "effective_until" date,
  "accepted_basis" text NOT NULL,
  "bill_id" uuid NOT NULL,
  "bill_item_id" uuid,
  "responsible_party_id" uuid NOT NULL,
  "coverage_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "responsibility_kind_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_1e1616a81e1e60582b_ck" PRIMARY KEY ("id")
);

ALTER TABLE "finance"."responsibility_portions" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "finance"."responsibility_portions" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "finance"."responsibility_portions" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "finance"."source_balance_snapshots" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "source_reference" text NOT NULL,
  "as_of_at" timestamptz(6),
  "balance_amount" numeric(24,6) NOT NULL,
  "currency_code" text NOT NULL,
  "responsibility_context" text,
  "verification_basis" text,
  "authority_period_id" uuid NOT NULL,
  "bill_id" uuid,
  "evidence_version_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_d947731094e4355b8c_ck" PRIMARY KEY ("id")
);

ALTER TABLE "finance"."source_balance_snapshots" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "finance"."source_balance_snapshots" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "finance"."source_balance_snapshots" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "finance"."balance_reconciliations" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "compared_at" timestamptz(6),
  "source_amount" numeric(24,6),
  "local_amount" numeric(24,6),
  "currency_code" text NOT NULL,
  "difference_amount" numeric(24,6),
  "timing_basis" text,
  "resolution_context" text,
  "snapshot_id" uuid NOT NULL,
  "authority_period_id" uuid NOT NULL,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_178a585e45943bf273_ck" PRIMARY KEY ("id")
);

ALTER TABLE "finance"."balance_reconciliations" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "finance"."balance_reconciliations" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "finance"."balance_reconciliations" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "finance"."effect_versions" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "effect_kind" text NOT NULL,
  "amount" numeric(24,6),
  "currency_code" text,
  "payee_context" text,
  "source_revision" text,
  "effect_digest" bytea NOT NULL,
  "proposed_at" timestamptz(6),
  "authority_period_id" uuid NOT NULL,
  "source_reference_id" uuid,
  "target_revision" bigint NOT NULL,
  "recipient_party_id" uuid,
  "recipient_context" text,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "effect_kind_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_b11fdf6fc74fc4dc8d_ck" PRIMARY KEY ("id")
);

ALTER TABLE "finance"."effect_versions" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "finance"."effect_versions" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "finance"."effect_versions" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "finance"."movement_evidence" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "movement_kind" text NOT NULL,
  "money_direction" text NOT NULL,
  "amount" numeric(24,6) NOT NULL,
  "currency_code" text NOT NULL,
  "occurred_at" timestamptz(6),
  "realisation_state" text NOT NULL,
  "source_reference" text,
  "evidence_version_id" uuid,
  "collection_id" uuid,
  "refund_payout_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "movement_kind_version_id" uuid NOT NULL,
  "money_direction_version_id" uuid NOT NULL,
  "realisation_state_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_89e53abf1ea78583c4_ck" PRIMARY KEY ("id")
);

ALTER TABLE "finance"."movement_evidence" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "finance"."movement_evidence" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "finance"."movement_evidence" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "finance"."allocation_corrections" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "correction_kind" text NOT NULL,
  "amount" numeric(24,6) NOT NULL,
  "currency_code" text NOT NULL,
  "corrected_at" timestamptz(6),
  "reason_text" text,
  "original_allocation_id" uuid NOT NULL,
  "replacement_allocation_id" uuid,
  "effect_version_id" uuid NOT NULL,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "correction_kind_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_96f9b53c0065298805_ck" PRIMARY KEY ("id")
);

ALTER TABLE "finance"."allocation_corrections" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "finance"."allocation_corrections" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "finance"."allocation_corrections" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "finance"."ledger_accounts" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "account_code" text NOT NULL,
  "account_name" text NOT NULL,
  "account_purpose" text NOT NULL,
  "currency_policy" text,
  "effective_from" date,
  "effective_until" date,
  "authority_period_id" uuid NOT NULL,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "account_code_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_17c405b34ed6f4353c_ck" PRIMARY KEY ("id")
);

ALTER TABLE "finance"."ledger_accounts" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "finance"."ledger_accounts" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "finance"."ledger_accounts" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "finance"."journal_entries" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "occurred_at" timestamptz(6),
  "posting_date" date NOT NULL,
  "journal_purpose" text NOT NULL,
  "source_event_key" text NOT NULL,
  "posting_state" text NOT NULL,
  "authority_period_id" uuid NOT NULL,
  "reverses_entry_id" uuid,
  "effect_version_id" uuid NOT NULL,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "posting_state_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_1cb4fcd11bb52a3271_ck" PRIMARY KEY ("id")
);

ALTER TABLE "finance"."journal_entries" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "finance"."journal_entries" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "finance"."journal_entries" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "finance"."journal_lines" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "line_side" text NOT NULL,
  "amount" numeric(24,6) NOT NULL,
  "currency_code" text NOT NULL,
  "functional_amount" numeric(24,6),
  "conversion_basis" text,
  "journal_entry_id" uuid NOT NULL,
  "account_id" uuid NOT NULL,
  "responsibility_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "line_side_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  CONSTRAINT "p_8ff09ef5e3f48ecbcf_ck" PRIMARY KEY ("id")
);

ALTER TABLE "finance"."journal_lines" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "finance"."journal_lines" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "finance"."journal_lines" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "finance"."bank_transactions" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "source_transaction_reference" text NOT NULL,
  "value_on" date,
  "posted_on" date,
  "amount" numeric(24,6) NOT NULL,
  "currency_code" text NOT NULL,
  "money_direction" text NOT NULL,
  "source_batch_reference" text,
  "evidence_version_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "money_direction_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_32bd88b8bbd5598d67_ck" PRIMARY KEY ("id")
);

ALTER TABLE "finance"."bank_transactions" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "finance"."bank_transactions" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "finance"."bank_transactions" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "finance"."bank_matches" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "matched_amount" numeric(24,6) NOT NULL,
  "currency_code" text NOT NULL,
  "matched_at" timestamptz(6),
  "match_basis" text,
  "bank_transaction_id" uuid NOT NULL,
  "movement_evidence_id" uuid NOT NULL,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_2d8d6cb32cc95ebd7c_ck" PRIMARY KEY ("id")
);

ALTER TABLE "finance"."bank_matches" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "finance"."bank_matches" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "finance"."bank_matches" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "finance"."cash_handovers" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "handed_over_at" timestamptz(6),
  "accepted_at" timestamptz(6),
  "amount" numeric(24,6) NOT NULL,
  "currency_code" text NOT NULL,
  "from_custodian_context" text NOT NULL,
  "to_custodian_context" text NOT NULL,
  "variance_note" text,
  "evidence_version_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_2f652e8527e752e65c_ck" PRIMARY KEY ("id")
);

ALTER TABLE "finance"."cash_handovers" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "finance"."cash_handovers" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "finance"."cash_handovers" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "finance"."supplier_invoices" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "supplier_invoice_number" text NOT NULL,
  "issued_on" date,
  "due_on" date,
  "amount" numeric(24,6) NOT NULL,
  "currency_code" text NOT NULL,
  "supplier_party_id" uuid NOT NULL,
  "goods_receipt_id" uuid,
  "evidence_version_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_5b5e155f767beb7e26_ck" PRIMARY KEY ("id")
);

ALTER TABLE "finance"."supplier_invoices" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "finance"."supplier_invoices" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "finance"."supplier_invoices" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "finance"."supplier_invoice_items" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "amount" numeric(24,6) NOT NULL,
  "currency_code" text NOT NULL,
  "billed_quantity" numeric(24,8),
  "unit_code" text,
  "discrepancy_note" text,
  "invoice_id" uuid NOT NULL,
  "receipt_item_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "unit_code_version_id" uuid,
  "record_origin_code_version_id" uuid NOT NULL,
  CONSTRAINT "p_60c4f4c854609b49e9_ck" PRIMARY KEY ("id")
);

ALTER TABLE "finance"."supplier_invoice_items" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "finance"."supplier_invoice_items" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "finance"."supplier_invoice_items" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "finance"."period_closes" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "period_from" date NOT NULL,
  "period_until" date NOT NULL,
  "close_state" text NOT NULL,
  "closed_at" timestamptz(6),
  "opening_total" numeric(24,6),
  "movement_total" numeric(24,6),
  "closing_total" numeric(24,6),
  "currency_code" text NOT NULL,
  "unresolved_items_context" text,
  "authority_period_id" uuid NOT NULL,
  "evidence_version_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "close_state_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_86efc6a28044e0c73c_ck" PRIMARY KEY ("id")
);

ALTER TABLE "finance"."period_closes" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "finance"."period_closes" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "finance"."period_closes" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "finance"."receivable_items" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "responsible_branch" text NOT NULL,
  "opening_amount" numeric(24,6),
  "outstanding_amount" numeric(24,6) NOT NULL,
  "currency_code" text NOT NULL,
  "aging_basis_date" date NOT NULL,
  "next_action_context" text,
  "responsibility_id" uuid NOT NULL,
  "work_item_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "responsible_branch_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_84ade3b7d31d2bdb75_ck" PRIMARY KEY ("id")
);

ALTER TABLE "finance"."receivable_items" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "finance"."receivable_items" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "finance"."receivable_items" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "finance"."statement_versions" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "statement_period_from" date,
  "statement_period_until" date,
  "issued_at" timestamptz(6),
  "opening_amount" numeric(24,6),
  "closing_amount" numeric(24,6),
  "currency_code" text NOT NULL,
  "recipient_context" text NOT NULL,
  "patient_record_id" uuid NOT NULL,
  "evidence_version_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_9fecf2d9c4c436374c_ck" PRIMARY KEY ("id")
);

ALTER TABLE "finance"."statement_versions" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "finance"."statement_versions" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "finance"."statement_versions" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "finance"."statement_items" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "amount" numeric(24,6) NOT NULL,
  "currency_code" text NOT NULL,
  "as_of_on" date,
  "statement_version_id" uuid NOT NULL,
  "receivable_id" uuid NOT NULL,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_a84232430b820f1c45_ck" PRIMARY KEY ("id")
);

ALTER TABLE "finance"."statement_items" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "finance"."statement_items" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "finance"."statement_items" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "finance"."payment_plan_versions" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "accepted_at" timestamptz(6),
  "effective_from" date,
  "effective_until" date,
  "total_amount" numeric(24,6),
  "currency_code" text NOT NULL,
  "terms_context" text NOT NULL,
  "responsibility_id" uuid NOT NULL,
  "evidence_version_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_6441e5fcdef020a5af_ck" PRIMARY KEY ("id")
);

ALTER TABLE "finance"."payment_plan_versions" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "finance"."payment_plan_versions" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "finance"."payment_plan_versions" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "finance"."payment_plan_instalments" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "due_on" date NOT NULL,
  "intended_amount" numeric(24,6) NOT NULL,
  "currency_code" text NOT NULL,
  "scheduled_state" text,
  "plan_version_id" uuid NOT NULL,
  "allocation_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "scheduled_state_version_id" uuid,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_7787d521a0a81a7221_ck" PRIMARY KEY ("id")
);

ALTER TABLE "finance"."payment_plan_instalments" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "finance"."payment_plan_instalments" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "finance"."payment_plan_instalments" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "finance"."disputes" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "raised_at" timestamptz(6),
  "disputed_amount" numeric(24,6),
  "currency_code" text,
  "dispute_reason" text NOT NULL,
  "decision_context" text,
  "resolved_at" timestamptz(6),
  "responsibility_id" uuid NOT NULL,
  "work_item_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_81e8788228eeea8596_ck" PRIMARY KEY ("id")
);

ALTER TABLE "finance"."disputes" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "finance"."disputes" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "finance"."disputes" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "finance"."outreach_holds" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "hold_reason" text NOT NULL,
  "effective_from" date,
  "effective_until" date,
  "clearing_basis" text,
  "receivable_id" uuid NOT NULL,
  "dispute_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_1efcd250d80409d7f3_ck" PRIMARY KEY ("id")
);

ALTER TABLE "finance"."outreach_holds" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "finance"."outreach_holds" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "finance"."outreach_holds" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "funding"."payer_registry" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "registry_reference" text,
  "payer_role" text NOT NULL,
  "source_network_reference" text,
  "active_from" date,
  "active_until" date,
  "party_id" uuid NOT NULL,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_e1e330ccf659008242_ck" PRIMARY KEY ("id")
);

ALTER TABLE "funding"."payer_registry" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "funding"."payer_registry" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "funding"."payer_registry" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "funding"."payer_aliases" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "source_system" text NOT NULL,
  "source_name" text NOT NULL,
  "source_code" text,
  "effective_from" date,
  "effective_until" date,
  "mapping_basis" text NOT NULL,
  "payer_id" uuid NOT NULL,
  "account_id" uuid NOT NULL,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_c594da01733357e7dc_ck" PRIMARY KEY ("id")
);

ALTER TABLE "funding"."payer_aliases" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "funding"."payer_aliases" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "funding"."payer_aliases" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "funding"."plan_versions" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "plan_reference" text,
  "plan_name" text NOT NULL,
  "route_kind" text NOT NULL,
  "jurisdiction_text" text,
  "effective_from" date,
  "effective_until" date,
  "source_terms" text,
  "payer_id" uuid NOT NULL,
  "evidence_version_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "route_kind_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_1fe3d0e0f3d949c409_ck" PRIMARY KEY ("id")
);

ALTER TABLE "funding"."plan_versions" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "funding"."plan_versions" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "funding"."plan_versions" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "funding"."participation_periods" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "participation_kind" text NOT NULL,
  "effective_from" date,
  "effective_until" date,
  "source_decision_reference" text,
  "recorded_state" text,
  "payer_id" uuid NOT NULL,
  "facility_id" uuid,
  "credential_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "participation_kind_version_id" uuid NOT NULL,
  "recorded_state_version_id" uuid,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_fb332023f8e28673a4_ck" PRIMARY KEY ("id")
);

ALTER TABLE "funding"."participation_periods" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "funding"."participation_periods" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "funding"."participation_periods" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "funding"."coverages" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "source_policy_number" text,
  "source_beneficiary_reference" text,
  "relation_context" text,
  "active_from" date,
  "active_until" date,
  "verified_source_context" text,
  "patient_record_id" uuid NOT NULL,
  "plan_version_id" uuid NOT NULL,
  "policy_membership_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_b7a43d4d6cd34df12f_ck" PRIMARY KEY ("id")
);

ALTER TABLE "funding"."coverages" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "funding"."coverages" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "funding"."coverages" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "funding"."coverage_coordination" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "coordination_basis" text NOT NULL,
  "effective_from" date,
  "effective_until" date,
  "source_priority_text" text,
  "coverage_id" uuid NOT NULL,
  "other_coverage_id" uuid NOT NULL,
  "evidence_version_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_cf107bc66078203c67_ck" PRIMARY KEY ("id")
);

ALTER TABLE "funding"."coverage_coordination" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "funding"."coverage_coordination" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "funding"."coverage_coordination" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "funding"."coverage_assertions" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "asserted_status" text NOT NULL,
  "active_from" date,
  "active_until" date,
  "reported_at" timestamptz(6),
  "source_context" text,
  "coverage_id" uuid NOT NULL,
  "evidence_version_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_d393933f0290c9c4d8_ck" PRIMARY KEY ("id")
);

ALTER TABLE "funding"."coverage_assertions" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "funding"."coverage_assertions" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "funding"."coverage_assertions" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "funding"."eligibility_checks" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "requested_at" timestamptz(6),
  "service_from" date,
  "service_until" date,
  "requested_scope" text NOT NULL,
  "checked_at" timestamptz(6),
  "result_context" text,
  "coverage_id" uuid NOT NULL,
  "operation_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_6cc341cbb82f4cf85b_ck" PRIMARY KEY ("id")
);

ALTER TABLE "funding"."eligibility_checks" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "funding"."eligibility_checks" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "funding"."eligibility_checks" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "funding"."eligibility_verifications" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "verified_at" timestamptz(6),
  "verified_from" date NOT NULL,
  "verified_until" date NOT NULL,
  "scope_basis" text NOT NULL,
  "verification_method" text NOT NULL,
  "result_context" text,
  "check_id" uuid NOT NULL,
  "verifier_actor_id" uuid,
  "evidence_version_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  "automation_run_id" uuid,
  "verifier_source_label" text,
  "verification_actor_kind_code" text NOT NULL,
  "verification_actor_kind_code_version_id" uuid NOT NULL,
  CONSTRAINT "p_4de708d8b9a3430158_ck" PRIMARY KEY ("id")
);

ALTER TABLE "funding"."eligibility_verifications" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "funding"."eligibility_verifications" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "funding"."eligibility_verifications" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "funding"."authorisation_cases" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "case_purpose" text NOT NULL,
  "opened_at" timestamptz(6),
  "requested_scope" text,
  "status_code" text NOT NULL,
  "reason_code" text,
  "outcome_code" text,
  "owner_queue_code" text NOT NULL,
  "coverage_id" uuid NOT NULL,
  "work_item_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "status_code_version_id" uuid NOT NULL,
  "reason_code_version_id" uuid,
  "outcome_code_version_id" uuid,
  "owner_queue_code_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  "owner_queue_id" uuid,
  CONSTRAINT "p_17b634202f7e6faf6f_ck" PRIMARY KEY ("id")
);

ALTER TABLE "funding"."authorisation_cases" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "funding"."authorisation_cases" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "funding"."authorisation_cases" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "funding"."authorisation_requests" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "requested_at" timestamptz(6),
  "request_reference" text,
  "service_from" date,
  "service_until" date,
  "requested_units" numeric(24,8),
  "requested_amount" numeric(24,6),
  "currency_code" text,
  "case_id" uuid NOT NULL,
  "evidence_version_id" uuid,
  "requested_scope" text NOT NULL,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_f7c29df6c438b4d445_ck" PRIMARY KEY ("id")
);

ALTER TABLE "funding"."authorisation_requests" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "funding"."authorisation_requests" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "funding"."authorisation_requests" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "funding"."authorisation_outcomes" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "origin_kind" text NOT NULL,
  "authorisation_number" text,
  "decision_code" text NOT NULL,
  "reported_at" timestamptz(6),
  "valid_from" date,
  "valid_until" date,
  "source_scope" text NOT NULL,
  "payer_id" uuid NOT NULL,
  "coverage_id" uuid,
  "request_id" uuid,
  "evidence_version_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "origin_kind_version_id" uuid NOT NULL,
  "decision_code_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_1e639351de6d5f99cd_ck" PRIMARY KEY ("id")
);

ALTER TABLE "funding"."authorisation_outcomes" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "funding"."authorisation_outcomes" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "funding"."authorisation_outcomes" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "funding"."authorisation_limits" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "limit_scope" text NOT NULL,
  "approved_units" numeric(24,8),
  "unit_code" text,
  "approved_amount" numeric(24,6),
  "currency_code" text,
  "scope_context" text NOT NULL,
  "outcome_id" uuid NOT NULL,
  "order_item_id" uuid,
  "package_version_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "unit_code_version_id" uuid,
  "record_origin_code_version_id" uuid NOT NULL,
  "site_id" uuid,
  "service_offer_id" uuid,
  "professional_person_id" uuid,
  CONSTRAINT "p_0bc6285e5d0c43cac8_ck" PRIMARY KEY ("id")
);

ALTER TABLE "funding"."authorisation_limits" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "funding"."authorisation_limits" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "funding"."authorisation_limits" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "funding"."authorisation_utilisations" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "utilisation_kind" text NOT NULL,
  "occurred_at" timestamptz(6),
  "quantity" numeric(24,8),
  "unit_code" text,
  "amount" numeric(24,6),
  "currency_code" text,
  "source_event_key" text NOT NULL,
  "limit_id" uuid NOT NULL,
  "work_id" uuid,
  "bill_item_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "utilisation_kind_version_id" uuid NOT NULL,
  "unit_code_version_id" uuid,
  "record_origin_code_version_id" uuid NOT NULL,
  "reverses_utilisation_id" uuid,
  "source_timing_text" text,
  CONSTRAINT "p_370e4c95bbd839d3c4_ck" PRIMARY KEY ("id")
);

ALTER TABLE "funding"."authorisation_utilisations" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "funding"."authorisation_utilisations" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "funding"."authorisation_utilisations" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "funding"."claim_cases" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "claim_route" text NOT NULL,
  "source_claim_reference" text,
  "opened_at" timestamptz(6),
  "current_status" text NOT NULL,
  "current_reason" text,
  "current_outcome" text,
  "owner_queue_code" text NOT NULL,
  "patient_record_id" uuid,
  "coverage_id" uuid,
  "agreement_service_id" uuid,
  "subject_basis_code" text NOT NULL,
  "source_subject_ref" text,
  "source_subject_issuer" text,
  "subject_description" text,
  "subject_evidence_version_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "claim_route_version_id" uuid NOT NULL,
  "current_status_version_id" uuid NOT NULL,
  "current_reason_version_id" uuid,
  "current_outcome_version_id" uuid,
  "owner_queue_code_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "subject_basis_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  "owner_queue_id" uuid,
  CONSTRAINT "p_03097665ab9eb1a782_ck" PRIMARY KEY ("id")
);

ALTER TABLE "funding"."claim_cases" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "funding"."claim_cases" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "funding"."claim_cases" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "funding"."claim_packet_versions" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "prepared_at" timestamptz(6),
  "packet_purpose" text NOT NULL,
  "document_completeness_context" text,
  "revision_reason" text,
  "case_id" uuid NOT NULL,
  "previous_packet_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_26f39e50ca91fd7dc5_ck" PRIMARY KEY ("id")
);

ALTER TABLE "funding"."claim_packet_versions" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "funding"."claim_packet_versions" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "funding"."claim_packet_versions" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "funding"."claim_items" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "claimed_amount" numeric(24,6) NOT NULL,
  "currency_code" text NOT NULL,
  "claimed_units" numeric(24,8),
  "unit_code" text,
  "source_item_reference" text,
  "packet_version_id" uuid NOT NULL,
  "bill_item_id" uuid,
  "package_version_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "unit_code_version_id" uuid,
  "record_origin_code_version_id" uuid NOT NULL,
  CONSTRAINT "p_79c4fc066ddf83c99f_ck" PRIMARY KEY ("id")
);

ALTER TABLE "funding"."claim_items" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "funding"."claim_items" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "funding"."claim_items" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "funding"."claim_document_links" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "document_purpose" text NOT NULL,
  "service_window_context" text,
  "accepted_source_context" text,
  "packet_version_id" uuid NOT NULL,
  "evidence_version_id" uuid NOT NULL,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  CONSTRAINT "p_aca900b75b58c1faf5_ck" PRIMARY KEY ("id")
);

ALTER TABLE "funding"."claim_document_links" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "funding"."claim_document_links" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "funding"."claim_document_links" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "funding"."claim_submissions" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "attempted_at" timestamptz(6),
  "source_submission_reference" text,
  "delivery_state" text NOT NULL,
  "acknowledgement_at" timestamptz(6),
  "uncertainty_context" text,
  "packet_version_id" uuid NOT NULL,
  "operation_attempt_id" uuid NOT NULL,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "delivery_state_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_a6b3b80f77c7cb7927_ck" PRIMARY KEY ("id")
);

ALTER TABLE "funding"."claim_submissions" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "funding"."claim_submissions" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "funding"."claim_submissions" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "funding"."claim_queries" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "received_at" timestamptz(6),
  "source_query_reference" text,
  "query_text" text NOT NULL,
  "response_due_at" timestamptz(6),
  "responded_at" timestamptz(6),
  "case_id" uuid NOT NULL,
  "evidence_version_id" uuid,
  "work_item_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_7c95fca69a7142a75a_ck" PRIMARY KEY ("id")
);

ALTER TABLE "funding"."claim_queries" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "funding"."claim_queries" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "funding"."claim_queries" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "funding"."claim_decisions" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "decided_at" timestamptz(6),
  "decision_kind" text NOT NULL,
  "assessed_amount" numeric(24,6),
  "payable_amount" numeric(24,6),
  "currency_code" text NOT NULL,
  "reason_text" text,
  "source_decision_reference" text,
  "claim_item_id" uuid NOT NULL,
  "evidence_version_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "decision_kind_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_a4db9396796b909c0c_ck" PRIMARY KEY ("id")
);

ALTER TABLE "funding"."claim_decisions" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "funding"."claim_decisions" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "funding"."claim_decisions" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "funding"."claim_appeals" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "submitted_at" timestamptz(6),
  "appeal_reference" text,
  "appeal_basis" text NOT NULL,
  "response_due_at" timestamptz(6),
  "recorded_outcome" text,
  "decision_id" uuid NOT NULL,
  "evidence_version_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_bb1dff21b3b5be6061_ck" PRIMARY KEY ("id")
);

ALTER TABLE "funding"."claim_appeals" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "funding"."claim_appeals" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "funding"."claim_appeals" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "funding"."settlement_items" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "advised_at" timestamptz(6),
  "payable_amount" numeric(24,6) NOT NULL,
  "currency_code" text NOT NULL,
  "recipient_context" text NOT NULL,
  "source_settlement_reference" text,
  "deduction_context" text,
  "decision_id" uuid NOT NULL,
  "movement_evidence_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_1a283af7673aa8ddd7_ck" PRIMARY KEY ("id")
);

ALTER TABLE "funding"."settlement_items" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "funding"."settlement_items" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "funding"."settlement_items" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "funding"."route_requirements" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "requirement_kind" text NOT NULL,
  "effective_from" date,
  "effective_until" date,
  "timing_basis" text NOT NULL,
  "source_deadline_text" text,
  "applicability_scope" text NOT NULL,
  "plan_version_id" uuid NOT NULL,
  "evidence_version_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "requirement_kind_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_6da6b3d51c3a0bf37a_ck" PRIMARY KEY ("id")
);

ALTER TABLE "funding"."route_requirements" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "funding"."route_requirements" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "funding"."route_requirements" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "funding"."claim_deadline_instances" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "deadline_kind" text NOT NULL,
  "basis_event_at" timestamptz(6),
  "due_at" timestamptz(6) NOT NULL,
  "time_zone" text NOT NULL,
  "computation_context" text NOT NULL,
  "disputed_basis" text,
  "case_id" uuid NOT NULL,
  "requirement_id" uuid NOT NULL,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "deadline_kind_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_19a48db35d87740c7e_ck" PRIMARY KEY ("id")
);

ALTER TABLE "funding"."claim_deadline_instances" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "funding"."claim_deadline_instances" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "funding"."claim_deadline_instances" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "funding"."credit_authorities" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "source_authority_reference" text,
  "effective_from" date,
  "effective_until" date,
  "limit_amount" numeric(24,6),
  "currency_code" text,
  "accepted_scope" text NOT NULL,
  "agreement_version_id" uuid NOT NULL,
  "responsible_party_id" uuid NOT NULL,
  "evidence_version_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_73df529f636c90e0d2_ck" PRIMARY KEY ("id")
);

ALTER TABLE "funding"."credit_authorities" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "funding"."credit_authorities" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "funding"."credit_authorities" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "funding"."assistance_requests" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "requested_at" timestamptz(6),
  "assistance_purpose" text NOT NULL,
  "requested_amount" numeric(24,6),
  "currency_code" text,
  "supplied_basis" text,
  "patient_record_id" uuid,
  "evidence_version_id" uuid,
  "subject_basis_code" text NOT NULL,
  "source_subject_ref" text,
  "source_subject_issuer" text,
  "subject_description" text,
  "subject_evidence_version_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "subject_basis_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_53b1b4a79807d3219c_ck" PRIMARY KEY ("id")
);

ALTER TABLE "funding"."assistance_requests" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "funding"."assistance_requests" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "funding"."assistance_requests" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "funding"."assistance_decisions" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "decided_at" timestamptz(6),
  "decision_kind" text NOT NULL,
  "approved_amount" numeric(24,6),
  "currency_code" text,
  "conditions_context" text,
  "request_id" uuid NOT NULL,
  "evidence_version_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "decision_kind_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_b451b38efcd864fc8d_ck" PRIMARY KEY ("id")
);

ALTER TABLE "funding"."assistance_decisions" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "funding"."assistance_decisions" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "funding"."assistance_decisions" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "funding"."benefit_applications" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "applied_at" timestamptz(6),
  "amount" numeric(24,6) NOT NULL,
  "currency_code" text NOT NULL,
  "application_basis" text NOT NULL,
  "assistance_decision_id" uuid,
  "credit_authority_id" uuid,
  "responsibility_id" uuid NOT NULL,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_e8a4ecf235e8d92c8a_ck" PRIMARY KEY ("id")
);

ALTER TABLE "funding"."benefit_applications" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "funding"."benefit_applications" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "funding"."benefit_applications" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "funding"."fund_movements" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "movement_kind" text NOT NULL,
  "occurred_at" timestamptz(6),
  "amount" numeric(24,6) NOT NULL,
  "currency_code" text NOT NULL,
  "restriction_context" text,
  "fund_source_reference" text,
  "source_party_id" uuid NOT NULL,
  "evidence_version_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "movement_kind_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_a7ef25bb826821f424_ck" PRIMARY KEY ("id")
);

ALTER TABLE "funding"."fund_movements" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "funding"."fund_movements" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "funding"."fund_movements" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "coordination"."referral_requests" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "requested_at" timestamptz(6),
  "purpose_text" text NOT NULL,
  "destination_context" text NOT NULL,
  "source_reference" text,
  "patient_record_id" uuid,
  "contact_id" uuid,
  "subject_basis_code" text NOT NULL,
  "source_subject_ref" text,
  "source_subject_issuer" text,
  "subject_description" text,
  "subject_evidence_version_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "subject_basis_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_7adc08edb20b6eab92_ck" PRIMARY KEY ("id")
);

ALTER TABLE "coordination"."referral_requests" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "coordination"."referral_requests" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "coordination"."referral_requests" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "coordination"."referral_responses" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "responded_at" timestamptz(6),
  "response_kind" text NOT NULL,
  "accepted_scope" text,
  "receiving_reference" text,
  "referral_id" uuid NOT NULL,
  "receiving_party_id" uuid NOT NULL,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "response_kind_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_63adf4bf4377daa01a_ck" PRIMARY KEY ("id")
);

ALTER TABLE "coordination"."referral_responses" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "coordination"."referral_responses" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "coordination"."referral_responses" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "coordination"."transfer_packets" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "packet_purpose" text NOT NULL,
  "prepared_at" timestamptz(6),
  "recipient_context" text NOT NULL,
  "sharing_basis" text NOT NULL,
  "referral_id" uuid NOT NULL,
  "disclosure_request_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_d1d089d6dfc9c606c7_ck" PRIMARY KEY ("id")
);

ALTER TABLE "coordination"."transfer_packets" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "coordination"."transfer_packets" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "coordination"."transfer_packets" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "coordination"."transfer_packet_items" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "selected_portion" text,
  "selection_purpose" text NOT NULL,
  "packet_id" uuid NOT NULL,
  "evidence_version_id" uuid NOT NULL,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  CONSTRAINT "p_ac2167d270e8ca3e61_ck" PRIMARY KEY ("id")
);

ALTER TABLE "coordination"."transfer_packet_items" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "coordination"."transfer_packet_items" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "coordination"."transfer_packet_items" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "coordination"."receiving_events" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "event_kind" text NOT NULL,
  "occurred_at" timestamptz(6),
  "receiver_context" text NOT NULL,
  "recorded_scope" text,
  "response_id" uuid NOT NULL,
  "evidence_version_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "event_kind_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_e5fc9a5f4682ac36a2_ck" PRIMARY KEY ("id")
);

ALTER TABLE "coordination"."receiving_events" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "coordination"."receiving_events" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "coordination"."receiving_events" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "coordination"."transport_trips" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "trip_purpose" text NOT NULL,
  "requested_at" timestamptz(6),
  "departed_at" timestamptz(6),
  "arrived_at" timestamptz(6),
  "origin_context" text NOT NULL,
  "destination_context" text NOT NULL,
  "crew_context" text,
  "referral_id" uuid,
  "service_request_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_57cb78c692705f1b67_ck" PRIMARY KEY ("id")
);

ALTER TABLE "coordination"."transport_trips" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "coordination"."transport_trips" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "coordination"."transport_trips" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "community"."service_requests" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "requested_at" timestamptz(6),
  "accepted_at" timestamptz(6),
  "service_scope" text NOT NULL,
  "home_location_context" text,
  "acceptance_basis" text,
  "patient_record_id" uuid,
  "agreement_version_id" uuid,
  "subject_basis_code" text NOT NULL,
  "source_subject_ref" text,
  "source_subject_issuer" text,
  "subject_description" text,
  "subject_evidence_version_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "subject_basis_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_ea1174d8060512f0b2_ck" PRIMARY KEY ("id")
);

ALTER TABLE "community"."service_requests" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "community"."service_requests" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "community"."service_requests" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "community"."care_assignments" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "assigned_from" timestamptz(6),
  "assigned_until" timestamptz(6),
  "accepted_at" timestamptz(6),
  "cover_context" text,
  "request_id" uuid NOT NULL,
  "work_assignment_id" uuid NOT NULL,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_b02b872c950c7155a8_ck" PRIMARY KEY ("id")
);

ALTER TABLE "community"."care_assignments" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "community"."care_assignments" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "community"."care_assignments" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "community"."field_occurrences" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "planned_at" timestamptz(6),
  "arrived_at" timestamptz(6),
  "started_at" timestamptz(6),
  "ended_at" timestamptz(6),
  "completion_context" text NOT NULL,
  "interruption_reason" text,
  "request_id" uuid NOT NULL,
  "work_id" uuid,
  "appointment_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_04a487200bd92858c3_ck" PRIMARY KEY ("id")
);

ALTER TABLE "community"."field_occurrences" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "community"."field_occurrences" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "community"."field_occurrences" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "community"."rental_periods" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "delivered_at" timestamptz(6),
  "rental_from" date,
  "rental_until" date,
  "returned_at" timestamptz(6),
  "condition_context" text,
  "price_basis" text NOT NULL,
  "request_id" uuid NOT NULL,
  "device_unit_id" uuid NOT NULL,
  "agreement_version_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_b1a99300244a5fb274_ck" PRIMARY KEY ("id")
);

ALTER TABLE "community"."rental_periods" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "community"."rental_periods" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "community"."rental_periods" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "workforce"."positions" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "title" text NOT NULL,
  "required_scope" text NOT NULL,
  "openings_context" text,
  "planned_start" timestamptz(6),
  "engagement_kind" text NOT NULL,
  "facility_id" uuid NOT NULL,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "engagement_kind_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_c53d9dd6cd2cf17e30_ck" PRIMARY KEY ("id")
);

ALTER TABLE "workforce"."positions" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "workforce"."positions" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "workforce"."positions" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "workforce"."applications" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "received_at" timestamptz(6),
  "recruitment_channel" text,
  "candidate_context" text,
  "recorded_stage" text,
  "position_id" uuid NOT NULL,
  "person_id" uuid NOT NULL,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_b2f64e5240700f0ab3_ck" PRIMARY KEY ("id")
);

ALTER TABLE "workforce"."applications" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "workforce"."applications" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "workforce"."applications" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "workforce"."offers" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "offered_at" timestamptz(6),
  "accepted_at" timestamptz(6),
  "intended_joining_on" date,
  "terms_context" text NOT NULL,
  "application_id" uuid NOT NULL,
  "evidence_version_id" uuid,
  "engagement_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_2c56ce2e4c8290b937_ck" PRIMARY KEY ("id")
);

ALTER TABLE "workforce"."offers" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "workforce"."offers" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "workforce"."offers" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "workforce"."roster_entries" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "planned_start" timestamptz(6) NOT NULL,
  "planned_end" timestamptz(6) NOT NULL,
  "shift_label" text,
  "cover_context" text,
  "assignment_id" uuid NOT NULL,
  "site_id" uuid NOT NULL,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_50c00f655541a79bb8_ck" PRIMARY KEY ("id")
);

ALTER TABLE "workforce"."roster_entries" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "workforce"."roster_entries" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "workforce"."roster_entries" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "workforce"."attendance_events" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "event_kind" text NOT NULL,
  "occurred_at" timestamptz(6),
  "entered_at" timestamptz(6),
  "source_context" text,
  "correction_reason" text,
  "engagement_id" uuid NOT NULL,
  "roster_id" uuid,
  "previous_event_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "event_kind_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_7b15af588e5f7b0e80_ck" PRIMARY KEY ("id")
);

ALTER TABLE "workforce"."attendance_events" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "workforce"."attendance_events" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "workforce"."attendance_events" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "workforce"."leave_decisions" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "requested_from" date NOT NULL,
  "requested_until" date NOT NULL,
  "decided_at" timestamptz(6),
  "decision_kind" text NOT NULL,
  "leave_basis" text,
  "engagement_id" uuid NOT NULL,
  "authority_request_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "decision_kind_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_76eae95898ba850756_ck" PRIMARY KEY ("id")
);

ALTER TABLE "workforce"."leave_decisions" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "workforce"."leave_decisions" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "workforce"."leave_decisions" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "workforce"."training_records" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "training_purpose" text NOT NULL,
  "attended_on" date,
  "completed_on" date,
  "result_context" text,
  "renewal_basis" text,
  "engagement_id" uuid NOT NULL,
  "evidence_version_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_77c092e17b5db08d29_ck" PRIMARY KEY ("id")
);

ALTER TABLE "workforce"."training_records" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "workforce"."training_records" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "workforce"."training_records" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "workforce"."pay_input_versions" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "period_from" date NOT NULL,
  "period_until" date NOT NULL,
  "input_kind" text NOT NULL,
  "amount" numeric(24,6) NOT NULL,
  "currency_code" text NOT NULL,
  "calculation_basis" text,
  "engagement_id" uuid NOT NULL,
  "effect_version_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "input_kind_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_055625be7f3641477f_ck" PRIMARY KEY ("id")
);

ALTER TABLE "workforce"."pay_input_versions" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "workforce"."pay_input_versions" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "workforce"."pay_input_versions" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "workforce"."pay_settlements" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "instructed_at" timestamptz(6),
  "amount" numeric(24,6) NOT NULL,
  "currency_code" text NOT NULL,
  "confirmed_at" timestamptz(6),
  "payment_reference" text,
  "pay_input_id" uuid NOT NULL,
  "movement_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_c5ff20903049eee8c6_ck" PRIMARY KEY ("id")
);

ALTER TABLE "workforce"."pay_settlements" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "workforce"."pay_settlements" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "workforce"."pay_settlements" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "workforce"."exit_cases" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "effective_exit_on" date NOT NULL,
  "exit_basis" text NOT NULL,
  "clearance_context" text,
  "completed_at" timestamptz(6),
  "engagement_id" uuid NOT NULL,
  "work_item_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_4e479081200fc2794c_ck" PRIMARY KEY ("id")
);

ALTER TABLE "workforce"."exit_cases" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "workforce"."exit_cases" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "workforce"."exit_cases" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "support"."service_requests" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "request_kind" text NOT NULL,
  "requested_at" timestamptz(6),
  "accepted_at" timestamptz(6),
  "completed_at" timestamptz(6),
  "requested_scope" text NOT NULL,
  "result_context" text,
  "site_id" uuid NOT NULL,
  "location_id" uuid,
  "work_item_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "request_kind_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_e8be9c678e69a23bf5_ck" PRIMARY KEY ("id")
);

ALTER TABLE "support"."service_requests" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "support"."service_requests" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "support"."service_requests" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "support"."utility_events" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "utility_kind" text NOT NULL,
  "event_kind" text NOT NULL,
  "occurred_at" timestamptz(6),
  "measured_value" numeric(30,10),
  "unit_text" text,
  "restoration_context" text,
  "service_request_id" uuid NOT NULL,
  "evidence_version_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "utility_kind_version_id" uuid NOT NULL,
  "event_kind_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_ac42ed4cff0cd99ff2_ck" PRIMARY KEY ("id")
);

ALTER TABLE "support"."utility_events" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "support"."utility_events" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "support"."utility_events" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "support"."cleaning_events" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "cleaning_purpose" text NOT NULL,
  "started_at" timestamptz(6),
  "completed_at" timestamptz(6),
  "checked_at" timestamptz(6),
  "check_result" text,
  "service_request_id" uuid NOT NULL,
  "location_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_856bb120e32d80b2b7_ck" PRIMARY KEY ("id")
);

ALTER TABLE "support"."cleaning_events" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "support"."cleaning_events" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "support"."cleaning_events" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "support"."linen_movements" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "item_kind" text NOT NULL,
  "quantity" numeric(24,8) NOT NULL,
  "unit_code" text NOT NULL,
  "occurred_at" timestamptz(6),
  "from_custody" text NOT NULL,
  "to_custody" text NOT NULL,
  "condition_context" text,
  "service_request_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "item_kind_version_id" uuid NOT NULL,
  "unit_code_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_afd77871bbe27c734c_ck" PRIMARY KEY ("id")
);

ALTER TABLE "support"."linen_movements" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "support"."linen_movements" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "support"."linen_movements" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "support"."diet_instructions" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "instructed_at" timestamptz(6),
  "effective_from" date,
  "effective_until" date,
  "instruction_text" text NOT NULL,
  "source_context" text,
  "stay_id" uuid NOT NULL,
  "evidence_version_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_3d0e580058f9517cfd_ck" PRIMARY KEY ("id")
);

ALTER TABLE "support"."diet_instructions" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "support"."diet_instructions" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "support"."diet_instructions" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "support"."meal_fulfilments" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "meal_context" text NOT NULL,
  "intended_at" timestamptz(6),
  "supplied_at" timestamptz(6),
  "quantity" numeric(24,8) NOT NULL,
  "unit_text" text NOT NULL,
  "exception_note" text,
  "diet_instruction_id" uuid,
  "service_request_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_710407e7d48f0ec968_ck" PRIMARY KEY ("id")
);

ALTER TABLE "support"."meal_fulfilments" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "support"."meal_fulfilments" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "support"."meal_fulfilments" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "support"."waste_movements" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "source_category" text NOT NULL,
  "quantity" numeric(24,8) NOT NULL,
  "unit_code" text NOT NULL,
  "occurred_at" timestamptz(6),
  "from_custodian" text,
  "to_custodian" text,
  "container_reference" text,
  "site_id" uuid NOT NULL,
  "evidence_version_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "unit_code_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_71a682589f524cb2bd_ck" PRIMARY KEY ("id")
);

ALTER TABLE "support"."waste_movements" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "support"."waste_movements" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "support"."waste_movements" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "support"."waste_disposal_evidence" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "record_purpose" text NOT NULL,
  "source_manifest_reference" text,
  "reported_at" timestamptz(6),
  "reported_scope" text,
  "movement_id" uuid NOT NULL,
  "evidence_version_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_d69db5c15ff5cd12da_ck" PRIMARY KEY ("id")
);

ALTER TABLE "support"."waste_disposal_evidence" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "support"."waste_disposal_evidence" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "support"."waste_disposal_evidence" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "support"."incidents" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "occurred_at" timestamptz(6),
  "reported_at" timestamptz(6),
  "incident_kind" text NOT NULL,
  "description_text" text NOT NULL,
  "sensitivity_context" text NOT NULL,
  "context_reference_id" uuid,
  "evidence_version_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "incident_kind_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_601ae3456110f0b5ac_ck" PRIMARY KEY ("id")
);

ALTER TABLE "support"."incidents" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "support"."incidents" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "support"."incidents" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "support"."grievances" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "received_at" timestamptz(6),
  "complaint_purpose" text NOT NULL,
  "complainant_context" text NOT NULL,
  "response_due_at" timestamptz(6),
  "response_context" text,
  "context_reference_id" uuid,
  "conversation_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_813450b9c5c24a5fef_ck" PRIMARY KEY ("id")
);

ALTER TABLE "support"."grievances" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "support"."grievances" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "support"."grievances" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "support"."investigations" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "opened_at" timestamptz(6),
  "review_scope" text NOT NULL,
  "recorded_findings" text,
  "completed_at" timestamptz(6),
  "incident_id" uuid,
  "grievance_id" uuid,
  "evidence_version_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_0ad2620980a3c46567_ck" PRIMARY KEY ("id")
);

ALTER TABLE "support"."investigations" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "support"."investigations" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "support"."investigations" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "support"."improvement_actions" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "action_purpose" text NOT NULL,
  "accepted_at" timestamptz(6),
  "due_at" timestamptz(6),
  "completed_at" timestamptz(6),
  "effectiveness_reviewed_at" timestamptz(6),
  "outcome_context" text,
  "investigation_id" uuid NOT NULL,
  "work_item_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_ccbd30723ca60e9a9e_ck" PRIMARY KEY ("id")
);

ALTER TABLE "support"."improvement_actions" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "support"."improvement_actions" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "support"."improvement_actions" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "records"."upload_sessions" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "initiated_at" timestamptz(6) NOT NULL,
  "expires_at" timestamptz(6) NOT NULL,
  "declared_media_type" text NOT NULL,
  "declared_size" bigint NOT NULL,
  "upload_state" text NOT NULL,
  "actor_id" uuid NOT NULL,
  "context_reference_id" uuid NOT NULL,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "upload_state_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  "upload_policy_revision" text NOT NULL,
  "upload_policy_version_id" uuid NOT NULL,
  "purpose_code" text NOT NULL,
  "purpose_code_version_id" uuid NOT NULL,
  "display_filename" text NOT NULL,
  "max_byte_length" bigint NOT NULL,
  "allowed_media_types" text[] NOT NULL,
  "received_byte_length" bigint NOT NULL,
  "last_activity_at" timestamptz(6) NOT NULL,
  "provider_upload_reference" text,
  "completion_digest" bytea,
  CONSTRAINT "p_0edfabb786c6190f95_ck" PRIMARY KEY ("id")
);

ALTER TABLE "records"."upload_sessions" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "records"."upload_sessions" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "records"."upload_sessions" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "records"."file_objects" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "storage_bucket" text NOT NULL,
  "storage_object_key" text NOT NULL,
  "byte_length" bigint NOT NULL,
  "media_type" text NOT NULL,
  "content_hash" bytea NOT NULL,
  "stored_at" timestamptz(6) NOT NULL,
  "lifecycle_state" text NOT NULL,
  "upload_session_id" uuid NOT NULL,
  "storage_version_reference" text NOT NULL,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "lifecycle_state_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  "display_filename" text NOT NULL,
  CONSTRAINT "p_85206512a2fe22e07d_ck" PRIMARY KEY ("id")
);

ALTER TABLE "records"."file_objects" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "records"."file_objects" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "records"."file_objects" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "records"."file_checks" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "check_kind" text NOT NULL,
  "checked_at" timestamptz(6) NOT NULL,
  "result_code" text NOT NULL,
  "engine_version" text NOT NULL,
  "failure_context" text,
  "file_object_id" uuid NOT NULL,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "check_kind_version_id" uuid NOT NULL,
  "result_code_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  "check_policy_revision" text NOT NULL,
  "completed_at" timestamptz(6),
  "safe_failure_code" text,
  CONSTRAINT "p_21acb465ccb72920a2_ck" PRIMARY KEY ("id")
);

ALTER TABLE "records"."file_checks" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "records"."file_checks" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "records"."file_checks" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "records"."evidence_file_links" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "representation_purpose" text NOT NULL,
  "linked_at" timestamptz(6),
  "evidence_version_id" uuid NOT NULL,
  "file_object_id" uuid NOT NULL,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_7c4efc75f3b35ac292_ck" PRIMARY KEY ("id")
);

ALTER TABLE "records"."evidence_file_links" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "records"."evidence_file_links" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "records"."evidence_file_links" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "records"."rendition_links" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "transform_purpose" text NOT NULL,
  "generated_at" timestamptz(6),
  "generator_version" text NOT NULL,
  "derivation_context" text,
  "source_file_id" uuid NOT NULL,
  "derived_file_id" uuid NOT NULL,
  "evidence_version_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_be7c9ccec3c4ff9c42_ck" PRIMARY KEY ("id")
);

ALTER TABLE "records"."rendition_links" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "records"."rendition_links" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "records"."rendition_links" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "records"."retention_rules" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "rule_purpose" text NOT NULL,
  "effective_from" date,
  "effective_until" date,
  "timing_basis" text NOT NULL,
  "source_duration_text" text NOT NULL,
  "evidence_version_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_b6c21fb07dddc90d28_ck" PRIMARY KEY ("id")
);

ALTER TABLE "records"."retention_rules" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "records"."retention_rules" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "records"."retention_rules" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "records"."record_holds" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "hold_purpose" text NOT NULL,
  "imposed_at" timestamptz(6) NOT NULL,
  "released_at" timestamptz(6),
  "basis_context" text,
  "context_reference_id" uuid NOT NULL,
  "evidence_version_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_0e170a577a42f155a9_ck" PRIMARY KEY ("id")
);

ALTER TABLE "records"."record_holds" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "records"."record_holds" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "records"."record_holds" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "records"."disposition_events" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "disposition_kind" text NOT NULL,
  "proposed_at" timestamptz(6),
  "approved_at" timestamptz(6),
  "executed_at" timestamptz(6),
  "result_context" text,
  "context_reference_id" uuid NOT NULL,
  "rule_id" uuid,
  "authority_request_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "disposition_kind_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_fa08f13aeee6689951_ck" PRIMARY KEY ("id")
);

ALTER TABLE "records"."disposition_events" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "records"."disposition_events" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "records"."disposition_events" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "records"."consent_decisions" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "consent_purpose" text NOT NULL,
  "decision_kind" text NOT NULL,
  "recorded_at" timestamptz(6),
  "effective_from" date,
  "effective_until" date,
  "subject_capacity_context" text NOT NULL,
  "patient_record_id" uuid NOT NULL,
  "care_decision_id" uuid,
  "evidence_version_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "decision_kind_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_7e7f8e8498be00c85c_ck" PRIMARY KEY ("id")
);

ALTER TABLE "records"."consent_decisions" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "records"."consent_decisions" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "records"."consent_decisions" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "records"."redaction_versions" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "redaction_purpose" text NOT NULL,
  "prepared_at" timestamptz(6),
  "reviewed_at" timestamptz(6),
  "excluded_portions_context" text,
  "source_evidence_id" uuid NOT NULL,
  "redacted_evidence_id" uuid NOT NULL,
  "disclosure_request_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_7bd30cae290c8ad75c_ck" PRIMARY KEY ("id")
);

ALTER TABLE "records"."redaction_versions" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "records"."redaction_versions" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "records"."redaction_versions" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "records"."external_receipts" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "received_at" timestamptz(6),
  "sender_context" text NOT NULL,
  "source_reference" text,
  "recipient_context" text,
  "receipt_purpose" text NOT NULL,
  "patient_record_id" uuid,
  "evidence_version_id" uuid NOT NULL,
  "source_association_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_5dea038a47e3fd1d5b_ck" PRIMARY KEY ("id")
);

ALTER TABLE "records"."external_receipts" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "records"."external_receipts" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "records"."external_receipts" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "integration"."connections" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "connection_kind" text NOT NULL,
  "external_issuer" text NOT NULL,
  "environment_label" text NOT NULL,
  "secret_reference" text,
  "active_from" date,
  "active_until" date,
  "party_id" uuid NOT NULL,
  "agreement_version_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "connection_kind_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_6385f54a85d2f4c10b_ck" PRIMARY KEY ("id")
);

ALTER TABLE "integration"."connections" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "integration"."connections" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "integration"."connections" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "integration"."operation_attempts" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "attempt_number" bigint NOT NULL,
  "started_at" timestamptz(6) NOT NULL,
  "ended_at" timestamptz(6),
  "request_digest" bytea NOT NULL,
  "response_digest" bytea,
  "delivery_state" text NOT NULL,
  "uncertainty_context" text,
  "operation_id" uuid NOT NULL,
  "connection_id" uuid,
  "lease_owner" uuid,
  "lease_token" uuid,
  "lease_expires_at" timestamptz(6),
  "next_attempt_at" timestamptz(6),
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "delivery_state_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  "provider_request_reference" text,
  "acknowledged_byte_length" bigint,
  CONSTRAINT "p_6ab84fc32fbc30e451_ck" PRIMARY KEY ("id")
);

ALTER TABLE "integration"."operation_attempts" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "integration"."operation_attempts" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "integration"."operation_attempts" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "integration"."outbox_items" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "event_kind" text NOT NULL,
  "payload_reference" text NOT NULL,
  "payload_digest" bytea NOT NULL,
  "queued_at" timestamptz(6) NOT NULL,
  "not_before_at" timestamptz(6),
  "delivery_state" text NOT NULL,
  "operation_id" uuid NOT NULL,
  "context_reference_id" uuid,
  "connection_id" uuid NOT NULL,
  "lease_owner" uuid,
  "lease_token" uuid,
  "lease_expires_at" timestamptz(6),
  "next_attempt_at" timestamptz(6),
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "event_kind_version_id" uuid NOT NULL,
  "delivery_state_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_89bea41ad93e50cb53_ck" PRIMARY KEY ("id")
);

ALTER TABLE "integration"."outbox_items" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "integration"."outbox_items" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "integration"."outbox_items" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "integration"."inbox_receipts" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "external_message_id" text,
  "received_at" timestamptz(6) NOT NULL,
  "payload_digest" bytea NOT NULL,
  "processing_state" text NOT NULL,
  "connection_id" uuid NOT NULL,
  "evidence_version_id" uuid,
  "replay_key" text NOT NULL,
  "replay_basis" text NOT NULL,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "processing_state_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_cdabc63d3d6ca645bd_ck" PRIMARY KEY ("id")
);

ALTER TABLE "integration"."inbox_receipts" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "integration"."inbox_receipts" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "integration"."inbox_receipts" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "integration"."reconciliation_cases" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "opened_at" timestamptz(6),
  "reconciliation_purpose" text NOT NULL,
  "external_reference" text,
  "finding_context" text,
  "resolution_context" text,
  "resolved_at" timestamptz(6),
  "attempt_id" uuid NOT NULL,
  "work_item_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_b8f63ded22430d503c_ck" PRIMARY KEY ("id")
);

ALTER TABLE "integration"."reconciliation_cases" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "integration"."reconciliation_cases" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "integration"."reconciliation_cases" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "integration"."mapping_versions" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "source_format" text NOT NULL,
  "source_version" text NOT NULL,
  "effective_from" date,
  "effective_until" date,
  "mapping_purpose" text NOT NULL,
  "connection_id" uuid NOT NULL,
  "evidence_version_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_74fa66cb15e950c9bf_ck" PRIMARY KEY ("id")
);

ALTER TABLE "integration"."mapping_versions" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "integration"."mapping_versions" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "integration"."mapping_versions" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "integration"."intake_batches" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "received_at" timestamptz(6) NOT NULL,
  "source_batch_reference" text,
  "digest" bytea NOT NULL,
  "processing_state" text NOT NULL,
  "source_control_total" numeric(24,8),
  "mapping_version_id" uuid NOT NULL,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "processing_state_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_f5bb2d0ee319fbd936_ck" PRIMARY KEY ("id")
);

ALTER TABLE "integration"."intake_batches" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "integration"."intake_batches" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "integration"."intake_batches" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "integration"."intake_items" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "source_row_reference" text NOT NULL,
  "source_digest" bytea NOT NULL,
  "validation_result" text NOT NULL,
  "error_context" text,
  "accepted_at" timestamptz(6),
  "batch_id" uuid NOT NULL,
  "context_reference_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_2a31df591ede1e6035_ck" PRIMARY KEY ("id")
);

ALTER TABLE "integration"."intake_items" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "integration"."intake_items" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "integration"."intake_items" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "workflow"."definition_versions" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "domain_kind" text NOT NULL,
  "effective_from" date,
  "effective_until" date,
  "configuration_purpose" text NOT NULL,
  "published_at" timestamptz(6),
  "code_set_version_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "domain_kind_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_4cdaa85be913adde26_ck" PRIMARY KEY ("id")
);

ALTER TABLE "workflow"."definition_versions" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "workflow"."definition_versions" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "workflow"."definition_versions" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "workflow"."transition_rules" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "action_code" text NOT NULL,
  "from_state_code" text NOT NULL,
  "to_state_code" text NOT NULL,
  "reason_requirement" text,
  "outcome_requirement" text,
  "guard_contract" text NOT NULL,
  "definition_version_id" uuid NOT NULL,
  "capability_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "action_code_version_id" uuid NOT NULL,
  "from_state_code_version_id" uuid NOT NULL,
  "to_state_code_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  CONSTRAINT "p_fab9ea5e4a7177e2b4_ck" PRIMARY KEY ("id")
);

ALTER TABLE "workflow"."transition_rules" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "workflow"."transition_rules" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "workflow"."transition_rules" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "workflow"."state_events" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "occurred_at" timestamptz(6) NOT NULL,
  "prior_state" text,
  "next_state" text NOT NULL,
  "reason_code" text,
  "outcome_code" text,
  "owner_queue_code" text,
  "action_code" text NOT NULL,
  "context_reference_id" uuid NOT NULL,
  "definition_version_id" uuid NOT NULL,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "prior_state_version_id" uuid,
  "next_state_version_id" uuid NOT NULL,
  "reason_code_version_id" uuid,
  "outcome_code_version_id" uuid,
  "owner_queue_code_version_id" uuid,
  "action_code_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_51b7e75e1b37116ea4_ck" PRIMARY KEY ("id")
);

ALTER TABLE "workflow"."state_events" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "workflow"."state_events" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "workflow"."state_events" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "workflow"."external_status_observations" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "observed_at" timestamptz(6) NOT NULL,
  "source_status_code" text NOT NULL,
  "source_description" text,
  "source_reported_at" timestamptz(6),
  "source_reference" text,
  "context_reference_id" uuid NOT NULL,
  "evidence_version_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_b3aa5e088d5e044ce3_ck" PRIMARY KEY ("id")
);

ALTER TABLE "workflow"."external_status_observations" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "workflow"."external_status_observations" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "workflow"."external_status_observations" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "reference"."terminology_releases" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "system_uri" text NOT NULL,
  "publisher" text NOT NULL,
  "release_label" text NOT NULL,
  "released_on" date,
  "effective_from" date,
  "effective_until" date,
  "licence_basis" text NOT NULL,
  "import_digest" bytea NOT NULL,
  "evidence_version_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_02ffece792d031be43_ck" PRIMARY KEY ("id")
);

ALTER TABLE "reference"."terminology_releases" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "reference"."terminology_releases" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "reference"."terminology_releases" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "reference"."terminology_concepts" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "source_code" text NOT NULL,
  "concept_kind" text NOT NULL,
  "preferred_display" text NOT NULL,
  "active_from" date,
  "active_until" date,
  "source_status" text,
  "release_id" uuid NOT NULL,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "concept_kind_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_194beb78626ceb55e1_ck" PRIMARY KEY ("id")
);

ALTER TABLE "reference"."terminology_concepts" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "reference"."terminology_concepts" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "reference"."terminology_concepts" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "reference"."concept_designations" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "language_tag" text NOT NULL,
  "designation_kind" text NOT NULL,
  "display_text" text NOT NULL,
  "source_context" text,
  "concept_id" uuid NOT NULL,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "designation_kind_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  CONSTRAINT "p_dfd1632f1d086db56f_ck" PRIMARY KEY ("id")
);

ALTER TABLE "reference"."concept_designations" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "reference"."concept_designations" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "reference"."concept_designations" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "reference"."concept_relations" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "relation_kind" text NOT NULL,
  "source_equivalence" text,
  "effective_from" date,
  "effective_until" date,
  "mapping_basis" text NOT NULL,
  "source_concept_id" uuid NOT NULL,
  "target_concept_id" uuid NOT NULL,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "relation_kind_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_c535a55f3d9c3eb167_ck" PRIMARY KEY ("id")
);

ALTER TABLE "reference"."concept_relations" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "reference"."concept_relations" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "reference"."concept_relations" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "applications"."channel_memberships" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "channel_kind" text NOT NULL,
  "joined_at" timestamptz(6),
  "ended_at" timestamptz(6),
  "accepted_purpose" text NOT NULL,
  "actor_id" uuid NOT NULL,
  "account_id" uuid,
  "representation_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "channel_kind_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_6c96f97e8af9098977_ck" PRIMARY KEY ("id")
);

ALTER TABLE "applications"."channel_memberships" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "applications"."channel_memberships" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "applications"."channel_memberships" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "applications"."preference_versions" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "page_key" text NOT NULL,
  "preference_kind" text NOT NULL,
  "page_size" bigint NOT NULL,
  "sort_context" jsonb,
  "column_visibility" jsonb,
  "grouping_context" jsonb,
  "filter_context" jsonb,
  "updated_context" text,
  "actor_id" uuid NOT NULL,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "preference_kind_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  CONSTRAINT "p_a362564207b94cef7c_ck" PRIMARY KEY ("id")
);

ALTER TABLE "applications"."preference_versions" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "applications"."preference_versions" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "applications"."preference_versions" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "applications"."saved_views" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "view_name" text NOT NULL,
  "page_key" text NOT NULL,
  "filter_definition" jsonb NOT NULL,
  "owner_kind" text NOT NULL,
  "sharing_scope" text NOT NULL,
  "version_label" text,
  "actor_id" uuid NOT NULL,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "owner_kind_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  CONSTRAINT "p_de5fa0540849c6f7ec_ck" PRIMARY KEY ("id")
);

ALTER TABLE "applications"."saved_views" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "applications"."saved_views" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "applications"."saved_views" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "applications"."public_content_versions" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "content_kind" text NOT NULL,
  "title" text NOT NULL,
  "body_text" text,
  "language_tag" text NOT NULL,
  "published_at" timestamptz(6),
  "withdrawn_at" timestamptz(6),
  "facility_id" uuid NOT NULL,
  "previous_version_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "content_kind_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_58b1696e9afc92529c_ck" PRIMARY KEY ("id")
);

ALTER TABLE "applications"."public_content_versions" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "applications"."public_content_versions" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "applications"."public_content_versions" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "applications"."public_enquiries" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "received_at" timestamptz(6),
  "enquiry_purpose" text NOT NULL,
  "sender_context" text NOT NULL,
  "contact_preference" text,
  "response_context" text,
  "facility_id" uuid NOT NULL,
  "conversation_id" uuid,
  "appointment_request_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_96c2d679499e78f1c3_ck" PRIMARY KEY ("id")
);

ALTER TABLE "applications"."public_enquiries" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "applications"."public_enquiries" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "applications"."public_enquiries" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "applications"."support_cases" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "opened_at" timestamptz(6),
  "support_purpose" text NOT NULL,
  "diagnostic_context" text,
  "closed_at" timestamptz(6),
  "account_id" uuid NOT NULL,
  "support_session_id" uuid,
  "work_item_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_1da7d3f1d2990dbd0e_ck" PRIMARY KEY ("id")
);

ALTER TABLE "applications"."support_cases" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "applications"."support_cases" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "applications"."support_cases" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "applications"."software_adoption_records" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "record_kind" text NOT NULL,
  "observed_at" timestamptz(6),
  "scope_context" text NOT NULL,
  "expected_control_total" numeric(24,8),
  "actual_control_total" numeric(24,8),
  "unresolved_context" text,
  "account_id" uuid NOT NULL,
  "evidence_version_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_kind_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_68894d4fb48f4dfae0_ck" PRIMARY KEY ("id")
);

ALTER TABLE "applications"."software_adoption_records" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "applications"."software_adoption_records" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "applications"."software_adoption_records" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "communication"."template_versions" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "purpose_code" text NOT NULL,
  "channel_kind" text NOT NULL,
  "language_tag" text NOT NULL,
  "subject_template" text,
  "body_template" text NOT NULL,
  "effective_from" date,
  "effective_until" date,
  "previous_version_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "purpose_code_version_id" uuid NOT NULL,
  "channel_kind_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_8a1e2b0ac4e1460266_ck" PRIMARY KEY ("id")
);

ALTER TABLE "communication"."template_versions" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "communication"."template_versions" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "communication"."template_versions" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "communication"."notification_intents" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "communication_purpose" text NOT NULL,
  "prepared_at" timestamptz(6),
  "recipient_context" text NOT NULL,
  "selected_scope" text NOT NULL,
  "scheduled_at" timestamptz(6),
  "template_version_id" uuid NOT NULL,
  "context_reference_id" uuid NOT NULL,
  "disclosure_request_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_c7f77c7a8163d87579_ck" PRIMARY KEY ("id")
);

ALTER TABLE "communication"."notification_intents" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "communication"."notification_intents" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "communication"."notification_intents" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "communication"."delivery_attempts" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "attempted_at" timestamptz(6) NOT NULL,
  "delivered_at" timestamptz(6),
  "acknowledged_at" timestamptz(6),
  "delivery_state" text NOT NULL,
  "error_context" text,
  "source_message_reference" text,
  "intent_id" uuid NOT NULL,
  "operation_attempt_id" uuid NOT NULL,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "delivery_state_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_4f051d3dc93d149244_ck" PRIMARY KEY ("id")
);

ALTER TABLE "communication"."delivery_attempts" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "communication"."delivery_attempts" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "communication"."delivery_attempts" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "analytics"."metric_definition_versions" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "metric_key" text NOT NULL,
  "numerator_definition" text NOT NULL,
  "denominator_definition" text NOT NULL,
  "date_basis" text NOT NULL,
  "exclusion_policy" text NOT NULL,
  "freshness_policy" text NOT NULL,
  "definition_version" text NOT NULL,
  "evidence_version_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  CONSTRAINT "p_5c39c7114df2d9f44b_ck" PRIMARY KEY ("id")
);

ALTER TABLE "analytics"."metric_definition_versions" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "analytics"."metric_definition_versions" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "analytics"."metric_definition_versions" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "analytics"."report_definition_versions" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "report_key" text NOT NULL,
  "population_contract" text NOT NULL,
  "parameters_contract" jsonb NOT NULL,
  "permitted_projection" jsonb NOT NULL,
  "drilldown_contract" jsonb NOT NULL,
  "previous_version_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  CONSTRAINT "p_c47f48bc50e9da7800_ck" PRIMARY KEY ("id")
);

ALTER TABLE "analytics"."report_definition_versions" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "analytics"."report_definition_versions" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "analytics"."report_definition_versions" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "analytics"."report_runs" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "started_at" timestamptz(6) NOT NULL,
  "completed_at" timestamptz(6),
  "as_of_at" timestamptz(6) NOT NULL,
  "parameters_digest" bytea NOT NULL,
  "scope_snapshot" jsonb NOT NULL,
  "source_watermarks" jsonb NOT NULL,
  "completeness_context" text NOT NULL,
  "definition_version_id" uuid NOT NULL,
  "actor_id" uuid NOT NULL,
  "projection_version_id" uuid NOT NULL,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_c4f690bafe81574d8e_ck" PRIMARY KEY ("id")
);

ALTER TABLE "analytics"."report_runs" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "analytics"."report_runs" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "analytics"."report_runs" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "analytics"."metric_observations" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "window_start" timestamptz(6) NOT NULL,
  "window_end" timestamptz(6) NOT NULL,
  "dimension_context" jsonb NOT NULL,
  "numerator" numeric(24,8),
  "denominator" numeric(24,8),
  "measured_value" numeric(30,10),
  "missingness_context" text NOT NULL,
  "run_id" uuid NOT NULL,
  "metric_version_id" uuid NOT NULL,
  "currency_code" text,
  "unit_code" text,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "unit_code_version_id" uuid,
  "source_timing_text" text,
  CONSTRAINT "p_eedf262b22394ab47f_ck" PRIMARY KEY ("id")
);

ALTER TABLE "analytics"."metric_observations" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "analytics"."metric_observations" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "analytics"."metric_observations" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "analytics"."export_deliveries" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "prepared_at" timestamptz(6) NOT NULL,
  "expires_at" timestamptz(6) NOT NULL,
  "delivered_at" timestamptz(6),
  "recipient_context" text NOT NULL,
  "selection_digest" bytea NOT NULL,
  "report_run_id" uuid NOT NULL,
  "evidence_version_id" uuid NOT NULL,
  "disclosure_request_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_dbd86aa2c00c5ff5cc_ck" PRIMARY KEY ("id")
);

ALTER TABLE "analytics"."export_deliveries" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "analytics"."export_deliveries" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "analytics"."export_deliveries" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "analytics"."insight_reviews" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "hypothesis_text" text NOT NULL,
  "reviewed_at" timestamptz(6),
  "confidence_context" text,
  "decision_context" text NOT NULL,
  "followup_measurement_basis" text,
  "report_run_id" uuid NOT NULL,
  "work_item_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_3edd50d430e32a947c_ck" PRIMARY KEY ("id")
);

ALTER TABLE "analytics"."insight_reviews" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "analytics"."insight_reviews" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "analytics"."insight_reviews" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "automation"."definition_versions" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "automation_kind" text NOT NULL,
  "version_label" text NOT NULL,
  "permitted_actions" jsonb NOT NULL,
  "input_contract" jsonb NOT NULL,
  "fallback_contract" text NOT NULL,
  "effective_from" date,
  "effective_until" date,
  "capability_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "automation_kind_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_1fb651c9c3cc0922e5_ck" PRIMARY KEY ("id")
);

ALTER TABLE "automation"."definition_versions" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "automation"."definition_versions" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "automation"."definition_versions" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "automation"."runs" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "started_at" timestamptz(6) NOT NULL,
  "ended_at" timestamptz(6),
  "run_state" text NOT NULL,
  "failure_context" text,
  "cost_amount" numeric(24,6),
  "cost_currency" text,
  "definition_version_id" uuid NOT NULL,
  "operation_id" uuid NOT NULL,
  "context_reference_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "run_state_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_6b603692f828267d3b_ck" PRIMARY KEY ("id")
);

ALTER TABLE "automation"."runs" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "automation"."runs" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "automation"."runs" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "automation"."step_attempts" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "step_key" text NOT NULL,
  "started_at" timestamptz(6) NOT NULL,
  "ended_at" timestamptz(6),
  "result_kind" text NOT NULL,
  "request_digest" bytea,
  "response_digest" bytea,
  "tool_version" text NOT NULL,
  "error_context" text,
  "run_id" uuid NOT NULL,
  "operation_attempt_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "result_kind_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_a690c52499e9e5f7b7_ck" PRIMARY KEY ("id")
);

ALTER TABLE "automation"."step_attempts" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "automation"."step_attempts" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "automation"."step_attempts" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "automation"."knowledge_versions" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "knowledge_kind" text NOT NULL,
  "title" text NOT NULL,
  "content_text" text NOT NULL,
  "valid_from" date,
  "valid_until" date,
  "source_scope" text NOT NULL,
  "review_state" text NOT NULL,
  "evidence_version_id" uuid,
  "previous_version_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "knowledge_kind_version_id" uuid NOT NULL,
  "review_state_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_346effa468c6d1653b_ck" PRIMARY KEY ("id")
);

ALTER TABLE "automation"."knowledge_versions" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "automation"."knowledge_versions" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "automation"."knowledge_versions" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "automation"."knowledge_source_links" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "source_anchor" text NOT NULL,
  "support_kind" text NOT NULL,
  "captured_at" timestamptz(6),
  "limitation_context" text,
  "knowledge_version_id" uuid NOT NULL,
  "evidence_version_id" uuid NOT NULL,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "support_kind_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_c5bc7c2c6943da0557_ck" PRIMARY KEY ("id")
);

ALTER TABLE "automation"."knowledge_source_links" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "automation"."knowledge_source_links" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "automation"."knowledge_source_links" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "automation"."input_selections" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "selected_portion" text NOT NULL,
  "purpose_basis" text NOT NULL,
  "input_digest" bytea NOT NULL,
  "run_id" uuid NOT NULL,
  "evidence_version_id" uuid,
  "knowledge_version_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  CONSTRAINT "p_ab6e3bdd1e3a4560b2_ck" PRIMARY KEY ("id")
);

ALTER TABLE "automation"."input_selections" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "automation"."input_selections" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "automation"."input_selections" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "automation"."model_invocations" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "model_identifier" text NOT NULL,
  "prompt_version" text NOT NULL,
  "input_digest" bytea NOT NULL,
  "output_digest" bytea,
  "started_at" timestamptz(6) NOT NULL,
  "ended_at" timestamptz(6),
  "token_counts" jsonb,
  "cost_context" text,
  "run_id" uuid NOT NULL,
  "evidence_version_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_f1f645c693e0934696_ck" PRIMARY KEY ("id")
);

ALTER TABLE "automation"."model_invocations" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "automation"."model_invocations" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "automation"."model_invocations" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "automation"."evaluations" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "task_kind" text NOT NULL,
  "baseline_context" text NOT NULL,
  "measured_error" numeric(24,8),
  "measured_review_time" numeric(24,8),
  "correction_cost_context" text,
  "evaluated_at" timestamptz(6),
  "outcome_context" text NOT NULL,
  "definition_version_id" uuid NOT NULL,
  "evidence_version_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "task_kind_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_420319018f76200457_ck" PRIMARY KEY ("id")
);

ALTER TABLE "automation"."evaluations" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "automation"."evaluations" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "automation"."evaluations" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "automation"."proposal_reviews" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "reviewed_at" timestamptz(6),
  "decision_code" text NOT NULL,
  "proposed_effect_digest" bytea NOT NULL,
  "rationale_text" text NOT NULL,
  "run_id" uuid NOT NULL,
  "authority_request_id" uuid NOT NULL,
  "effect_reference_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "decision_code_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_dd4c1dcae86c06ba9d_ck" PRIMARY KEY ("id")
);

ALTER TABLE "automation"."proposal_reviews" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "automation"."proposal_reviews" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "automation"."proposal_reviews" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "commercial"."product_entitlement_versions" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "product_key" text NOT NULL,
  "feature_scope" text,
  "effective_from" date,
  "effective_until" date,
  "entitlement_basis" text,
  "agreement_version_id" uuid NOT NULL,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_921739fabc113938b6_ck" PRIMARY KEY ("id")
);

ALTER TABLE "commercial"."product_entitlement_versions" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "commercial"."product_entitlement_versions" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "commercial"."product_entitlement_versions" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "commercial"."company_invoice_versions" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "invoice_number" text NOT NULL,
  "issued_on" date,
  "due_on" date,
  "amount" numeric(24,6),
  "currency_code" text NOT NULL,
  "tax_basis" text,
  "source_terms" text,
  "account_id" uuid NOT NULL,
  "agreement_version_id" uuid,
  "previous_invoice_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_57d453fda2530e9a1c_ck" PRIMARY KEY ("id")
);

ALTER TABLE "commercial"."company_invoice_versions" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "commercial"."company_invoice_versions" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "commercial"."company_invoice_versions" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "commercial"."company_invoice_items" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "service_description" text NOT NULL,
  "quantity" numeric(24,8),
  "quantity_unit" text,
  "unit_price" numeric(24,6),
  "currency_code" text,
  "line_amount" numeric(24,6),
  "invoice_id" uuid NOT NULL,
  "agreement_service_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  CONSTRAINT "p_ba08d9aabb96d25a86_ck" PRIMARY KEY ("id")
);

ALTER TABLE "commercial"."company_invoice_items" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "commercial"."company_invoice_items" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "commercial"."company_invoice_items" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "commercial"."company_payment_allocations" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "allocated_at" timestamptz(6),
  "amount" numeric(24,6) NOT NULL,
  "currency_code" text NOT NULL,
  "allocation_basis" text,
  "invoice_id" uuid NOT NULL,
  "movement_evidence_id" uuid NOT NULL,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "authority_period_id" uuid,
  "source_event_key" text,
  "journal_entry_id" uuid,
  "source_timing_text" text,
  CONSTRAINT "p_690a9fed976c86e7a1_ck" PRIMARY KEY ("id")
);

ALTER TABLE "commercial"."company_payment_allocations" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "commercial"."company_payment_allocations" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "commercial"."company_payment_allocations" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "supply"."sterile_set_items" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "quantity" numeric(24,8) NOT NULL,
  "unit_code" text NOT NULL,
  "included_from" text,
  "removed_at" timestamptz(6),
  "source_item_context" text,
  "set_id" uuid NOT NULL,
  "device_unit_id" uuid,
  "product_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "unit_code_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_6ee61615e9e02ace3e_ck" PRIMARY KEY ("id")
);

ALTER TABLE "supply"."sterile_set_items" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "supply"."sterile_set_items" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "supply"."sterile_set_items" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "supply"."purchase_request_items" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "requested_quantity" numeric(24,8),
  "unit_code" text,
  "needed_by" text,
  "requested_description" text NOT NULL,
  "request_id" uuid NOT NULL,
  "product_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "unit_code_version_id" uuid,
  "record_origin_code_version_id" uuid NOT NULL,
  CONSTRAINT "p_84c0a327eb52fac774_ck" PRIMARY KEY ("id")
);

ALTER TABLE "supply"."purchase_request_items" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "supply"."purchase_request_items" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "supply"."purchase_request_items" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "finance"."supplier_payment_allocations" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "amount" numeric(24,6) NOT NULL,
  "currency_code" text NOT NULL,
  "allocated_at" timestamptz(6),
  "allocation_basis" text,
  "reversal_context" text,
  "invoice_id" uuid NOT NULL,
  "movement_evidence_id" uuid NOT NULL,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "authority_period_id" uuid,
  "source_event_key" text,
  "journal_entry_id" uuid,
  "source_timing_text" text,
  CONSTRAINT "p_c3e579e738317bc699_ck" PRIMARY KEY ("id")
);

ALTER TABLE "finance"."supplier_payment_allocations" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "finance"."supplier_payment_allocations" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "finance"."supplier_payment_allocations" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "finance"."close_exceptions" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "exception_kind" text NOT NULL,
  "amount" numeric(24,6),
  "currency_code" text NOT NULL,
  "opened_at" timestamptz(6),
  "resolved_at" timestamptz(6),
  "resolution_basis" text,
  "close_id" uuid NOT NULL,
  "work_item_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "exception_kind_version_id" uuid NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_9cb0adc3377bd41feb_ck" PRIMARY KEY ("id")
);

ALTER TABLE "finance"."close_exceptions" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "finance"."close_exceptions" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "finance"."close_exceptions" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "funding"."authorisation_clarifications" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "requested_at" timestamptz(6),
  "source_query_reference" text,
  "question_context" text NOT NULL,
  "responded_at" timestamptz(6),
  "response_context" text,
  "case_id" uuid NOT NULL,
  "work_item_id" uuid,
  "evidence_version_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_c890d38706a7fa6f92_ck" PRIMARY KEY ("id")
);

ALTER TABLE "funding"."authorisation_clarifications" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "funding"."authorisation_clarifications" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "funding"."authorisation_clarifications" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "hospital"."census_observations" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "observed_at" timestamptz(6),
  "census_date" date,
  "population_definition_context" text NOT NULL,
  "observed_count" bigint NOT NULL,
  "source_scope" text,
  "missingness_context" text,
  "site_id" uuid NOT NULL,
  "definition_version_id" uuid,
  "evidence_version_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_7d44d09fd498ff7b4d_ck" PRIMARY KEY ("id")
);

ALTER TABLE "hospital"."census_observations" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "hospital"."census_observations" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "hospital"."census_observations" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "funding"."policy_versions" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "policy_number" text NOT NULL,
  "policyholder_context" text,
  "effective_from" date,
  "effective_until" date,
  "issuer_context" text NOT NULL,
  "revision_reason" text,
  "plan_version_id" uuid NOT NULL,
  "policyholder_party_id" uuid,
  "evidence_version_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_ec60a5364954bd4bcd_ck" PRIMARY KEY ("id")
);

ALTER TABLE "funding"."policy_versions" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "funding"."policy_versions" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "funding"."policy_versions" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "funding"."policy_memberships" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "source_member_reference" text,
  "beneficiary_name_context" text NOT NULL,
  "relation_to_policyholder" text,
  "member_from" date,
  "member_until" date,
  "source_benefit_scope" text,
  "policy_version_id" uuid NOT NULL,
  "patient_record_id" uuid,
  "evidence_version_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_636fda4a0c8aa33054_ck" PRIMARY KEY ("id")
);

ALTER TABLE "funding"."policy_memberships" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "funding"."policy_memberships" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "funding"."policy_memberships" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "clinical"."reproductive_cycles" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "source_cycle_reference" text,
  "cycle_kind_code" text NOT NULL,
  "started_on" date,
  "ended_on" date,
  "source_protocol_context" text,
  "patient_record_id" uuid,
  "course_id" uuid,
  "subject_basis_code" text NOT NULL,
  "source_subject_ref" text,
  "source_subject_issuer" text,
  "subject_description" text,
  "subject_evidence_version_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "cycle_kind_code_version_id" uuid NOT NULL,
  "subject_basis_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_00f98b1b148c22e0d8_ck" PRIMARY KEY ("id")
);

ALTER TABLE "clinical"."reproductive_cycles" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "clinical"."reproductive_cycles" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "clinical"."reproductive_cycles" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "clinical"."reproductive_material_events" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "material_event_code" text NOT NULL,
  "occurred_at" timestamptz(6),
  "stage_description" text,
  "quantity" numeric(24,8),
  "unit_text" text,
  "cycle_id" uuid,
  "specimen_id" uuid NOT NULL,
  "decision_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "material_event_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_3876c2f114d006f2d1_ck" PRIMARY KEY ("id")
);

ALTER TABLE "clinical"."reproductive_material_events" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "clinical"."reproductive_material_events" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "clinical"."reproductive_material_events" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "clinical"."oncology_stage_statements" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "statement_text" text NOT NULL,
  "system_reference" text,
  "assessed_on" date,
  "certainty_context" text,
  "assessment_id" uuid,
  "patient_record_id" uuid,
  "evidence_version_id" uuid,
  "subject_basis_code" text NOT NULL,
  "source_subject_ref" text,
  "source_subject_issuer" text,
  "subject_description" text,
  "subject_evidence_version_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "subject_basis_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_3e6d50c9ed52e9ae3f_ck" PRIMARY KEY ("id")
);

ALTER TABLE "clinical"."oncology_stage_statements" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "clinical"."oncology_stage_statements" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "clinical"."oncology_stage_statements" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "clinical"."radiotherapy_plan_versions" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "source_plan_reference" text,
  "version_label" text NOT NULL,
  "source_technique_text" text,
  "planned_fraction_context" text,
  "course_id" uuid NOT NULL,
  "previous_plan_id" uuid,
  "evidence_version_id" uuid NOT NULL,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  CONSTRAINT "p_70c6de70480bbab325_ck" PRIMARY KEY ("id")
);

ALTER TABLE "clinical"."radiotherapy_plan_versions" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "clinical"."radiotherapy_plan_versions" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "clinical"."radiotherapy_plan_versions" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "clinical"."radiotherapy_delivery_events" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "source_fraction_reference" text,
  "occurred_at" timestamptz(6),
  "delivery_kind_code" text NOT NULL,
  "reported_quantity" numeric(30,10),
  "source_unit" text,
  "exception_context" text,
  "plan_version_id" uuid NOT NULL,
  "work_id" uuid,
  "device_unit_id" uuid,
  "evidence_version_id" uuid NOT NULL,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "delivery_kind_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_9faaeb38a8237abe19_ck" PRIMARY KEY ("id")
);

ALTER TABLE "clinical"."radiotherapy_delivery_events" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "clinical"."radiotherapy_delivery_events" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "clinical"."radiotherapy_delivery_events" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "clinical"."dialysis_session_contexts" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "source_session_reference" text,
  "actual_duration" numeric(24,8),
  "duration_unit" text,
  "access_context" text,
  "completion_context" text NOT NULL,
  "course_id" uuid,
  "work_id" uuid,
  "device_use_id" uuid,
  "evidence_version_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  CONSTRAINT "p_c41228d4b76ae49f6c_ck" PRIMARY KEY ("id")
);

ALTER TABLE "clinical"."dialysis_session_contexts" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "clinical"."dialysis_session_contexts" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "clinical"."dialysis_session_contexts" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "clinical"."transplant_pathway_events" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "event_kind_code" text NOT NULL,
  "occurred_at" timestamptz(6),
  "source_listing_reference" text,
  "recorded_decision_context" text NOT NULL,
  "patient_context_link_id" uuid NOT NULL,
  "material_id" uuid,
  "decision_id" uuid,
  "evidence_version_id" uuid NOT NULL,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "event_kind_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_3251de089cdcc66f6e_ck" PRIMARY KEY ("id")
);

ALTER TABLE "clinical"."transplant_pathway_events" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "clinical"."transplant_pathway_events" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "clinical"."transplant_pathway_events" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "clinical"."programme_enrolments" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "programme_reference" text NOT NULL,
  "enrolled_on" date,
  "ended_on" date,
  "programme_scope" text NOT NULL,
  "patient_record_id" uuid,
  "evidence_version_id" uuid,
  "subject_basis_code" text NOT NULL,
  "source_subject_ref" text,
  "source_subject_issuer" text,
  "subject_description" text,
  "subject_evidence_version_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "subject_basis_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_947e867a4fdd586bff_ck" PRIMARY KEY ("id")
);

ALTER TABLE "clinical"."programme_enrolments" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "clinical"."programme_enrolments" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "clinical"."programme_enrolments" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "clinical"."exposure_assertions" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "assertion_text" text NOT NULL,
  "exposure_from_on" date,
  "exposure_until_on" date,
  "source_uncertainty" text,
  "programme_enrolment_id" uuid,
  "patient_record_id" uuid,
  "related_patient_record_id" uuid,
  "evidence_version_id" uuid,
  "subject_basis_code" text NOT NULL,
  "source_subject_ref" text,
  "source_subject_issuer" text,
  "subject_description" text,
  "subject_evidence_version_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "subject_basis_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_c946e162c9ce881d03_ck" PRIMARY KEY ("id")
);

ALTER TABLE "clinical"."exposure_assertions" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "clinical"."exposure_assertions" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "clinical"."exposure_assertions" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "diagnostics"."microbiology_result_components" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "component_kind_code" text NOT NULL,
  "organism_text" text,
  "agent_text" text,
  "result_text" text NOT NULL,
  "method_context" text,
  "source_unit" text,
  "result_item_id" uuid NOT NULL,
  "evidence_version_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "component_kind_code_version_id" uuid NOT NULL,
  CONSTRAINT "p_970515afe88c6c30ae_ck" PRIMARY KEY ("id")
);

ALTER TABLE "diagnostics"."microbiology_result_components" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "diagnostics"."microbiology_result_components" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "diagnostics"."microbiology_result_components" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "records"."disclosure_proposal_versions" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "recipient_snapshot" text NOT NULL,
  "purpose_text" text NOT NULL,
  "material_digest" bytea NOT NULL,
  "sealed_at" timestamptz(6),
  "expires_at" timestamptz(6),
  "request_id" uuid NOT NULL,
  "previous_version_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_39dd3a422da876b9d0_ck" PRIMARY KEY ("id")
);

ALTER TABLE "records"."disclosure_proposal_versions" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "records"."disclosure_proposal_versions" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "records"."disclosure_proposal_versions" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "records"."disclosure_proposal_items" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "document_selection_note" text,
  "page_start" bigint,
  "page_end" bigint,
  "proposal_version_id" uuid NOT NULL,
  "source_reference_id" uuid NOT NULL,
  "field_projection_version_id" uuid,
  "derivative_evidence_version_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  CONSTRAINT "p_00e1e0427870fb722a_ck" PRIMARY KEY ("id")
);

ALTER TABLE "records"."disclosure_proposal_items" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "records"."disclosure_proposal_items" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "records"."disclosure_proposal_items" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "coordination"."work_queues" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "queue_key" text NOT NULL,
  "queue_name" text NOT NULL,
  "queue_role_code" text NOT NULL,
  "allocation_mode_code" text NOT NULL,
  "active_from_at" timestamptz(6),
  "active_until_at" timestamptz(6),
  "agreement_service_id" uuid,
  "scope_id" uuid NOT NULL,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "queue_role_code_version_id" uuid NOT NULL,
  "allocation_mode_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_4e013a45f89ee455b8_ck" PRIMARY KEY ("id")
);

ALTER TABLE "coordination"."work_queues" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "coordination"."work_queues" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "coordination"."work_queues" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "coordination"."queue_memberships" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "effective_from_at" timestamptz(6) NOT NULL,
  "effective_until_at" timestamptz(6),
  "membership_purpose" text NOT NULL,
  "queue_id" uuid NOT NULL,
  "actor_id" uuid NOT NULL,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_73848da259a3b3ba3f_ck" PRIMARY KEY ("id")
);

ALTER TABLE "coordination"."queue_memberships" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "coordination"."queue_memberships" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "coordination"."queue_memberships" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "applications"."option_presentation_versions" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "display_label" text NOT NULL,
  "colour_token" text NOT NULL,
  "icon_key" text,
  "effective_from_at" timestamptz(6) NOT NULL,
  "effective_until_at" timestamptz(6),
  "option_value_id" uuid NOT NULL,
  "previous_version_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_7e356561c55aa7f82a_ck" PRIMARY KEY ("id")
);

ALTER TABLE "applications"."option_presentation_versions" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "applications"."option_presentation_versions" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "applications"."option_presentation_versions" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "applications"."page_configuration_versions" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "page_key" text NOT NULL,
  "default_page_size" bigint NOT NULL,
  "allowed_column_keys" text[] NOT NULL,
  "default_sort_keys" text[] NOT NULL,
  "default_filter_context" jsonb,
  "effective_from_at" timestamptz(6) NOT NULL,
  "effective_until_at" timestamptz(6),
  "projection_version_id" uuid,
  "previous_version_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "source_timing_text" text,
  CONSTRAINT "p_1733ca8dd1402624c9_ck" PRIMARY KEY ("id")
);

ALTER TABLE "applications"."page_configuration_versions" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "applications"."page_configuration_versions" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "applications"."page_configuration_versions" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE "funding"."verification_scope_items" (
  "id" uuid NOT NULL,
  "created_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "created_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "updated_at" timestamptz(6) NOT NULL DEFAULT statement_timestamp(),
  "updated_by" uuid NOT NULL DEFAULT nullif(current_setting('rikuj.actor_id', true), '')::uuid,
  "public_id" text NOT NULL,
  "identifier_namespace_id" uuid NOT NULL,
  "public_sequence" bigint NOT NULL,
  "row_version" bigint NOT NULL DEFAULT 1,
  "data_space_id" uuid NOT NULL,
  "record_origin_code" text NOT NULL,
  "source_evidence_version_id" uuid,
  "source_issuer_label" text,
  "source_record_ref" text,
  "logical_operation_id" uuid,
  "scope_kind_code" text NOT NULL,
  "scope_basis" text NOT NULL,
  "verification_id" uuid NOT NULL,
  "site_id" uuid,
  "service_offer_id" uuid,
  "order_item_id" uuid,
  "record_reference_id" uuid NOT NULL,
  "reference_kind_key" text NOT NULL,
  "record_origin_code_version_id" uuid NOT NULL,
  "scope_kind_code_version_id" uuid NOT NULL,
  CONSTRAINT "p_322c9cd4c54b552df0_ck" PRIMARY KEY ("id")
);

ALTER TABLE "funding"."verification_scope_items" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "funding"."verification_scope_items" FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "funding"."verification_scope_items" FROM PUBLIC, anon, authenticated, service_role;

ALTER DEFAULT PRIVILEGES IN SCHEMA "analytics" REVOKE ALL ON TABLES FROM PUBLIC, anon, authenticated, service_role;

ALTER DEFAULT PRIVILEGES IN SCHEMA "applications" REVOKE ALL ON TABLES FROM PUBLIC, anon, authenticated, service_role;

ALTER DEFAULT PRIVILEGES IN SCHEMA "automation" REVOKE ALL ON TABLES FROM PUBLIC, anon, authenticated, service_role;

ALTER DEFAULT PRIVILEGES IN SCHEMA "blood" REVOKE ALL ON TABLES FROM PUBLIC, anon, authenticated, service_role;

ALTER DEFAULT PRIVILEGES IN SCHEMA "catalogue" REVOKE ALL ON TABLES FROM PUBLIC, anon, authenticated, service_role;

ALTER DEFAULT PRIVILEGES IN SCHEMA "clinical" REVOKE ALL ON TABLES FROM PUBLIC, anon, authenticated, service_role;

ALTER DEFAULT PRIVILEGES IN SCHEMA "commercial" REVOKE ALL ON TABLES FROM PUBLIC, anon, authenticated, service_role;

ALTER DEFAULT PRIVILEGES IN SCHEMA "communication" REVOKE ALL ON TABLES FROM PUBLIC, anon, authenticated, service_role;

ALTER DEFAULT PRIVILEGES IN SCHEMA "community" REVOKE ALL ON TABLES FROM PUBLIC, anon, authenticated, service_role;

ALTER DEFAULT PRIVILEGES IN SCHEMA "coordination" REVOKE ALL ON TABLES FROM PUBLIC, anon, authenticated, service_role;

ALTER DEFAULT PRIVILEGES IN SCHEMA "diagnostics" REVOKE ALL ON TABLES FROM PUBLIC, anon, authenticated, service_role;

ALTER DEFAULT PRIVILEGES IN SCHEMA "finance" REVOKE ALL ON TABLES FROM PUBLIC, anon, authenticated, service_role;

ALTER DEFAULT PRIVILEGES IN SCHEMA "funding" REVOKE ALL ON TABLES FROM PUBLIC, anon, authenticated, service_role;

ALTER DEFAULT PRIVILEGES IN SCHEMA "hospital" REVOKE ALL ON TABLES FROM PUBLIC, anon, authenticated, service_role;

ALTER DEFAULT PRIVILEGES IN SCHEMA "iam" REVOKE ALL ON TABLES FROM PUBLIC, anon, authenticated, service_role;

ALTER DEFAULT PRIVILEGES IN SCHEMA "identity" REVOKE ALL ON TABLES FROM PUBLIC, anon, authenticated, service_role;

ALTER DEFAULT PRIVILEGES IN SCHEMA "integration" REVOKE ALL ON TABLES FROM PUBLIC, anon, authenticated, service_role;

ALTER DEFAULT PRIVILEGES IN SCHEMA "organisation" REVOKE ALL ON TABLES FROM PUBLIC, anon, authenticated, service_role;

ALTER DEFAULT PRIVILEGES IN SCHEMA "patient" REVOKE ALL ON TABLES FROM PUBLIC, anon, authenticated, service_role;

ALTER DEFAULT PRIVILEGES IN SCHEMA "pharmacy" REVOKE ALL ON TABLES FROM PUBLIC, anon, authenticated, service_role;

ALTER DEFAULT PRIVILEGES IN SCHEMA "platform" REVOKE ALL ON TABLES FROM PUBLIC, anon, authenticated, service_role;

ALTER DEFAULT PRIVILEGES IN SCHEMA "records" REVOKE ALL ON TABLES FROM PUBLIC, anon, authenticated, service_role;

ALTER DEFAULT PRIVILEGES IN SCHEMA "reference" REVOKE ALL ON TABLES FROM PUBLIC, anon, authenticated, service_role;

ALTER DEFAULT PRIVILEGES IN SCHEMA "scheduling" REVOKE ALL ON TABLES FROM PUBLIC, anon, authenticated, service_role;

ALTER DEFAULT PRIVILEGES IN SCHEMA "supply" REVOKE ALL ON TABLES FROM PUBLIC, anon, authenticated, service_role;

ALTER DEFAULT PRIVILEGES IN SCHEMA "support" REVOKE ALL ON TABLES FROM PUBLIC, anon, authenticated, service_role;

ALTER DEFAULT PRIVILEGES IN SCHEMA "workflow" REVOKE ALL ON TABLES FROM PUBLIC, anon, authenticated, service_role;

ALTER DEFAULT PRIVILEGES IN SCHEMA "workforce" REVOKE ALL ON TABLES FROM PUBLIC, anon, authenticated, service_role;

RESET ROLE;
