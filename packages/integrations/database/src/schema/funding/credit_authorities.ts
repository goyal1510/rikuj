import { uuid, text, date, numeric, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { fundingSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const creditAuthorities = fundingSchema.table("credit_authorities", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  source_authority_reference: text("source_authority_reference"),
  effective_from: date("effective_from", { mode: "string" }),
  effective_until: date("effective_until", { mode: "string" }),
  limit_amount: numeric("limit_amount", { precision: 24, scale: 6 }),
  currency_code: text("currency_code"),
  accepted_scope: text("accepted_scope").notNull(),
  agreement_version_id: uuid("agreement_version_id").notNull(),
  responsible_party_id: uuid("responsible_party_id").notNull(),
  evidence_version_id: uuid("evidence_version_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_73df529f636c90e0d2_ck", columns: [t.id] }),
  uniqueIndex("p_3ca311738c72cfe67a_ix").on(t.public_id),
  uniqueIndex("p_f49ef1d840cb069d65_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_e59ed45717bcfad82d_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_e4e13fc5c7596ab24f_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_b999f2ff89e454cf79_ix").on(t.record_reference_id),
  index("p_754f90ee187c5ecf03_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_ff61db81d3da1c9d20_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_c9622ec507c257afc3_ix").on(t.data_space_id, t.agreement_version_id, t.id),
  index("p_8b71465a14635ab2a9_ix").on(t.data_space_id, t.responsible_party_id, t.id),
  index("p_0d5b55e8279d1ceeb0_ix").on(t.data_space_id, t.evidence_version_id, t.id).where(sql.raw("evidence_version_id IS NOT NULL")),
  index("p_452d96c985fc5732e0_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_ccca058ceb0a9e1b8c_ck", sql.raw("reference_kind_key = 'funding.credit_authorities'")),
  check("p_197ff1a673bbaa3584_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_48ed99b61dd43009eb_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_1b90eab405691aab69_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_a9fd7799ec215b8ef1_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_87aef850417157fb87_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_7223a436c72e65df36_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_e5f9ac9c29b9478f8f_ck", sql.raw("\"source_authority_reference\" IS NULL OR btrim(\"source_authority_reference\") <> ''")),
  check("p_0ded6ac118edd408cb_ck", sql.raw("\"effective_from\" IS NULL OR isfinite(\"effective_from\")")),
  check("p_1ce8b577b979d6816d_ck", sql.raw("\"effective_until\" IS NULL OR isfinite(\"effective_until\")")),
  check("p_548665d9fdd94d9e7e_ck", sql.raw("\"limit_amount\" IS NULL OR \"limit_amount\" NOT IN ('NaN'::numeric, 'Infinity'::numeric, '-Infinity'::numeric)")),
  check("p_eb9cd77e05ab68aff4_ck", sql.raw("\"currency_code\" IS NULL OR btrim(\"currency_code\") <> ''")),
  check("p_1c9c456250c961e5da_ck", sql.raw("\"accepted_scope\" IS NULL OR btrim(\"accepted_scope\") <> ''")),
  check("p_68c2ec7cd7eebeba96_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_c5a85451258884ff40_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  check("p_0944029ae667d6cc47_ck", sql.raw("\"effective_until\" IS NULL OR \"effective_from\" IS NULL OR \"effective_until\" > \"effective_from\"")),
  ...foreignKeys(t, [{"name":"p_ceb1aa7d9410e08084_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_e1dd052773c5cd64bb_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_3ee1b8df0c10104376_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_5a03c4c607959fd5e8_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_d10581bf0170e24e07_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_c151b83aac99c1c187_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_a711bf0b80f989453b_fk","columns":["data_space_id","agreement_version_id"],"target":"commercial.agreement_versions","targetColumns":["data_space_id","id"]},{"name":"p_33dc235fa54e53a1b4_fk","columns":["data_space_id","responsible_party_id"],"target":"organisation.parties","targetColumns":["data_space_id","id"]},{"name":"p_41596bcc040e722899_fk","columns":["data_space_id","evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_90cba0baacacc6fd37_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_c4d049b6c721ba8621_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("funding.credit_authorities", creditAuthorities);
