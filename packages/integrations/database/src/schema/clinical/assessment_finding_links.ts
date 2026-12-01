import { uuid, text, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { clinicalSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const assessmentFindingLinks = clinicalSchema.table("assessment_finding_links", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  source_issuer_party_id: uuid("source_issuer_party_id"),
  source_author_label: text("source_author_label"),
  clinical_assessment_id: uuid("clinical_assessment_id").notNull(),
  finding_id: uuid("finding_id").notNull(),
  association_basis: text("association_basis").notNull(),
  considered_scope_note: text("considered_scope_note"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
}, t => [
  primaryKey({ name: "p_be5161f9f6fc31bb56_ck", columns: [t.id] }),
  uniqueIndex("p_1acd2be7b461fd3974_ix").on(t.public_id),
  uniqueIndex("p_925b8699f19cfe5a61_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_ddd9582d79a0f00525_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_1864fee758f0091381_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_2bbadc23329c8bca8c_ix").on(t.record_reference_id),
  index("p_d22256a130d5357bc7_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_0721bb27e31d23451b_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_cc1a72bf4d02ee0b26_ix").on(t.data_space_id, t.source_issuer_party_id, t.id).where(sql.raw("source_issuer_party_id IS NOT NULL")),
  index("p_89bd34ed30f2bca167_ix").on(t.data_space_id, t.clinical_assessment_id, t.id),
  index("p_5fb9cf075f4d3e6b73_ix").on(t.data_space_id, t.finding_id, t.id),
  index("p_0c0f1ff518d8888ca8_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_f8fd90adecb70937c8_ck", sql.raw("reference_kind_key = 'clinical.assessment_finding_links'")),
  check("p_1a9613d80a9c8ec800_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_b4f3fc5c145989529d_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_6d5e89c5767cc123e8_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_ef6d896dabc38e2b87_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_e78278beed7fd3efc0_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_1dc2cd3c4ddff9c6a1_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_51ba339522097f260d_ck", sql.raw("\"source_author_label\" IS NULL OR btrim(\"source_author_label\") <> ''")),
  check("p_c0d9d581279f3ace89_ck", sql.raw("\"association_basis\" IS NULL OR btrim(\"association_basis\") <> ''")),
  check("p_179693726bb14347b0_ck", sql.raw("\"considered_scope_note\" IS NULL OR btrim(\"considered_scope_note\") <> ''")),
  check("p_a21e82069faa7ed2d9_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  ...foreignKeys(t, [{"name":"p_69fd8b9292a0a3557f_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_264b3215a010768e0a_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_75d8007ac97b751881_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_4fcfedc071a40c4456_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_6ebbe6db05fe5bcd7d_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_7b93b877ee3d153448_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_3913a4ff78a72303c4_fk","columns":["data_space_id","source_issuer_party_id"],"target":"organisation.parties","targetColumns":["data_space_id","id"]},{"name":"p_6e3dff31164c7ae261_fk","columns":["data_space_id","clinical_assessment_id"],"target":"clinical.clinical_assessments","targetColumns":["data_space_id","id"]},{"name":"p_092cd57822915e3bd8_fk","columns":["data_space_id","finding_id"],"target":"clinical.findings","targetColumns":["data_space_id","id"]},{"name":"p_a6965cd50fcb2e417e_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_3f8c936f41cef7d914_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("clinical.assessment_finding_links", assessmentFindingLinks);
