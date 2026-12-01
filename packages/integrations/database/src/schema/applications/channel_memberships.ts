import { uuid, text, timestamp, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { applicationsSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const channelMemberships = applicationsSchema.table("channel_memberships", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  channel_kind: text("channel_kind").notNull(),
  joined_at: timestamp("joined_at", { withTimezone: true, precision: 6, mode: "string" }),
  ended_at: timestamp("ended_at", { withTimezone: true, precision: 6, mode: "string" }),
  accepted_purpose: text("accepted_purpose").notNull(),
  actor_id: uuid("actor_id").notNull(),
  account_id: uuid("account_id"),
  representation_id: uuid("representation_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  channel_kind_version_id: uuid("channel_kind_version_id").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_6c96f97e8af9098977_ck", columns: [t.id] }),
  uniqueIndex("p_331596cb9de126ba62_ix").on(t.public_id),
  uniqueIndex("p_ff18533aab12a87c38_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_77fa76bb7f70639faf_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_cecc3ac01358ff3e0e_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_1f6b19ce25da1dc149_ix").on(t.record_reference_id),
  index("p_01c79aecad7fa02758_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_276854ce58a1f2cbec_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_6a01b1a41168ca86fe_ix").on(t.data_space_id, t.actor_id, t.id),
  index("p_8bda9f81cfb67c97e4_ix").on(t.data_space_id, t.account_id, t.id).where(sql.raw("account_id IS NOT NULL")),
  index("p_45d796d50635a36551_ix").on(t.data_space_id, t.representation_id, t.id).where(sql.raw("representation_id IS NOT NULL")),
  index("p_79328c72a5869fda88_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_158f1b071c99c237c8_ck", sql.raw("reference_kind_key = 'applications.channel_memberships'")),
  check("p_052e7ece03fd789bae_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_24e1c28faa3b5a6698_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_4dce73fc249006e9a4_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_be016d965e6365a60a_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_41beae3321cba5a914_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_ffad55ec874cea6282_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_669818c60a11059a68_ck", sql.raw("\"channel_kind\" IS NULL OR btrim(\"channel_kind\") <> ''")),
  check("p_8cad17e80d5635bd92_ck", sql.raw("\"joined_at\" IS NULL OR isfinite(\"joined_at\")")),
  check("p_6c09763a71cdd2e9c0_ck", sql.raw("\"ended_at\" IS NULL OR isfinite(\"ended_at\")")),
  check("p_7ad10ef09abd231ba0_ck", sql.raw("\"accepted_purpose\" IS NULL OR btrim(\"accepted_purpose\") <> ''")),
  check("p_3d2dba57f95fe9d3c3_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_8bd34b4f577fa4f5a6_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_b5b43046ed2792c61a_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_0fd8f5e0166f7d4395_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_7da910e517ddcfa388_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_685fad46b55f53e417_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_7fcb038551143fe23b_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_9cb5911fe337ddbe84_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_31d52799b33b198ec0_fk","columns":["actor_id"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_bd83031e08872d124d_fk","columns":["data_space_id","account_id"],"target":"commercial.customer_accounts","targetColumns":["data_space_id","id"]},{"name":"p_e3a5b9c980348de16c_fk","columns":["data_space_id","representation_id"],"target":"iam.subject_representation_grants","targetColumns":["data_space_id","id"]},{"name":"p_3f94726a979131c5b1_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_3243e07690d0fb8f45_fk","columns":["channel_kind_version_id","channel_kind"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]},{"name":"p_fd84dad40c088945b6_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("applications.channel_memberships", channelMemberships);
