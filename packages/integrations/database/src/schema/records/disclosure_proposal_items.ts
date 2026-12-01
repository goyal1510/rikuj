import { uuid, text, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { recordsSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns, bigintString } from "../common.ts";

export const disclosureProposalItems = recordsSchema.table("disclosure_proposal_items", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  document_selection_note: text("document_selection_note"),
  page_start: bigintString("page_start"),
  page_end: bigintString("page_end"),
  proposal_version_id: uuid("proposal_version_id").notNull(),
  source_reference_id: uuid("source_reference_id").notNull(),
  field_projection_version_id: uuid("field_projection_version_id"),
  derivative_evidence_version_id: uuid("derivative_evidence_version_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
}, t => [
  primaryKey({ name: "p_00e1e0427870fb722a_ck", columns: [t.id] }),
  uniqueIndex("p_e0df3845969031983c_ix").on(t.public_id),
  uniqueIndex("p_7ffcb16bb3298ac1c4_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_1c9a6f30677fafd65e_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_18611a5b02daa75d30_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_18ac6b38c1685acdcf_ix").on(t.record_reference_id),
  index("p_06a24b667f9e244c51_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_6e20b1f78c15ba959c_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_8dd786a7d7a5f65f65_ix").on(t.data_space_id, t.proposal_version_id, t.id),
  index("p_3436326f49d1e4f706_ix").on(t.data_space_id, t.source_reference_id, t.id),
  index("p_72cacb28a94fb311e0_ix").on(t.data_space_id, t.field_projection_version_id, t.id).where(sql.raw("field_projection_version_id IS NOT NULL")),
  index("p_ea52bb7e57d5720c55_ix").on(t.data_space_id, t.derivative_evidence_version_id, t.id).where(sql.raw("derivative_evidence_version_id IS NOT NULL")),
  index("p_bc76e89489183a5110_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_0cf6dcb2d66fc129fb_ck", sql.raw("reference_kind_key = 'records.disclosure_proposal_items'")),
  check("p_dbf8f1f02e86a6f4d5_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_7476268beff3da7533_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_547b4d461bde3b501b_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_3540bb957e8f707496_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_6635de61dafbe13695_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_802bd49b79839ae6de_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_86f43f385bf162d7f1_ck", sql.raw("\"document_selection_note\" IS NULL OR btrim(\"document_selection_note\") <> ''")),
  check("p_5ec2a7c47ffb24902d_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  ...foreignKeys(t, [{"name":"p_dd4544e7c3b6b0b315_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_4dffa0914179209158_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_8e997bc3f13111cf30_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_9a7bbc8cc3e377bc98_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_6e8c9b5059bd4554a4_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_c280cec705861a5c88_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_30107388ca87f13fdc_fk","columns":["data_space_id","proposal_version_id"],"target":"records.disclosure_proposal_versions","targetColumns":["data_space_id","id"]},{"name":"p_8e7ab1ae517db98fcb_fk","columns":["source_reference_id"],"target":"platform.record_references","targetColumns":["id"]},{"name":"p_94788c97bee3c8d593_fk","columns":["data_space_id","field_projection_version_id"],"target":"iam.field_projection_versions","targetColumns":["data_space_id","id"]},{"name":"p_7a6b83a97f0751c498_fk","columns":["data_space_id","derivative_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_2b590fc015876c8ea6_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_4221cd0b36559b9c8b_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("records.disclosure_proposal_items", disclosureProposalItems);
