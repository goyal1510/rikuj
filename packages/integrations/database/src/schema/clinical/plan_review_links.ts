import { uuid, text, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { clinicalSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const planReviewLinks = clinicalSchema.table("plan_review_links", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  source_issuer_party_id: uuid("source_issuer_party_id"),
  source_author_label: text("source_author_label"),
  plan_version_id: uuid("plan_version_id").notNull(),
  clinical_review_id: uuid("clinical_review_id").notNull(),
  association_basis: text("association_basis").notNull(),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
}, t => [
  primaryKey({ name: "p_203fcfa2f92ebd7e2d_ck", columns: [t.id] }),
  uniqueIndex("p_f52f7503268ef509bb_ix").on(t.public_id),
  uniqueIndex("p_57561ae1ed779f6c63_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_64c81d0f302424e711_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_170fdf5a64ac0fa184_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_61024256601b8a5816_ix").on(t.record_reference_id),
  index("p_215294c4260dbcd321_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_b04f28fad7911eb0e5_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_1f6d395fd6350fcf86_ix").on(t.data_space_id, t.source_issuer_party_id, t.id).where(sql.raw("source_issuer_party_id IS NOT NULL")),
  index("p_18e73a345bcf9b76d9_ix").on(t.data_space_id, t.plan_version_id, t.id),
  index("p_0f6f215c1fba06ebdc_ix").on(t.data_space_id, t.clinical_review_id, t.id),
  index("p_cc145f0378db5fcfb9_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_4cda721455571c4007_ck", sql.raw("reference_kind_key = 'clinical.plan_review_links'")),
  check("p_4995f2c91397116b87_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_7953d838c2756ca169_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_4e17356e072d144b61_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_042f147926f0e24a53_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_dfe41285c7fcc56106_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_8fbab4939fc67eaeab_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_cf5377b4b2f7d35ac8_ck", sql.raw("\"source_author_label\" IS NULL OR btrim(\"source_author_label\") <> ''")),
  check("p_9a84ce5f2eb08edde5_ck", sql.raw("\"association_basis\" IS NULL OR btrim(\"association_basis\") <> ''")),
  check("p_e89617023e5c661523_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  ...foreignKeys(t, [{"name":"p_06c389387f692fbebc_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_fc4cacbb7a93dcf247_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_3d8ccd6f33cee45ba4_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_ba60bce01c92730686_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_e1743f1ae8204e957f_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_c93517f7ca8f181d2c_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_d0a8a4dd8845f1bfee_fk","columns":["data_space_id","source_issuer_party_id"],"target":"organisation.parties","targetColumns":["data_space_id","id"]},{"name":"p_3dde76259119248468_fk","columns":["data_space_id","plan_version_id"],"target":"clinical.plan_versions","targetColumns":["data_space_id","id"]},{"name":"p_53aa583000865e8a25_fk","columns":["data_space_id","clinical_review_id"],"target":"clinical.clinical_reviews","targetColumns":["data_space_id","id"]},{"name":"p_8ef0368377cb6bd6a8_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_3c8f8ac5ffa10974e8_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("clinical.plan_review_links", planReviewLinks);
