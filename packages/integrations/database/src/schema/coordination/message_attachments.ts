import { uuid, text, timestamp, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { coordinationSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const messageAttachments = coordinationSchema.table("message_attachments", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  attachment_purpose: text("attachment_purpose").notNull(),
  attached_at: timestamp("attached_at", { withTimezone: true, precision: 6, mode: "string" }),
  message_id: uuid("message_id").notNull(),
  evidence_version_id: uuid("evidence_version_id").notNull(),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_9c40262544a9555f8a_ck", columns: [t.id] }),
  uniqueIndex("p_6cb7fca8896997accd_ix").on(t.public_id),
  uniqueIndex("p_450b6d19b494556595_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_f058e05d1a1b30a921_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_8da1ad419a0510a3c9_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_38c356e7e72159f028_ix").on(t.record_reference_id),
  index("p_9305d8bd475ff9e135_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_3939f007e914f4ad3b_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_dd3881eca17c065fa4_ix").on(t.data_space_id, t.evidence_version_id, t.id),
  index("p_97c2c7265ab7b80ec3_ix").on(t.data_space_id, t.created_at, t.id),
  uniqueIndex("p_8b2e66885afd900ce2_ix").on(t.data_space_id, t.message_id, t.evidence_version_id),
  check("p_5b1bb6bc67b25a89bf_ck", sql.raw("reference_kind_key = 'coordination.message_attachments'")),
  check("p_fedc611b151351efd7_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_87e42e1745e8d002a2_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_58691fef851f5ee21c_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_ec622ccf9a442fa47f_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_091bb08b985d138153_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_284256ff8d8074d0ec_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_e3916b44765f2af239_ck", sql.raw("\"attachment_purpose\" IS NULL OR btrim(\"attachment_purpose\") <> ''")),
  check("p_33eb64cee7d5219a01_ck", sql.raw("\"attached_at\" IS NULL OR isfinite(\"attached_at\")")),
  check("p_62d3d5948dacb65702_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_5140f72f13c8bd8ef1_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_6008fe397e7e6dee40_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_3d3f1cccdef872b8b1_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_4bd6f13c4fc6cbf3e7_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_74461836bcba288758_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_af82a8fac95290f52c_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_df656926641c8cbc63_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_68431f62494361567a_fk","columns":["data_space_id","message_id"],"target":"coordination.messages","targetColumns":["data_space_id","id"]},{"name":"p_6a0e9d329fe81d95c3_fk","columns":["data_space_id","evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_a22304f6cddf447db1_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_a9634bf9720b6dc361_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("coordination.message_attachments", messageAttachments);
