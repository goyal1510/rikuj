import { uuid, text, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { clinicalSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const reviewEvidenceLinks = clinicalSchema.table("review_evidence_links", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  source_issuer_party_id: uuid("source_issuer_party_id"),
  source_author_label: text("source_author_label"),
  clinical_review_id: uuid("clinical_review_id").notNull(),
  evidence_version_id: uuid("evidence_version_id").notNull(),
  reviewed_scope: text("reviewed_scope"),
  association_basis: text("association_basis").notNull(),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
}, t => [
  primaryKey({ name: "p_1aaefa2f93670481a4_ck", columns: [t.id] }),
  uniqueIndex("p_206f79d3cb3bc79eea_ix").on(t.public_id),
  uniqueIndex("p_99ec27268eb47b5f3f_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_0220aae9b7cdd3da8c_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_0635b545bd7e95cc08_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_d2f8ebf257dde645e9_ix").on(t.record_reference_id),
  index("p_cf7e221e7856505206_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_2c8147e91bc6d46572_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_2a954a01a2e804418e_ix").on(t.data_space_id, t.source_issuer_party_id, t.id).where(sql.raw("source_issuer_party_id IS NOT NULL")),
  index("p_763d694829839ae22a_ix").on(t.data_space_id, t.clinical_review_id, t.id),
  index("p_2c6ca18989a5ea4586_ix").on(t.data_space_id, t.evidence_version_id, t.id),
  index("p_671f296778e53df657_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_e925ddb0899d49cf34_ck", sql.raw("reference_kind_key = 'clinical.review_evidence_links'")),
  check("p_3f15fa979df3734598_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_fa87f8d9fb735b083d_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_b6cc1b4a48aa1379df_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_0f5c36ad07a680bd6c_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_3a728100b51b58e832_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_884076bff96f625a94_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_638d08cdf2ae9e9767_ck", sql.raw("\"source_author_label\" IS NULL OR btrim(\"source_author_label\") <> ''")),
  check("p_0d605afea92e1d1aa5_ck", sql.raw("\"reviewed_scope\" IS NULL OR btrim(\"reviewed_scope\") <> ''")),
  check("p_5e6c6262c28eaa853d_ck", sql.raw("\"association_basis\" IS NULL OR btrim(\"association_basis\") <> ''")),
  check("p_8a560d67bd3bec730f_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  ...foreignKeys(t, [{"name":"p_33b0c42a81ec370977_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_408d186d37faf25bb9_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_a043265f2b02f42714_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_c896a2a1dbd6ecdff2_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_56ef20e8daea34043a_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_9870731962234a4089_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_19e062291ae0de19db_fk","columns":["data_space_id","source_issuer_party_id"],"target":"organisation.parties","targetColumns":["data_space_id","id"]},{"name":"p_e2d69b23ce12142263_fk","columns":["data_space_id","clinical_review_id"],"target":"clinical.clinical_reviews","targetColumns":["data_space_id","id"]},{"name":"p_18bb35065b53e47b82_fk","columns":["data_space_id","evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_249383e20a7b7fd313_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_f7edbda6936b4791d3_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("clinical.review_evidence_links", reviewEvidenceLinks);
