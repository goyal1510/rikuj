import { uuid, text, date, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { schedulingSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const resourceCalendars = schedulingSchema.table("resource_calendars", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  resource_kind: text("resource_kind").notNull(),
  time_zone: text("time_zone").notNull(),
  effective_from: date("effective_from", { mode: "string" }),
  effective_until: date("effective_until", { mode: "string" }),
  scheduling_purpose: text("scheduling_purpose").notNull(),
  site_id: uuid("site_id"),
  assignment_id: uuid("assignment_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  resource_kind_version_id: uuid("resource_kind_version_id").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_8185ecb5665d9ef982_ck", columns: [t.id] }),
  uniqueIndex("p_2b06a554c909d53ae5_ix").on(t.public_id),
  uniqueIndex("p_0b5ff0d1bcdc8d2b47_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_d91a0a97f5c87d0ab0_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_9da541e95f5a8433c7_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_35b68de2ed687b9fe3_ix").on(t.record_reference_id),
  index("p_fad78c611549607c74_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_8947dc1a74dcb05cad_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_48f95a220c510f56d8_ix").on(t.data_space_id, t.site_id, t.id).where(sql.raw("site_id IS NOT NULL")),
  index("p_f195ba834949c83660_ix").on(t.data_space_id, t.assignment_id, t.id).where(sql.raw("assignment_id IS NOT NULL")),
  index("p_071c1dfec812c36f91_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_58b776561e5066f083_ck", sql.raw("reference_kind_key = 'scheduling.resource_calendars'")),
  check("p_a4feb6470d8aaf1885_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_2dd0ab8bc8c0acff42_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_799d91c0e997e53aae_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_da20b44d546739fdd5_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_883859b42056ab0d87_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_71bbf56aaa51c5b5a0_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_5f8f5252a858f8704c_ck", sql.raw("\"resource_kind\" IS NULL OR btrim(\"resource_kind\") <> ''")),
  check("p_c225616a01b9e59ff5_ck", sql.raw("\"time_zone\" IS NULL OR btrim(\"time_zone\") <> ''")),
  check("p_1797f61a677d2c75a1_ck", sql.raw("\"effective_from\" IS NULL OR isfinite(\"effective_from\")")),
  check("p_8d73261421cab1d889_ck", sql.raw("\"effective_until\" IS NULL OR isfinite(\"effective_until\")")),
  check("p_5af3e18ab711825014_ck", sql.raw("\"scheduling_purpose\" IS NULL OR btrim(\"scheduling_purpose\") <> ''")),
  check("p_c790788808af2b9554_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_1ea1c51a8998bd8f3b_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  check("p_4996a4e84afdc41982_ck", sql.raw("\"effective_until\" IS NULL OR \"effective_from\" IS NULL OR \"effective_until\" > \"effective_from\"")),
  ...foreignKeys(t, [{"name":"p_e1faa21258c1173e6b_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_4785d0d9d90eebdc82_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_21bc3fdb3d6050cb69_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_3a9e3bd8262386f598_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_ad666716a11dd1984e_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_6519a66e4f716b78b8_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_382dde6fb2ef8e64c7_fk","columns":["data_space_id","site_id"],"target":"organisation.sites","targetColumns":["data_space_id","id"]},{"name":"p_70b2aeb9ca71a72b4f_fk","columns":["data_space_id","assignment_id"],"target":"organisation.work_assignments","targetColumns":["data_space_id","id"]},{"name":"p_699005e2b2d7f5deea_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_18408c9681123d6a6a_fk","columns":["resource_kind_version_id","resource_kind"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]},{"name":"p_d3cb472b3a081b89e3_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("scheduling.resource_calendars", resourceCalendars);
