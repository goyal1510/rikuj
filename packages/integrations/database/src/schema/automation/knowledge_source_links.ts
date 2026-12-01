import { uuid, text, timestamp, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { automationSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const knowledgeSourceLinks = automationSchema.table("knowledge_source_links", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  source_anchor: text("source_anchor").notNull(),
  support_kind: text("support_kind").notNull(),
  captured_at: timestamp("captured_at", { withTimezone: true, precision: 6, mode: "string" }),
  limitation_context: text("limitation_context"),
  knowledge_version_id: uuid("knowledge_version_id").notNull(),
  evidence_version_id: uuid("evidence_version_id").notNull(),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  support_kind_version_id: uuid("support_kind_version_id").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_c5bc7c2c6943da0557_ck", columns: [t.id] }),
  uniqueIndex("p_4a700a0d528d879aa9_ix").on(t.public_id),
  uniqueIndex("p_a7ada4030ddd87b778_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_67887fa3981c8fe3f1_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_858681cd2f9739cc07_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_9a4bc180400c2b81e1_ix").on(t.record_reference_id),
  index("p_db3cb1dfd583102abf_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_465aa686003c72299b_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_f48ee096591366536e_ix").on(t.data_space_id, t.knowledge_version_id, t.id),
  index("p_02da1238bb2d9d7a70_ix").on(t.data_space_id, t.evidence_version_id, t.id),
  index("p_20a7e38a9809c38149_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_938b73e73eedb815c0_ck", sql.raw("reference_kind_key = 'automation.knowledge_source_links'")),
  check("p_8ee955851dba013b29_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_97892d984940c589ca_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_528d3d7f4eb448118e_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_309aa66754b8c31722_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_860ad2737644b823f0_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_746e8e15378ca8c9c9_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_4010ec3c3b919c4408_ck", sql.raw("\"source_anchor\" IS NULL OR btrim(\"source_anchor\") <> ''")),
  check("p_b8481cbe302da87ace_ck", sql.raw("\"support_kind\" IS NULL OR btrim(\"support_kind\") <> ''")),
  check("p_8862ed1bfdd8402b5d_ck", sql.raw("\"captured_at\" IS NULL OR isfinite(\"captured_at\")")),
  check("p_4ad67e7ec741f90909_ck", sql.raw("\"limitation_context\" IS NULL OR btrim(\"limitation_context\") <> ''")),
  check("p_2bc1873635230a6296_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_f05607d32e8e3b112f_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_a4b5292333607ea4d1_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_3ff142d4e4c9cbd3f2_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_001fdfccf0f85fda19_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_35955f45ae533e52d4_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_0b999d5d25c88f21cb_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_89196588d5804a81d0_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_ee3024308edcbfa854_fk","columns":["data_space_id","knowledge_version_id"],"target":"automation.knowledge_versions","targetColumns":["data_space_id","id"]},{"name":"p_ea7a80e0f197be96bf_fk","columns":["data_space_id","evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_107bbad713afe1cf73_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_185d58575b7707851c_fk","columns":["support_kind_version_id","support_kind"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]},{"name":"p_3c8d59c3be789a1fcb_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("automation.knowledge_source_links", knowledgeSourceLinks);
