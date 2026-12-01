import { uuid, text, timestamp, numeric, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { supportSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const utilityEvents = supportSchema.table("utility_events", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  utility_kind: text("utility_kind").notNull(),
  event_kind: text("event_kind").notNull(),
  occurred_at: timestamp("occurred_at", { withTimezone: true, precision: 6, mode: "string" }),
  measured_value: numeric("measured_value", { precision: 30, scale: 10 }),
  unit_text: text("unit_text"),
  restoration_context: text("restoration_context"),
  service_request_id: uuid("service_request_id").notNull(),
  evidence_version_id: uuid("evidence_version_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  utility_kind_version_id: uuid("utility_kind_version_id").notNull(),
  event_kind_version_id: uuid("event_kind_version_id").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_ac42ed4cff0cd99ff2_ck", columns: [t.id] }),
  uniqueIndex("p_d8828ddc2cfb38c211_ix").on(t.public_id),
  uniqueIndex("p_c1a0566715f05814a6_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_5dd5041098586627c0_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_6dc72864dee2e0c284_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_9e4313d8cea32d9e3d_ix").on(t.record_reference_id),
  index("p_e7bcb119277e32cf3d_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_cb5b9ed95d2eec7c5f_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_e567dc9189e2a7692f_ix").on(t.data_space_id, t.service_request_id, t.id),
  index("p_2ad59eb8a63c247489_ix").on(t.data_space_id, t.evidence_version_id, t.id).where(sql.raw("evidence_version_id IS NOT NULL")),
  index("p_f8ace75b7e4a08c181_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_31ae39484c2a4feb94_ck", sql.raw("reference_kind_key = 'support.utility_events'")),
  check("p_5b27a654ee92498bb0_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_535ebc9940e8c576e8_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_4eba247fca97ce78ce_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_80385c3106ee10f610_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_facb36e6cdd08062fb_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_b03eb9a7c6c0a2791e_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_b17e2e9c9627d2197b_ck", sql.raw("\"utility_kind\" IS NULL OR btrim(\"utility_kind\") <> ''")),
  check("p_9440ef0bfff9be546c_ck", sql.raw("\"event_kind\" IS NULL OR btrim(\"event_kind\") <> ''")),
  check("p_fa79b1c3988e6c8eac_ck", sql.raw("\"occurred_at\" IS NULL OR isfinite(\"occurred_at\")")),
  check("p_cf20bab110ec712974_ck", sql.raw("\"measured_value\" IS NULL OR \"measured_value\" NOT IN ('NaN'::numeric, 'Infinity'::numeric, '-Infinity'::numeric)")),
  check("p_e7d81fba7f3c4617b6_ck", sql.raw("\"unit_text\" IS NULL OR btrim(\"unit_text\") <> ''")),
  check("p_b09a8ede293937e54c_ck", sql.raw("\"restoration_context\" IS NULL OR btrim(\"restoration_context\") <> ''")),
  check("p_18d36dd2899c4150fd_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_ebd40d4e1a2c9090c3_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_011f221c1a1e6c0d31_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_bc02bdbf329fa46d25_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_caea1ecdc1bbf27de8_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_7435e11f0a296bac88_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_2c9f119b50d47350fb_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_68fe3fbc14827a72e4_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_6ef8359297dda38685_fk","columns":["data_space_id","service_request_id"],"target":"support.service_requests","targetColumns":["data_space_id","id"]},{"name":"p_bf9b8cddec70eb4475_fk","columns":["data_space_id","evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_81b8eeaddb87d8510e_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_b5352d34c0e891d40a_fk","columns":["utility_kind_version_id","utility_kind"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]},{"name":"p_b56e5e03360f6e4f02_fk","columns":["event_kind_version_id","event_kind"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]},{"name":"p_b014d34d87282ee63e_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("support.utility_events", utilityEvents);
