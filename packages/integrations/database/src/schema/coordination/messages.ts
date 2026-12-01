import { uuid, text, timestamp, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { coordinationSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const messages = coordinationSchema.table("messages", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  authored_at: timestamp("authored_at", { withTimezone: true, precision: 6, mode: "string" }),
  body_text: text("body_text"),
  message_kind: text("message_kind").notNull(),
  conversation_id: uuid("conversation_id").notNull(),
  supersedes_message_id: uuid("supersedes_message_id"),
  author_actor_id: uuid("author_actor_id"),
  source_author_label: text("source_author_label"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  message_kind_version_id: uuid("message_kind_version_id").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_e40aab1e6c5b69744d_ck", columns: [t.id] }),
  uniqueIndex("p_d53e41db1de1728e3c_ix").on(t.public_id),
  uniqueIndex("p_3550d3572020110aa8_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_bb95658cc7159d7232_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_e67505874bd4b570e5_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_bdddc5b350c2b611d8_ix").on(t.record_reference_id),
  index("p_e2c5355c746a8b31ad_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_2e36e1f76bebc37413_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_29175cb4687af438b3_ix").on(t.data_space_id, t.conversation_id, t.id),
  index("p_34ffeedd69b83f9d6b_ix").on(t.data_space_id, t.supersedes_message_id, t.id).where(sql.raw("supersedes_message_id IS NOT NULL")),
  index("p_457d97c9c8e0057a42_ix").on(t.data_space_id, t.author_actor_id, t.id).where(sql.raw("author_actor_id IS NOT NULL")),
  index("p_b3583d20af46732811_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_bd8e0e1154dbda8f18_ck", sql.raw("reference_kind_key = 'coordination.messages'")),
  check("p_2c5c0494172ed9c2bd_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_a12f27b2412d9f27c6_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_8d5f4c670a8cd2c867_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_26798c4b940dc22c89_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_162699482127d57fd5_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_b9642dd36f5712001a_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_e5443e07f7c831f5b6_ck", sql.raw("\"authored_at\" IS NULL OR isfinite(\"authored_at\")")),
  check("p_61a746676aefa5a847_ck", sql.raw("\"body_text\" IS NULL OR btrim(\"body_text\") <> ''")),
  check("p_9e84bcb90bdc8affb2_ck", sql.raw("\"message_kind\" IS NULL OR btrim(\"message_kind\") <> ''")),
  check("p_e7332ecd149fc3f4ba_ck", sql.raw("\"source_author_label\" IS NULL OR btrim(\"source_author_label\") <> ''")),
  check("p_94fc0eba1bbd3915ca_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_964ac5b7b2181196d6_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_63c953f51c9c03c857_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_b4d2dfae1f1561c23b_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_8b2b141ddb1d775f6e_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_86cf12516efa13e6e3_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_4ed6e11b90e2f7aa75_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_537b7639db6d9e2571_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_1c82c6ff89e6da090f_fk","columns":["data_space_id","conversation_id"],"target":"coordination.conversations","targetColumns":["data_space_id","id"]},{"name":"p_8fdbd3a56a4a756e50_fk","columns":["data_space_id","supersedes_message_id"],"target":"coordination.messages","targetColumns":["data_space_id","id"]},{"name":"p_a33e1dd63e39bb4482_fk","columns":["author_actor_id"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_f4b298a967ad8f3dbc_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_c0c81ef6228e5c0a1e_fk","columns":["message_kind_version_id","message_kind"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]},{"name":"p_f90d72c0e5224b40d2_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("coordination.messages", messages);
