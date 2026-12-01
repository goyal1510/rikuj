import { uuid, text, date, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { supplySchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const maintenancePlans = supplySchema.table("maintenance_plans", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  plan_purpose: text("plan_purpose").notNull(),
  effective_from: date("effective_from", { mode: "string" }),
  effective_until: date("effective_until", { mode: "string" }),
  source_interval_text: text("source_interval_text"),
  next_due_on: date("next_due_on", { mode: "string" }),
  device_unit_id: uuid("device_unit_id").notNull(),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_9efc077cafec9b24a2_ck", columns: [t.id] }),
  uniqueIndex("p_d0c91f59facc460c92_ix").on(t.public_id),
  uniqueIndex("p_28cc297ce6c058482c_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_c9ee212923dfb9676b_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_274f94eebd53d733cd_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_2ca52df2a7f68e8865_ix").on(t.record_reference_id),
  index("p_cf438f10a225770acb_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_222cc7aa28ab6d3a55_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_5441fe5af81caeff53_ix").on(t.data_space_id, t.device_unit_id, t.id),
  index("p_eaef7615cd711646d1_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_0e0b97241aa4d39365_ck", sql.raw("reference_kind_key = 'supply.maintenance_plans'")),
  check("p_2ef5bf91077a46baca_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_43652e669d60b49d66_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_579665ab105015ac22_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_61974a05b7ca46c8c4_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_226df9cb0ac23a5068_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_97740537a34b0cfa4b_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_d55d48f33d3f44f1cb_ck", sql.raw("\"plan_purpose\" IS NULL OR btrim(\"plan_purpose\") <> ''")),
  check("p_7ce1a6bbf82aefdbf7_ck", sql.raw("\"effective_from\" IS NULL OR isfinite(\"effective_from\")")),
  check("p_9dd3551af50917ef19_ck", sql.raw("\"effective_until\" IS NULL OR isfinite(\"effective_until\")")),
  check("p_b409d33ba793782bcc_ck", sql.raw("\"source_interval_text\" IS NULL OR btrim(\"source_interval_text\") <> ''")),
  check("p_fe261b8a1854a2b49d_ck", sql.raw("\"next_due_on\" IS NULL OR isfinite(\"next_due_on\")")),
  check("p_5d3ad1848ae3826d4c_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_79e4a31a72e5dcc380_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  check("p_58b7c32c285a24dac1_ck", sql.raw("\"effective_until\" IS NULL OR \"effective_from\" IS NULL OR \"effective_until\" > \"effective_from\"")),
  ...foreignKeys(t, [{"name":"p_341054e0f98bec2241_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_21ad906d0f8c4603fd_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_007c7d0cda718cca40_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_a43e972e24ab281b4b_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_0c27d3a153728d5931_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_8891608ba23e2c50be_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_59feb1a1d701884250_fk","columns":["data_space_id","device_unit_id"],"target":"supply.device_units","targetColumns":["data_space_id","id"]},{"name":"p_a9918c9479bcab96b6_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_2accbdb477af911a94_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("supply.maintenance_plans", maintenancePlans);
