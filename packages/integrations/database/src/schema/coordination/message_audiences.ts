import { uuid, text, timestamp, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { coordinationSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const messageAudiences = coordinationSchema.table("message_audiences", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  audience_purpose: text("audience_purpose").notNull(),
  granted_at: timestamp("granted_at", { withTimezone: true, precision: 6, mode: "string" }),
  revoked_at: timestamp("revoked_at", { withTimezone: true, precision: 6, mode: "string" }),
  message_id: uuid("message_id").notNull(),
  actor_id: uuid("actor_id").notNull(),
  projection_version_id: uuid("projection_version_id").notNull(),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_ab6c31753ff9833805_ck", columns: [t.id] }),
  uniqueIndex("p_4d5779b9dfe77e20a2_ix").on(t.public_id),
  uniqueIndex("p_c54bfc59923333e160_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_4a500a38fe82c1187e_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_f527b4138b220f6193_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_83eb6b03b738e9ffd9_ix").on(t.record_reference_id),
  index("p_b104b5ef1f86a489d1_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_34c70ddb2394e38e26_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_9556a504408b94adde_ix").on(t.data_space_id, t.actor_id, t.id),
  index("p_3e0d06c213c7748c72_ix").on(t.data_space_id, t.projection_version_id, t.id),
  index("p_10ac3be82f55758dd3_ix").on(t.data_space_id, t.created_at, t.id),
  uniqueIndex("p_73a0f4533908fbef90_ix").on(t.data_space_id, t.message_id, t.actor_id, t.audience_purpose),
  check("p_511252812e40badb7c_ck", sql.raw("reference_kind_key = 'coordination.message_audiences'")),
  check("p_38e332c4346391010f_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_8ca381612017592a98_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_53dc96e9bfee54d428_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_d1974a252f49c9f8a4_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_b840dd90b40cc227ff_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_5726a634291da9f722_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_95ec7108b9a58b4c1c_ck", sql.raw("\"audience_purpose\" IS NULL OR btrim(\"audience_purpose\") <> ''")),
  check("p_7405db9fd8e974ba9a_ck", sql.raw("\"granted_at\" IS NULL OR isfinite(\"granted_at\")")),
  check("p_10a24b34b85a6dbf3e_ck", sql.raw("\"revoked_at\" IS NULL OR isfinite(\"revoked_at\")")),
  check("p_df351b2ff5e79a090d_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_4359d51255b4468601_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_4cf1a6df1490427761_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_b542bae44551ae8794_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_ff17f5da17ebb4177f_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_df3c67356dfb4d1e35_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_5bca4fd34ce5790cf1_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_8b4179f59db35dbe80_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_d3bdef519cd94767f9_fk","columns":["data_space_id","message_id"],"target":"coordination.messages","targetColumns":["data_space_id","id"]},{"name":"p_136679212caf3ea1b9_fk","columns":["actor_id"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_0ac4b00122e4ffb372_fk","columns":["data_space_id","projection_version_id"],"target":"iam.field_projection_versions","targetColumns":["data_space_id","id"]},{"name":"p_ac73a4a232bea40f47_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_632d99a6b7e488046f_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("coordination.message_audiences", messageAudiences);
