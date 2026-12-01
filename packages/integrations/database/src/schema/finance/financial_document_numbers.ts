import { uuid, text, date, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { financeSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const financialDocumentNumbers = financeSchema.table("financial_document_numbers", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  document_kind: text("document_kind").notNull(),
  issuer_number: text("issuer_number").notNull(),
  sequence_period: text("sequence_period").notNull(),
  issued_on: date("issued_on", { mode: "string" }),
  revision_context: text("revision_context"),
  bill_id: uuid("bill_id"),
  issuer_party_id: uuid("issuer_party_id").notNull(),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  document_kind_version_id: uuid("document_kind_version_id").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_5eb87ddadfeef070b2_ck", columns: [t.id] }),
  uniqueIndex("p_25cb3dcac438348cea_ix").on(t.public_id),
  uniqueIndex("p_8621fde624c53d5860_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_4fc7e77597cfdddb48_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_3a5e6cd8a3f3f68710_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_45425677043871ddd4_ix").on(t.record_reference_id),
  index("p_edbdc664bcfd6c15c6_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_94aa5ab2a38527d7ed_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_24708418775eb2f846_ix").on(t.data_space_id, t.bill_id, t.id).where(sql.raw("bill_id IS NOT NULL")),
  index("p_0880deab77cb1a395c_ix").on(t.data_space_id, t.created_at, t.id),
  uniqueIndex("p_bc1c7588c36368565f_ix").on(t.data_space_id, t.issuer_party_id, t.document_kind, t.sequence_period, t.issuer_number),
  check("p_4e5937cc145af8b343_ck", sql.raw("reference_kind_key = 'finance.financial_document_numbers'")),
  check("p_a62b33cf6fd23dbf34_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_ad571f0f1988972f21_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_7deb21388a14b88e89_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_ee279d4541a0944652_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_7564221b2f772d4912_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_03b5051bf22f96fb02_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_02f4bbea00634146c9_ck", sql.raw("\"document_kind\" IS NULL OR btrim(\"document_kind\") <> ''")),
  check("p_7b1c566bc87be098a6_ck", sql.raw("\"issuer_number\" IS NULL OR btrim(\"issuer_number\") <> ''")),
  check("p_bd0dbb2a09d94fb81b_ck", sql.raw("\"sequence_period\" IS NULL OR btrim(\"sequence_period\") <> ''")),
  check("p_9d88168ec653a83b5d_ck", sql.raw("\"issued_on\" IS NULL OR isfinite(\"issued_on\")")),
  check("p_e9f1d8a2be0cc73aff_ck", sql.raw("\"revision_context\" IS NULL OR btrim(\"revision_context\") <> ''")),
  check("p_badac40d99e015ed29_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_44e97932a1e4534256_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_86fa78710f49de7219_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_bac1492cc88888d192_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_e181731e4c0750deca_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_ee85005d03b8c439a1_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_6c1f47de51764048ba_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_a9ba6afbf6960d345c_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_d7dc30965937509a35_fk","columns":["data_space_id","bill_id"],"target":"finance.bills","targetColumns":["data_space_id","id"]},{"name":"p_0615c3379338e2a5ab_fk","columns":["data_space_id","issuer_party_id"],"target":"organisation.parties","targetColumns":["data_space_id","id"]},{"name":"p_f7b25dc30ef0613afb_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_dadfc761905ec7e7bc_fk","columns":["document_kind_version_id","document_kind"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]},{"name":"p_54a2ef36253ffa89cd_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("finance.financial_document_numbers", financialDocumentNumbers);
