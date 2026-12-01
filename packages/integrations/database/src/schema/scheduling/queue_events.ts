import { uuid, text, timestamp, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { schedulingSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const queueEvents = schedulingSchema.table("queue_events", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  event_kind: text("event_kind").notNull(),
  occurred_at: timestamp("occurred_at", { withTimezone: true, precision: 6, mode: "string" }),
  reason_text: text("reason_text"),
  source_context: text("source_context"),
  entry_id: uuid("entry_id").notNull(),
  next_entry_id: uuid("next_entry_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  event_kind_version_id: uuid("event_kind_version_id").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_30a255f0336c1dd53b_ck", columns: [t.id] }),
  uniqueIndex("p_f6190e3ae66093b346_ix").on(t.public_id),
  uniqueIndex("p_d571cd97963509144d_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_518236b4d0bf86dcf2_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_0972a8d051e77a4e97_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_36bedea852c419a484_ix").on(t.record_reference_id),
  index("p_5013826af74c1a522c_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_f9e35b1ade7c11beb5_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_87189ba3bb5a73e19f_ix").on(t.data_space_id, t.entry_id, t.id),
  index("p_b870cbb5471fce79b9_ix").on(t.data_space_id, t.next_entry_id, t.id).where(sql.raw("next_entry_id IS NOT NULL")),
  index("p_0fa7448dc169604aff_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_a5823453fc30f2ff91_ck", sql.raw("reference_kind_key = 'scheduling.queue_events'")),
  check("p_862e5913e0b04ba5c1_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_65cba655131f569488_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_91135b9f621925199e_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_f02422f24371232a9a_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_798be4062e63179d4b_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_21750a74d1bbc3b22c_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_ab1856887befbd018e_ck", sql.raw("\"event_kind\" IS NULL OR btrim(\"event_kind\") <> ''")),
  check("p_a0b95baa37d8938a1d_ck", sql.raw("\"occurred_at\" IS NULL OR isfinite(\"occurred_at\")")),
  check("p_d60b498f5cd3817b08_ck", sql.raw("\"reason_text\" IS NULL OR btrim(\"reason_text\") <> ''")),
  check("p_8330adf4b283221ebc_ck", sql.raw("\"source_context\" IS NULL OR btrim(\"source_context\") <> ''")),
  check("p_1bbe04fda2ea645c28_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_e421df9426540855c2_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_0ac24874c081d8cefc_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_94fb0e7cc736b6f50d_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_8b5c564278d71a1a33_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_fa65bea8a1a1543350_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_de7bd05cdde564b7fa_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_6783981a89910511f2_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_4f7f7daa3c51ae82b4_fk","columns":["data_space_id","entry_id"],"target":"scheduling.queue_entries","targetColumns":["data_space_id","id"]},{"name":"p_cf0ded87697a1235e9_fk","columns":["data_space_id","next_entry_id"],"target":"scheduling.queue_entries","targetColumns":["data_space_id","id"]},{"name":"p_1148c62e2d79b0c427_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_304b2fda1572d207fa_fk","columns":["event_kind_version_id","event_kind"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]},{"name":"p_97ea0385c59da245f7_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("scheduling.queue_events", queueEvents);
