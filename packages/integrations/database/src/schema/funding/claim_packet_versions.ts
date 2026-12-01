import { uuid, text, timestamp, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { fundingSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const claimPacketVersions = fundingSchema.table("claim_packet_versions", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  prepared_at: timestamp("prepared_at", { withTimezone: true, precision: 6, mode: "string" }),
  packet_purpose: text("packet_purpose").notNull(),
  document_completeness_context: text("document_completeness_context"),
  revision_reason: text("revision_reason"),
  case_id: uuid("case_id").notNull(),
  previous_packet_id: uuid("previous_packet_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_26f39e50ca91fd7dc5_ck", columns: [t.id] }),
  uniqueIndex("p_8549f03816e7e6e461_ix").on(t.public_id),
  uniqueIndex("p_4da0f251e478e1631d_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_9ad190881e8cadfc62_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_a2a13287f5acd8ea79_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_ab367533b3eb70db2b_ix").on(t.record_reference_id),
  index("p_eacddf0f34f638fd13_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_fab697bb6f886fe80c_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_a46668b2f0954801a1_ix").on(t.data_space_id, t.case_id, t.id),
  index("p_ef601a39368cccbbfb_ix").on(t.data_space_id, t.previous_packet_id, t.id).where(sql.raw("previous_packet_id IS NOT NULL")),
  index("p_1ea9b4e055f207948b_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_257ef072dafb58a346_ck", sql.raw("reference_kind_key = 'funding.claim_packet_versions'")),
  check("p_8b49c6b4c87ef7a8c0_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_e13dcde62362ef0026_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_f888453f9d643a20ee_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_b78c439e6f87ba2f88_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_93e7a1fda0f1265150_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_892c7342d387252885_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_04283a9763c91a6e28_ck", sql.raw("\"prepared_at\" IS NULL OR isfinite(\"prepared_at\")")),
  check("p_e2e9f9bcc404a022f9_ck", sql.raw("\"packet_purpose\" IS NULL OR btrim(\"packet_purpose\") <> ''")),
  check("p_fd619a888964afe84d_ck", sql.raw("\"document_completeness_context\" IS NULL OR btrim(\"document_completeness_context\") <> ''")),
  check("p_0aa4aa01313903a449_ck", sql.raw("\"revision_reason\" IS NULL OR btrim(\"revision_reason\") <> ''")),
  check("p_6ea082268990195e02_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_6d080ea0877b960d46_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_dc823930318818dcf6_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_12a68966dc5f740b7e_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_bdf9e09783fa43d5ac_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_e09b3b290299014be1_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_9b34550818f0d49733_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_cd5238a1ff5c1629bc_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_954975c28803c4ac92_fk","columns":["data_space_id","case_id"],"target":"funding.claim_cases","targetColumns":["data_space_id","id"]},{"name":"p_5e2b418b07619c995f_fk","columns":["data_space_id","previous_packet_id"],"target":"funding.claim_packet_versions","targetColumns":["data_space_id","id"]},{"name":"p_9e098e75b3e2425ec6_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_c8d6587afbb5da71b1_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("funding.claim_packet_versions", claimPacketVersions);
