import { uuid, text, timestamp, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { hospitalSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const occupancyEvents = hospitalSchema.table("occupancy_events", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  event_kind: text("event_kind").notNull(),
  occurred_at: timestamp("occurred_at", { withTimezone: true, precision: 6, mode: "string" }),
  source_time_context: text("source_time_context"),
  movement_reason: text("movement_reason"),
  stay_id: uuid("stay_id").notNull(),
  bed_position_id: uuid("bed_position_id"),
  prior_event_id: uuid("prior_event_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  event_kind_version_id: uuid("event_kind_version_id").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_379bb516efbcce2521_ck", columns: [t.id] }),
  uniqueIndex("p_b8cc9df34f77cd40b6_ix").on(t.public_id),
  uniqueIndex("p_1854d71f669a130597_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_c86d5944819f0433a2_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_c47136e0a9e636df3d_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_96ff532263b092cc92_ix").on(t.record_reference_id),
  index("p_de51f9e8e45139a072_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_d94c5c3b11ab3eece2_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_369b2f2fe58dfc2fc6_ix").on(t.data_space_id, t.stay_id, t.id),
  index("p_1ca88cac304d4e9067_ix").on(t.data_space_id, t.bed_position_id, t.id).where(sql.raw("bed_position_id IS NOT NULL")),
  index("p_62e1b7ff611d867d5b_ix").on(t.data_space_id, t.prior_event_id, t.id).where(sql.raw("prior_event_id IS NOT NULL")),
  index("p_6e7b2235fba611a0c5_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_be5dfee18737ffff88_ck", sql.raw("reference_kind_key = 'hospital.occupancy_events'")),
  check("p_57e1873767ee88412a_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_f775e1c1a86cfc9843_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_9d3bffc5a638902e3a_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_e01f554734fbfb3440_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_2b4399419dd7481433_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_ab8cd05c704ead2405_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_d3aec026210c63c82c_ck", sql.raw("\"event_kind\" IS NULL OR btrim(\"event_kind\") <> ''")),
  check("p_36ce5f7203c4427e9b_ck", sql.raw("\"occurred_at\" IS NULL OR isfinite(\"occurred_at\")")),
  check("p_490afd009912f26a52_ck", sql.raw("\"source_time_context\" IS NULL OR btrim(\"source_time_context\") <> ''")),
  check("p_6aa735ff06b6feb2de_ck", sql.raw("\"movement_reason\" IS NULL OR btrim(\"movement_reason\") <> ''")),
  check("p_c15296365b54a7adc2_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_8c88196fcf6b201c5f_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_3d401949745f9531f2_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_4c4cc22571109211a5_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_c045237bd3f1729513_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_5f3e1711726d482193_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_8c63e77a7e521dcd47_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_09e717c22b4d9e4f97_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_b933e82641b07eb94e_fk","columns":["data_space_id","stay_id"],"target":"clinical.inpatient_stays","targetColumns":["data_space_id","id"]},{"name":"p_a08cc740600f4b01b0_fk","columns":["data_space_id","bed_position_id"],"target":"hospital.bed_positions","targetColumns":["data_space_id","id"]},{"name":"p_f10782872f3c99bf2f_fk","columns":["data_space_id","prior_event_id"],"target":"hospital.occupancy_events","targetColumns":["data_space_id","id"]},{"name":"p_edbc0701f38fd5d8c8_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_0504ecc44796ed89d5_fk","columns":["event_kind_version_id","event_kind"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]},{"name":"p_0aea83e29725a3b939_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("hospital.occupancy_events", occupancyEvents);
