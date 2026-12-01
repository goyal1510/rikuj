import { uuid, text, timestamp, jsonb, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { applicationsSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns, bigintString } from "../common.ts";

export const pageConfigurationVersions = applicationsSchema.table("page_configuration_versions", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  page_key: text("page_key").notNull(),
  default_page_size: bigintString("default_page_size").notNull(),
  allowed_column_keys: text("allowed_column_keys").array().notNull(),
  default_sort_keys: text("default_sort_keys").array().notNull(),
  default_filter_context: jsonb("default_filter_context").$type<unknown>(),
  effective_from_at: timestamp("effective_from_at", { withTimezone: true, precision: 6, mode: "string" }).notNull(),
  effective_until_at: timestamp("effective_until_at", { withTimezone: true, precision: 6, mode: "string" }),
  projection_version_id: uuid("projection_version_id"),
  previous_version_id: uuid("previous_version_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_1733ca8dd1402624c9_ck", columns: [t.id] }),
  uniqueIndex("p_423e73f71eb8aaabbe_ix").on(t.public_id),
  uniqueIndex("p_b1b2fc43457259b3d1_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_dc4d2982f2c37d84d3_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_a8ac49b4e4155a2420_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_381ba5e9e6f8353012_ix").on(t.record_reference_id),
  index("p_860028306e39870c41_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_5a53a1af14fcf123f7_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_047cf7dcb509bd7bc9_ix").on(t.data_space_id, t.projection_version_id, t.id).where(sql.raw("projection_version_id IS NOT NULL")),
  index("p_188503961fb5172da6_ix").on(t.data_space_id, t.previous_version_id, t.id).where(sql.raw("previous_version_id IS NOT NULL")),
  index("p_ae090d7fe292ec482b_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_49cbac3b620e784897_ck", sql.raw("reference_kind_key = 'applications.page_configuration_versions'")),
  check("p_09a0808b58b65818ee_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_e6908fb237df335c0b_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_8b9bd4b76f4097a203_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_c0d4fcc905f8df4d57_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_b1cb347efa1109dd6b_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_64ce60ae90045bf03d_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_f897cdd7e03bfa4b51_ck", sql.raw("\"page_key\" IS NULL OR btrim(\"page_key\") <> ''")),
  check("p_0b1c8a1e10553b9db5_ck", sql.raw("\"effective_from_at\" IS NULL OR isfinite(\"effective_from_at\")")),
  check("p_4326ccdc5b23218ca7_ck", sql.raw("\"effective_until_at\" IS NULL OR isfinite(\"effective_until_at\")")),
  check("p_0d85aff8461462161a_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_5c01beccece18f14ad_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_8eae6f46609e3c91fc_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_f2b4ac184aa2a3f792_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_7ee38b9236dc7dcd4c_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_057c4026572061853f_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_80e3ec5071ddfe4096_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_0ccd9051e2220ee006_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_f01eb8f4ef4ae6196e_fk","columns":["data_space_id","projection_version_id"],"target":"iam.field_projection_versions","targetColumns":["data_space_id","id"]},{"name":"p_91d385f3fbd4e18532_fk","columns":["data_space_id","previous_version_id"],"target":"applications.page_configuration_versions","targetColumns":["data_space_id","id"]},{"name":"p_7ecc7194102153004f_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_f32678d660494cd99f_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("applications.page_configuration_versions", pageConfigurationVersions);
