import { uuid, text, timestamp, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { coordinationSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const conversations = coordinationSchema.table("conversations", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  conversation_purpose: text("conversation_purpose").notNull(),
  opened_at: timestamp("opened_at", { withTimezone: true, precision: 6, mode: "string" }),
  closed_at: timestamp("closed_at", { withTimezone: true, precision: 6, mode: "string" }),
  context_reference_id: uuid("context_reference_id").notNull(),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_258b72ed0aa0efbdac_ck", columns: [t.id] }),
  uniqueIndex("p_eeee1b24ae9d36e76a_ix").on(t.public_id),
  uniqueIndex("p_89ab2440a8c0528770_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_726928ef1f3c44eaad_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_485c6a045a72ac6f97_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_f1aec235d1b579f118_ix").on(t.record_reference_id),
  index("p_1988d1dc74959f650d_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_9f175283834f910ea7_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_896c297feb95182c91_ix").on(t.data_space_id, t.context_reference_id, t.id),
  index("p_60816f3359408d1776_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_061e2ba62c04a7deb5_ck", sql.raw("reference_kind_key = 'coordination.conversations'")),
  check("p_9f808dbef2c1493f64_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_70dca1bb1bad977bc6_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_604414b4c62dd3f223_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_0efa229b35574a0751_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_dc0c4453d229e02c70_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_1feaa4c3a1108c3c27_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_2c4e90fd87bccf143a_ck", sql.raw("\"conversation_purpose\" IS NULL OR btrim(\"conversation_purpose\") <> ''")),
  check("p_339afcca4063dc1679_ck", sql.raw("\"opened_at\" IS NULL OR isfinite(\"opened_at\")")),
  check("p_1554b0a36d38e00fa8_ck", sql.raw("\"closed_at\" IS NULL OR isfinite(\"closed_at\")")),
  check("p_feb90ac2d313cc1f66_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_bc7012a9845c35f1b8_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_b0ce87b6b4b916ba45_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_07b40759fc191ceecd_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_871665a2844086bc95_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_86f57ce14f006c0158_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_9a9c7d85159ccd25a7_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_d7dce0b26a3bd99f57_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_2c348951be454eb744_fk","columns":["context_reference_id"],"target":"platform.record_references","targetColumns":["id"]},{"name":"p_07fb442ddd165c02c8_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_55752fd1caa371edc8_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("coordination.conversations", conversations);
