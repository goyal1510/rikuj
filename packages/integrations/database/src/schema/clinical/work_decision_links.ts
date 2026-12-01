import { uuid, text, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { clinicalSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const workDecisionLinks = clinicalSchema.table("work_decision_links", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  source_issuer_party_id: uuid("source_issuer_party_id"),
  source_author_label: text("source_author_label"),
  performed_work_id: uuid("performed_work_id").notNull(),
  scoped_care_decision_id: uuid("scoped_care_decision_id").notNull(),
  association_basis: text("association_basis").notNull(),
  association_purpose_code: text("association_purpose_code").notNull(),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  association_purpose_code_version_id: uuid("association_purpose_code_version_id").notNull(),
}, t => [
  primaryKey({ name: "p_69b545dbf3a5889ef6_ck", columns: [t.id] }),
  uniqueIndex("p_a429fba2dc8fa204b8_ix").on(t.public_id),
  uniqueIndex("p_8539a5daa04c4b64ea_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_51e2db6cd5038c8308_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_d9629ed3e66cdf5264_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_0cc70bf7cae139c7e5_ix").on(t.record_reference_id),
  index("p_028c30946f0215c276_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_e6015874bb0e7e0a55_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_6c7cc8fc165ede3ca5_ix").on(t.data_space_id, t.source_issuer_party_id, t.id).where(sql.raw("source_issuer_party_id IS NOT NULL")),
  index("p_62822d0007f44167d5_ix").on(t.data_space_id, t.performed_work_id, t.id),
  index("p_55db4590671c4922f8_ix").on(t.data_space_id, t.scoped_care_decision_id, t.id),
  index("p_beace29994b76bd708_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_4268cf18efa0bd5a54_ck", sql.raw("reference_kind_key = 'clinical.work_decision_links'")),
  check("p_663e782b1be7964cbe_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_d90b5d9386d89cf4e1_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_a97a238c2d023486a9_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_40501bfb61fef0b1ab_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_b678e0c8df8d9776ad_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_5bbbc4f9005a076320_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_342bcbae8aa89b78d5_ck", sql.raw("\"source_author_label\" IS NULL OR btrim(\"source_author_label\") <> ''")),
  check("p_1f4bb4015876e61e08_ck", sql.raw("\"association_basis\" IS NULL OR btrim(\"association_basis\") <> ''")),
  check("p_01aeba80934a567051_ck", sql.raw("\"association_purpose_code\" IS NULL OR btrim(\"association_purpose_code\") <> ''")),
  check("p_78c151ac81c8aa0b30_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  ...foreignKeys(t, [{"name":"p_9872a4316ba0f8b6e2_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_ea248ff17646d7998a_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_e8cb72321a3362a5d2_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_c3ab305c73ff4ec37d_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_86e192cbabc2289b6c_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_50cb47237c2b48cc99_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_190e5013cea5d448ab_fk","columns":["data_space_id","source_issuer_party_id"],"target":"organisation.parties","targetColumns":["data_space_id","id"]},{"name":"p_4cb454845124fffbaf_fk","columns":["data_space_id","performed_work_id"],"target":"clinical.performed_works","targetColumns":["data_space_id","id"]},{"name":"p_8c8aa4130c7d71bf10_fk","columns":["data_space_id","scoped_care_decision_id"],"target":"clinical.scoped_care_decisions","targetColumns":["data_space_id","id"]},{"name":"p_1fc9f4856b68064ea1_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_c0dad60bc6e1a16093_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]},{"name":"p_ceaaf3553cbf424f39_fk","columns":["association_purpose_code_version_id","association_purpose_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("clinical.work_decision_links", workDecisionLinks);
