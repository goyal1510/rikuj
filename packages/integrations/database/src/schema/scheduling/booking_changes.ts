import { uuid, text, timestamp, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { schedulingSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const bookingChanges = schedulingSchema.table("booking_changes", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  change_kind: text("change_kind").notNull(),
  original_timing_context: text("original_timing_context"),
  revised_timing_context: text("revised_timing_context"),
  reason_code: text("reason_code"),
  occurred_at: timestamp("occurred_at", { withTimezone: true, precision: 6, mode: "string" }),
  appointment_id: uuid("appointment_id").notNull(),
  evidence_version_id: uuid("evidence_version_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  change_kind_version_id: uuid("change_kind_version_id").notNull(),
  reason_code_version_id: uuid("reason_code_version_id"),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_70e6a94ea44b67553f_ck", columns: [t.id] }),
  uniqueIndex("p_29e2d698abf4505584_ix").on(t.public_id),
  uniqueIndex("p_b262ad11cb9af5a60f_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_23c36106c45fab70c4_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_28481ce6e8e6019885_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_2602fe3d6fdbfeeadb_ix").on(t.record_reference_id),
  index("p_a21b3f88a0b6708b6c_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_07cd55c78f61fbbeb5_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_63536b153f8e6f520c_ix").on(t.data_space_id, t.appointment_id, t.id),
  index("p_6237eb90e271a32a72_ix").on(t.data_space_id, t.evidence_version_id, t.id).where(sql.raw("evidence_version_id IS NOT NULL")),
  index("p_7386fb6edefc98c1b5_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_69494e147b17542d5e_ck", sql.raw("reference_kind_key = 'scheduling.booking_changes'")),
  check("p_2ef846b078ddced6e3_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_8bd9037d9dc9d07045_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_f81c9fbb8e5f54e704_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_4c3c6c6798207d727f_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_b205658e7f5edc4ae0_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_dfc971d6485e3354b1_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_dac0a1dc0bf08e4dde_ck", sql.raw("\"change_kind\" IS NULL OR btrim(\"change_kind\") <> ''")),
  check("p_8a7035458f086462d9_ck", sql.raw("\"original_timing_context\" IS NULL OR btrim(\"original_timing_context\") <> ''")),
  check("p_dbb956ce6a55beff7d_ck", sql.raw("\"revised_timing_context\" IS NULL OR btrim(\"revised_timing_context\") <> ''")),
  check("p_6ff55e6c0bb75c6dbd_ck", sql.raw("\"reason_code\" IS NULL OR btrim(\"reason_code\") <> ''")),
  check("p_ac4cb48334de86c229_ck", sql.raw("\"occurred_at\" IS NULL OR isfinite(\"occurred_at\")")),
  check("p_f2b5d489315300daa4_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_c9fd3c7c3aa3cf8229_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_891ad9a404cfa023e7_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_d692777bb4be95931b_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_879e1784db4dbf809b_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_3261575111ab90d8a8_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_71c960dabaf1404bf2_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_26296c606192654e7a_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_dd88cc5585572b556d_fk","columns":["data_space_id","appointment_id"],"target":"scheduling.appointments","targetColumns":["data_space_id","id"]},{"name":"p_96cefd30d61b2773b5_fk","columns":["data_space_id","evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_637094e4e07e82080e_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_19eab3c8261fbef59d_fk","columns":["change_kind_version_id","change_kind"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]},{"name":"p_14062916aabf642512_fk","columns":["reason_code_version_id","reason_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]},{"name":"p_d46eedb6ecd321d6bf_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("scheduling.booking_changes", bookingChanges);
