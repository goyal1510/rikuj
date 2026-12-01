import { uuid, text, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { fundingSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const claimDocumentLinks = fundingSchema.table("claim_document_links", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  document_purpose: text("document_purpose").notNull(),
  service_window_context: text("service_window_context"),
  accepted_source_context: text("accepted_source_context"),
  packet_version_id: uuid("packet_version_id").notNull(),
  evidence_version_id: uuid("evidence_version_id").notNull(),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
}, t => [
  primaryKey({ name: "p_aca900b75b58c1faf5_ck", columns: [t.id] }),
  uniqueIndex("p_db883183e50b822898_ix").on(t.public_id),
  uniqueIndex("p_96bf12244b5b91beb4_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_a26e1be064ba681732_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_2fa0303d5bbe183e00_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_b726cedfeba9de9bbc_ix").on(t.record_reference_id),
  index("p_beb0248a6b4d05ff0d_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_7c71fc4622a632bafd_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_ab2911a20a492efdc9_ix").on(t.data_space_id, t.evidence_version_id, t.id),
  index("p_cb06c6d8b864c71f74_ix").on(t.data_space_id, t.created_at, t.id),
  uniqueIndex("p_945caf999dbb5b4f99_ix").on(t.data_space_id, t.packet_version_id, t.evidence_version_id, t.document_purpose),
  check("p_6038f413fd9166fee9_ck", sql.raw("reference_kind_key = 'funding.claim_document_links'")),
  check("p_4bfbb8fdbef9dddbcf_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_a41b51a5ce3336c24b_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_4661d373c5a695faf3_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_cb851c706aed6de45d_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_b95264905d6d9b6b19_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_957df110b5ddb679d7_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_3f24ad839a77f18222_ck", sql.raw("\"document_purpose\" IS NULL OR btrim(\"document_purpose\") <> ''")),
  check("p_ae6ed38c536a498b30_ck", sql.raw("\"service_window_context\" IS NULL OR btrim(\"service_window_context\") <> ''")),
  check("p_fe7913f2238f5d2695_ck", sql.raw("\"accepted_source_context\" IS NULL OR btrim(\"accepted_source_context\") <> ''")),
  check("p_71f5aa8821e64155f9_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  ...foreignKeys(t, [{"name":"p_1b48573c1bbe89af6a_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_9cc238aece695b0471_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_1eaec10955263c0d51_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_66429047d81fb09b59_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_5373d58fddb032abe6_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_23610772d4e083cdf1_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_6cfe8090045be61931_fk","columns":["data_space_id","packet_version_id"],"target":"funding.claim_packet_versions","targetColumns":["data_space_id","id"]},{"name":"p_9d5eb68fd56d18da38_fk","columns":["data_space_id","evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_82b0ec2c28b915a681_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_04c6b3c4fe6ba1f3ea_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("funding.claim_document_links", claimDocumentLinks);
