import { uuid, text, timestamp, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { hospitalSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const admissionDecisions = hospitalSchema.table("admission_decisions", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  decision_code: text("decision_code").notNull(),
  decided_at: timestamp("decided_at", { withTimezone: true, precision: 6, mode: "string" }),
  scope_note: text("scope_note"),
  reason_text: text("reason_text"),
  request_id: uuid("request_id").notNull(),
  stay_id: uuid("stay_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  decision_code_version_id: uuid("decision_code_version_id").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_4575dc553bfb9b3764_ck", columns: [t.id] }),
  uniqueIndex("p_ea939b717142ec094d_ix").on(t.public_id),
  uniqueIndex("p_35c971a5ad54036461_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_d6d54b1a9e8c297e58_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_19263c5d6b21e28f36_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_bc56e5d82a71d124d9_ix").on(t.record_reference_id),
  index("p_0c02341acc0463ef84_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_3abd9da088993e0890_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_67ccf9f25fbd3552b5_ix").on(t.data_space_id, t.request_id, t.id),
  index("p_293e193500b145e4e0_ix").on(t.data_space_id, t.stay_id, t.id).where(sql.raw("stay_id IS NOT NULL")),
  index("p_0890d666945a9ab858_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_04e70ffd35a3be8a83_ck", sql.raw("reference_kind_key = 'hospital.admission_decisions'")),
  check("p_96d49d92c83a2a5e4e_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_bb5181d2a6a06021af_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_b88a1a099547e2fab2_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_428dbfcf3b3c3016a5_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_e90d567ce8e111de20_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_9f53036fe8ea394f34_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_d224d20f5757b8ae5a_ck", sql.raw("\"decision_code\" IS NULL OR btrim(\"decision_code\") <> ''")),
  check("p_01a76a17d28d1925f5_ck", sql.raw("\"decided_at\" IS NULL OR isfinite(\"decided_at\")")),
  check("p_f77ce92a44416700cb_ck", sql.raw("\"scope_note\" IS NULL OR btrim(\"scope_note\") <> ''")),
  check("p_78500ebfc66b6c7cc3_ck", sql.raw("\"reason_text\" IS NULL OR btrim(\"reason_text\") <> ''")),
  check("p_2934e65decc64fbf4d_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_f6c97cceb198398129_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_f3234d6d0d46a30f39_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_67efc1a33c1425ed2c_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_11a8cfc81c267a2bc8_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_57474b4f0d9fa32a11_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_af2efe1c8e0322f5e0_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_62715a7512b18bf15a_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_0b2e01ee3de2b702bb_fk","columns":["data_space_id","request_id"],"target":"hospital.admission_requests","targetColumns":["data_space_id","id"]},{"name":"p_04c56b2ee707ff4cde_fk","columns":["data_space_id","stay_id"],"target":"clinical.inpatient_stays","targetColumns":["data_space_id","id"]},{"name":"p_f8ca46cfd58f46f85e_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_8177f4525e4eb242dc_fk","columns":["decision_code_version_id","decision_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]},{"name":"p_5aeda4e898f7594b23_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("hospital.admission_decisions", admissionDecisions);
