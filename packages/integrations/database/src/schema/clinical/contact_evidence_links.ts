import { uuid, text, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { clinicalSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const contactEvidenceLinks = clinicalSchema.table("contact_evidence_links", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  source_issuer_party_id: uuid("source_issuer_party_id"),
  source_author_label: text("source_author_label"),
  clinical_contact_id: uuid("clinical_contact_id").notNull(),
  evidence_version_id: uuid("evidence_version_id").notNull(),
  association_basis: text("association_basis").notNull(),
  documentation_purpose_code: text("documentation_purpose_code").notNull(),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  documentation_purpose_code_version_id: uuid("documentation_purpose_code_version_id").notNull(),
}, t => [
  primaryKey({ name: "p_f3e4b6863136f3ca25_ck", columns: [t.id] }),
  uniqueIndex("p_933d6accba3b895182_ix").on(t.public_id),
  uniqueIndex("p_867fac8190091aface_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_1f244d617dbda64785_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_30cdb74129d89256aa_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_24a6d03633ad14e81b_ix").on(t.record_reference_id),
  index("p_20e796a769771dfed4_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_36fc29cf60b8259b89_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_c3a9ed8eacf5e3fe67_ix").on(t.data_space_id, t.source_issuer_party_id, t.id).where(sql.raw("source_issuer_party_id IS NOT NULL")),
  index("p_6ba760aaaef82d8599_ix").on(t.data_space_id, t.clinical_contact_id, t.id),
  index("p_b8656baf59cb23932f_ix").on(t.data_space_id, t.evidence_version_id, t.id),
  index("p_71a9ac408c7eb5277a_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_dbc2c0dbb83443672f_ck", sql.raw("reference_kind_key = 'clinical.contact_evidence_links'")),
  check("p_26378191e09899477b_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_83a9c2fe86e4377fac_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_ebbe7f871f6d6a8353_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_92d6c12912f8bbae29_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_aacda37c0ff5365099_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_28f6659d7b95a90b40_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_7efb02850ed54d223c_ck", sql.raw("\"source_author_label\" IS NULL OR btrim(\"source_author_label\") <> ''")),
  check("p_4ed52a8b9f01d4a496_ck", sql.raw("\"association_basis\" IS NULL OR btrim(\"association_basis\") <> ''")),
  check("p_5fe591cf941a0cf950_ck", sql.raw("\"documentation_purpose_code\" IS NULL OR btrim(\"documentation_purpose_code\") <> ''")),
  check("p_1398115c26c4ea291e_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  ...foreignKeys(t, [{"name":"p_9e2a4e2a9680fa9212_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_a1e68e3ce3a5b5b510_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_b75fe12d4c13b1a439_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_8bdafe2b116a10989e_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_ab6f8f2ab271a1f421_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_42887cd9ef86407ab3_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_27d4f7d458bd032e74_fk","columns":["data_space_id","source_issuer_party_id"],"target":"organisation.parties","targetColumns":["data_space_id","id"]},{"name":"p_882d3342028dba2982_fk","columns":["data_space_id","clinical_contact_id"],"target":"clinical.clinical_contacts","targetColumns":["data_space_id","id"]},{"name":"p_eddaf6b39ab083abfd_fk","columns":["data_space_id","evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_aee4c34678633a8074_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_414d004fec205aff91_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]},{"name":"p_0f0b38bd0762ed894f_fk","columns":["documentation_purpose_code_version_id","documentation_purpose_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("clinical.contact_evidence_links", contactEvidenceLinks);
