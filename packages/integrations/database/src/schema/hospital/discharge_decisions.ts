import { uuid, text, timestamp, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { hospitalSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const dischargeDecisions = hospitalSchema.table("discharge_decisions", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  decision_kind: text("decision_kind").notNull(),
  decided_at: timestamp("decided_at", { withTimezone: true, precision: 6, mode: "string" }),
  intended_exit: text("intended_exit"),
  source_disposition_text: text("source_disposition_text"),
  stay_id: uuid("stay_id").notNull(),
  care_decision_id: uuid("care_decision_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  decision_kind_version_id: uuid("decision_kind_version_id").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_2d7a2d13b7bc619721_ck", columns: [t.id] }),
  uniqueIndex("p_15ca61c23c8e3a9fd6_ix").on(t.public_id),
  uniqueIndex("p_fa77e97bc2c85070d3_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_bab195728ea06880cf_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_d0e1a7cc4bb5fc0015_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_51159fdf4b09653bd0_ix").on(t.record_reference_id),
  index("p_98cb7d322dc24f0851_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_f0ef62b5138ed5f1fd_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_8a7b47bff63defde64_ix").on(t.data_space_id, t.stay_id, t.id),
  index("p_6553767ff298e28467_ix").on(t.data_space_id, t.care_decision_id, t.id).where(sql.raw("care_decision_id IS NOT NULL")),
  index("p_ebab1175f731e6b4c2_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_c165ee723945c0b6b9_ck", sql.raw("reference_kind_key = 'hospital.discharge_decisions'")),
  check("p_0e5a17bb7e6537c141_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_80a46561f34b34447b_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_acddfaf19260d24cbd_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_aba2ec71e4eb1fd65e_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_e317ae2022a5a40278_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_5f205fdee49216b9d2_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_079c6bba411b294ec7_ck", sql.raw("\"decision_kind\" IS NULL OR btrim(\"decision_kind\") <> ''")),
  check("p_7b86ebdbf088688cd1_ck", sql.raw("\"decided_at\" IS NULL OR isfinite(\"decided_at\")")),
  check("p_5a752150f04b38e4a7_ck", sql.raw("\"intended_exit\" IS NULL OR btrim(\"intended_exit\") <> ''")),
  check("p_14dba9f6cbb8fe3d5d_ck", sql.raw("\"source_disposition_text\" IS NULL OR btrim(\"source_disposition_text\") <> ''")),
  check("p_8425b254d1552742ea_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_bb0599ce29344066be_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_889d4e05cee2bb3112_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_bf88e58a0fa59a8775_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_d54321d302611ff842_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_70a5370b6ea14f4d3f_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_38be9bc14911858a11_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_d29d986aaa82320f93_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_6f2e0af0e3366c3139_fk","columns":["data_space_id","stay_id"],"target":"clinical.inpatient_stays","targetColumns":["data_space_id","id"]},{"name":"p_94a1eb4a8d724f6705_fk","columns":["data_space_id","care_decision_id"],"target":"clinical.scoped_care_decisions","targetColumns":["data_space_id","id"]},{"name":"p_33eb9318750ea63db8_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_3e445d7ca6274ed7e2_fk","columns":["decision_kind_version_id","decision_kind"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]},{"name":"p_86ff5519ac344f433e_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("hospital.discharge_decisions", dischargeDecisions);
