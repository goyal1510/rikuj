import { uuid, text, timestamp, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { communitySchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const fieldOccurrences = communitySchema.table("field_occurrences", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  planned_at: timestamp("planned_at", { withTimezone: true, precision: 6, mode: "string" }),
  arrived_at: timestamp("arrived_at", { withTimezone: true, precision: 6, mode: "string" }),
  started_at: timestamp("started_at", { withTimezone: true, precision: 6, mode: "string" }),
  ended_at: timestamp("ended_at", { withTimezone: true, precision: 6, mode: "string" }),
  completion_context: text("completion_context").notNull(),
  interruption_reason: text("interruption_reason"),
  request_id: uuid("request_id").notNull(),
  work_id: uuid("work_id"),
  appointment_id: uuid("appointment_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_04a487200bd92858c3_ck", columns: [t.id] }),
  uniqueIndex("p_cde3b89161ec1c436f_ix").on(t.public_id),
  uniqueIndex("p_38a50be25ea0748fa8_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_aae421f3d8905f6048_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_0a5a36ba94768e8072_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_81eed2b9e0a77a5671_ix").on(t.record_reference_id),
  index("p_25b0bb306131c5b226_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_e0123d119fd1ef03be_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_e05aff0f0713bb307f_ix").on(t.data_space_id, t.request_id, t.id),
  index("p_48d87c33c98694e3af_ix").on(t.data_space_id, t.work_id, t.id).where(sql.raw("work_id IS NOT NULL")),
  index("p_5b58ab90b913100e2b_ix").on(t.data_space_id, t.appointment_id, t.id).where(sql.raw("appointment_id IS NOT NULL")),
  index("p_1dce52d1ba35986ba8_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_4d0cb61908767c9c75_ck", sql.raw("reference_kind_key = 'community.field_occurrences'")),
  check("p_68b9f5a94e509ebd98_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_6c8644e8307ace4216_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_3c18364038638f43bb_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_f2120079f1400ddf3b_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_7771909c77a76e364c_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_6872fc320484db1b15_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_2967b643b88a4ddd16_ck", sql.raw("\"planned_at\" IS NULL OR isfinite(\"planned_at\")")),
  check("p_9c1b62a0fc00459921_ck", sql.raw("\"arrived_at\" IS NULL OR isfinite(\"arrived_at\")")),
  check("p_9aca6f55faa443e262_ck", sql.raw("\"started_at\" IS NULL OR isfinite(\"started_at\")")),
  check("p_536c1603a099ee0a56_ck", sql.raw("\"ended_at\" IS NULL OR isfinite(\"ended_at\")")),
  check("p_b126415f29b9f2f1d9_ck", sql.raw("\"completion_context\" IS NULL OR btrim(\"completion_context\") <> ''")),
  check("p_a7610a7e7eca4083e3_ck", sql.raw("\"interruption_reason\" IS NULL OR btrim(\"interruption_reason\") <> ''")),
  check("p_ccb697e038eeedde3f_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_50c3b576a3d8bb6e4e_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_d5a69c753ffd6538d4_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_f164a76330aeeb04c3_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_5526efa36b6dec234f_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_a8f5dce033f7fc3b78_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_f7c79cc37b8346be1c_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_8d9d215db1efb1c1f2_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_c1cef52675bdfb3a7c_fk","columns":["data_space_id","request_id"],"target":"community.service_requests","targetColumns":["data_space_id","id"]},{"name":"p_1b0f9ac18ab2d99783_fk","columns":["data_space_id","work_id"],"target":"clinical.performed_works","targetColumns":["data_space_id","id"]},{"name":"p_6990932213c70625d8_fk","columns":["data_space_id","appointment_id"],"target":"scheduling.appointments","targetColumns":["data_space_id","id"]},{"name":"p_bbf5f6d931fdc55147_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_bafb2b96691162c84a_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("community.field_occurrences", fieldOccurrences);
