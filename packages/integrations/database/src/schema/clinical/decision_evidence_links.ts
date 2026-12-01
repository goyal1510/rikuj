import { uuid, text, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { clinicalSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const decisionEvidenceLinks = clinicalSchema.table("decision_evidence_links", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  source_issuer_party_id: uuid("source_issuer_party_id"),
  source_author_label: text("source_author_label"),
  scoped_care_decision_id: uuid("scoped_care_decision_id").notNull(),
  evidence_version_id: uuid("evidence_version_id").notNull(),
  association_basis: text("association_basis").notNull(),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
}, t => [
  primaryKey({ name: "p_dbb204e14099079c69_ck", columns: [t.id] }),
  uniqueIndex("p_f48b2ca1d3fc5f41ca_ix").on(t.public_id),
  uniqueIndex("p_4730955e8d3bbe97dc_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_39e64d5bffef16125b_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_9603bac57d6dc21b91_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_99f30dc795ef9deddf_ix").on(t.record_reference_id),
  index("p_783ea931cf7977e745_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_d732c9df26b4ea07a5_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_f0abe4d2a59fec9a1f_ix").on(t.data_space_id, t.source_issuer_party_id, t.id).where(sql.raw("source_issuer_party_id IS NOT NULL")),
  index("p_55e2fb6d481fbf152d_ix").on(t.data_space_id, t.scoped_care_decision_id, t.id),
  index("p_db2ac358140e9c1883_ix").on(t.data_space_id, t.evidence_version_id, t.id),
  index("p_60450ee26c3dcfee68_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_c9986e07faa09e092e_ck", sql.raw("reference_kind_key = 'clinical.decision_evidence_links'")),
  check("p_1b03adf66aabd201ab_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_fd141833fcb2499ac1_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_ba5076819d00f59df7_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_8d29a4544aafb397d2_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_186e835d9fa576a4bd_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_773a59060ea85638c2_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_facabc3ec6f28c8eec_ck", sql.raw("\"source_author_label\" IS NULL OR btrim(\"source_author_label\") <> ''")),
  check("p_cc9b6cfd96c73f8312_ck", sql.raw("\"association_basis\" IS NULL OR btrim(\"association_basis\") <> ''")),
  check("p_8e7763533feec23ab0_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  ...foreignKeys(t, [{"name":"p_538ac05255e3631f48_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_2a1152d7d10ce3ecf9_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_16c89a1cba7d6848bc_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_22e066326865dadbda_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_d0b19446fb602def3a_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_d36b7e30e2427fd0b5_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_45949a85c317866616_fk","columns":["data_space_id","source_issuer_party_id"],"target":"organisation.parties","targetColumns":["data_space_id","id"]},{"name":"p_c4485bf512a026ce90_fk","columns":["data_space_id","scoped_care_decision_id"],"target":"clinical.scoped_care_decisions","targetColumns":["data_space_id","id"]},{"name":"p_54274d29931cf1e7f8_fk","columns":["data_space_id","evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_023989045374665706_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_4e5ace8fb7a60c47aa_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("clinical.decision_evidence_links", decisionEvidenceLinks);
