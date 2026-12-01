import { uuid, text, timestamp, date, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { organisationSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const credentialReviewItems = organisationSchema.table("credential_review_items", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  review_reason: text("review_reason").notNull(),
  due_on: date("due_on", { mode: "string" }),
  responsible_function: text("responsible_function"),
  review_result: text("review_result"),
  completed_at: timestamp("completed_at", { withTimezone: true, precision: 6, mode: "string" }),
  credential_id: uuid("credential_id").notNull(),
  check_id: uuid("check_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_81989353ec01e1e767_ck", columns: [t.id] }),
  uniqueIndex("p_bd3ea872b2ca45265a_ix").on(t.public_id),
  uniqueIndex("p_26aef37ad4b3b624bd_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_7a87f1376e192b610a_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_2b948558430ea18b0a_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_6e7ca71b52814a3d2c_ix").on(t.record_reference_id),
  index("p_fa781ac1c7a71f753a_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_264c88cde81c3cd8f0_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_98a446e7eb16f8e407_ix").on(t.data_space_id, t.credential_id, t.id),
  index("p_befc0d11de4146f2e7_ix").on(t.data_space_id, t.check_id, t.id).where(sql.raw("check_id IS NOT NULL")),
  index("p_6be3a5a09dfcc33184_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_0ca2d43efe79db3b19_ck", sql.raw("reference_kind_key = 'organisation.credential_review_items'")),
  check("p_7d1af24f79b63c28a1_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_ce29e48a3f02ec4e30_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_bd33618f6b23affd17_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_37b2152f39ac0e01b3_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_5f21054d6758c534e1_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_7584463ff3b94558e6_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_b0f19807580cc01f31_ck", sql.raw("\"review_reason\" IS NULL OR btrim(\"review_reason\") <> ''")),
  check("p_593ee19aac3f53c249_ck", sql.raw("\"due_on\" IS NULL OR isfinite(\"due_on\")")),
  check("p_1b8359916262eff87c_ck", sql.raw("\"responsible_function\" IS NULL OR btrim(\"responsible_function\") <> ''")),
  check("p_661ef6f760476463e8_ck", sql.raw("\"review_result\" IS NULL OR btrim(\"review_result\") <> ''")),
  check("p_64e2af6812c3592679_ck", sql.raw("\"completed_at\" IS NULL OR isfinite(\"completed_at\")")),
  check("p_afa9e224a86a422f58_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_c77692fee2fa438653_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_82a4da5821f2acb903_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_e91f15a1e76e4970cc_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_a8a6381a0184a19dc8_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_e6398ac321aa0282c5_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_dc33ac81871a5bd52f_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_94a460a3f0f24a5840_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_fb26ad9f7f5c4c362c_fk","columns":["data_space_id","credential_id"],"target":"organisation.professional_credentials","targetColumns":["data_space_id","id"]},{"name":"p_4a871ab0aa8d1c2458_fk","columns":["data_space_id","check_id"],"target":"organisation.credential_checks","targetColumns":["data_space_id","id"]},{"name":"p_e951dc22d8e96863eb_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_1d6cbb7bf4bff563d3_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("organisation.credential_review_items", credentialReviewItems);
