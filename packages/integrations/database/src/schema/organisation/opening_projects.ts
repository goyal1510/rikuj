import { uuid, text, date, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { organisationSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const openingProjects = organisationSchema.table("opening_projects", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  project_purpose: text("project_purpose").notNull(),
  planned_opening_on: date("planned_opening_on", { mode: "string" }),
  actual_opening_on: date("actual_opening_on", { mode: "string" }),
  budget_basis: text("budget_basis"),
  readiness_scope: text("readiness_scope").notNull(),
  facility_id: uuid("facility_id").notNull(),
  site_id: uuid("site_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_df06131297e73171d8_ck", columns: [t.id] }),
  uniqueIndex("p_bec8cff4e32d7de2c2_ix").on(t.public_id),
  uniqueIndex("p_15d14178a54f882564_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_01c7f75c32488d032c_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_9dcf2a257173f3178d_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_1a1687fc2aa6741ba1_ix").on(t.record_reference_id),
  index("p_45f013930ba97f47a8_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_db639ae931b2528a7e_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_dbdd37cfff7dfa6f55_ix").on(t.data_space_id, t.facility_id, t.id),
  index("p_3bbb992af2281f5c4e_ix").on(t.data_space_id, t.site_id, t.id).where(sql.raw("site_id IS NOT NULL")),
  index("p_4036ce14a771b55983_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_ef3c6e54b837a0dfc8_ck", sql.raw("reference_kind_key = 'organisation.opening_projects'")),
  check("p_bbc517db1402df7101_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_507f5b30201a8aa46d_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_88d63af62f12d5516d_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_7a019e81742196d899_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_ca979595abed07f59c_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_8fec0a6f5acc3253e6_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_084878f7df9d09d664_ck", sql.raw("\"project_purpose\" IS NULL OR btrim(\"project_purpose\") <> ''")),
  check("p_bd8d9614bbe258ec36_ck", sql.raw("\"planned_opening_on\" IS NULL OR isfinite(\"planned_opening_on\")")),
  check("p_f9c4cc079cbfe7448f_ck", sql.raw("\"actual_opening_on\" IS NULL OR isfinite(\"actual_opening_on\")")),
  check("p_91857106ccbae594de_ck", sql.raw("\"budget_basis\" IS NULL OR btrim(\"budget_basis\") <> ''")),
  check("p_3c3af9f4a8a8820ae3_ck", sql.raw("\"readiness_scope\" IS NULL OR btrim(\"readiness_scope\") <> ''")),
  check("p_a6fb2c8ab28c97bbfc_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_ffae4e8b05dfa6803f_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_5c2d5f344f833da31a_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_b7d31cfb93a2a19ec3_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_a3fd5d93415051bb7e_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_43ca7f53bce7f101d0_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_6b865fbcef3e6510df_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_b12db2e2661cdd9e0d_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_ca6a6ad32a09eb7b15_fk","columns":["data_space_id","facility_id"],"target":"organisation.facilities","targetColumns":["data_space_id","id"]},{"name":"p_3d15a0543aa4f7ada9_fk","columns":["data_space_id","site_id"],"target":"organisation.sites","targetColumns":["data_space_id","id"]},{"name":"p_efe88f95644005ba54_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_f541feedfe989b63fa_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("organisation.opening_projects", openingProjects);
