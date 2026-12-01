import { uuid, text, timestamp, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { recordsSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const externalReceipts = recordsSchema.table("external_receipts", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  received_at: timestamp("received_at", { withTimezone: true, precision: 6, mode: "string" }),
  sender_context: text("sender_context").notNull(),
  source_reference: text("source_reference"),
  recipient_context: text("recipient_context"),
  receipt_purpose: text("receipt_purpose").notNull(),
  patient_record_id: uuid("patient_record_id"),
  evidence_version_id: uuid("evidence_version_id").notNull(),
  source_association_id: uuid("source_association_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_5dea038a47e3fd1d5b_ck", columns: [t.id] }),
  uniqueIndex("p_b1493b5eec00ee1e56_ix").on(t.public_id),
  uniqueIndex("p_dd2fad93911b2b43f4_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_cf713ae1640c1575e7_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_166b5dd67df8b54687_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_cdb9e77a53c44be94f_ix").on(t.record_reference_id),
  index("p_16c56b9c21c5d9cd22_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_2e59e0e91d15852716_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_d1af591eb448a69c0a_ix").on(t.data_space_id, t.evidence_version_id, t.id),
  index("p_b4443fba4b95d057ca_ix").on(t.data_space_id, t.source_association_id, t.id).where(sql.raw("source_association_id IS NOT NULL")),
  index("p_c0aad85b7ab09551b3_ix").on(t.data_space_id, t.created_at, t.id),
  index("p_670b74d7cbc5afad8b_ix").on(t.data_space_id, t.patient_record_id, t.created_at, t.id),
  check("p_d0e3279e8a85377944_ck", sql.raw("reference_kind_key = 'records.external_receipts'")),
  check("p_9cac97d5f172090cf7_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_cc262ef338ed5c186d_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_281fe7304dd3eb2ca8_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_5f3bad49e780dd4036_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_d3ccb6075d353bdc59_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_c9f245838e6db89f7b_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_d83dc00a8cc395ffe6_ck", sql.raw("\"received_at\" IS NULL OR isfinite(\"received_at\")")),
  check("p_2925364af9ca319a04_ck", sql.raw("\"sender_context\" IS NULL OR btrim(\"sender_context\") <> ''")),
  check("p_4202cee2eed566a740_ck", sql.raw("\"source_reference\" IS NULL OR btrim(\"source_reference\") <> ''")),
  check("p_22e7ef787dd1d6d458_ck", sql.raw("\"recipient_context\" IS NULL OR btrim(\"recipient_context\") <> ''")),
  check("p_3d9fc4a56f4d488255_ck", sql.raw("\"receipt_purpose\" IS NULL OR btrim(\"receipt_purpose\") <> ''")),
  check("p_4b8fc184011b44486e_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_f58333aae93193f08e_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_e613a622a2dfa6fe5c_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_47603c17396d24da5e_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_79077fe8504dc6dab5_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_8ce77e216fe6ad68b1_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_76080f0c3759ecc085_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_731efddea0e59540a0_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_f2b618d8e1bb16aafd_fk","columns":["data_space_id","patient_record_id"],"target":"patient.patient_records","targetColumns":["data_space_id","id"]},{"name":"p_62299dc9376f221294_fk","columns":["data_space_id","evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_199ae8f67c42573af4_fk","columns":["data_space_id","source_association_id"],"target":"identity.source_associations","targetColumns":["data_space_id","id"]},{"name":"p_9a4c51924615f96edd_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_b2111b6c6ee177e629_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("records.external_receipts", externalReceipts);
