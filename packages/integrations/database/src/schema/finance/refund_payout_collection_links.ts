import { uuid, text, numeric, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { financeSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const refundPayoutCollectionLinks = financeSchema.table("refund_payout_collection_links", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  source_issuer_party_id: uuid("source_issuer_party_id"),
  source_author_label: text("source_author_label"),
  refund_payout_id: uuid("refund_payout_id").notNull(),
  collection_id: uuid("collection_id").notNull(),
  association_basis: text("association_basis").notNull(),
  mapping_state_code: text("mapping_state_code").notNull(),
  returned_amount: numeric("returned_amount", { precision: 24, scale: 6 }),
  currency_code: text("currency_code"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  mapping_state_code_version_id: uuid("mapping_state_code_version_id").notNull(),
}, t => [
  primaryKey({ name: "p_b99c31ad81840afede_ck", columns: [t.id] }),
  uniqueIndex("p_c04c6346b617327e08_ix").on(t.public_id),
  uniqueIndex("p_1aa161eaf0de7fa1e3_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_302b23b0eb7fdf5b14_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_1ca1f3d862bbcd3808_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_f6c8261592c9d1f1d7_ix").on(t.record_reference_id),
  index("p_c79c382fff72e8906d_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_ceda866f18be2f82fb_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_67d3ccb31bb53f7bf6_ix").on(t.data_space_id, t.source_issuer_party_id, t.id).where(sql.raw("source_issuer_party_id IS NOT NULL")),
  index("p_f4bc35ddc5a9bcec6c_ix").on(t.data_space_id, t.refund_payout_id, t.id),
  index("p_af149eaf1d6df8e81a_ix").on(t.data_space_id, t.collection_id, t.id),
  index("p_9450b9cb408374cbda_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_a5aa3a992e11270a25_ck", sql.raw("reference_kind_key = 'finance.refund_payout_collection_links'")),
  check("p_4ee19b56eae62d8978_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_13787eaf7c399ea929_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_44931ef58cd4227d6d_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_b194a76ab2f9a936fb_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_092db292e49209c2ea_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_8feb495adc7678d8fd_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_e3d7652e82b9b739ea_ck", sql.raw("\"source_author_label\" IS NULL OR btrim(\"source_author_label\") <> ''")),
  check("p_c56476ece62659d527_ck", sql.raw("\"association_basis\" IS NULL OR btrim(\"association_basis\") <> ''")),
  check("p_02125c39efff95a0cc_ck", sql.raw("\"mapping_state_code\" IS NULL OR btrim(\"mapping_state_code\") <> ''")),
  check("p_5a3d708e57f7ec5948_ck", sql.raw("\"returned_amount\" IS NULL OR \"returned_amount\" NOT IN ('NaN'::numeric, 'Infinity'::numeric, '-Infinity'::numeric)")),
  check("p_24d9c9c47013026230_ck", sql.raw("\"currency_code\" IS NULL OR btrim(\"currency_code\") <> ''")),
  check("p_571258dc6643594358_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  ...foreignKeys(t, [{"name":"p_653015540479b3e21c_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_903b700556c6123c78_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_ae31d2806e116955dc_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_382b82eefca7815dd5_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_9fbe55997a2e79b61c_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_106775797c0a202376_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_115e40dda5f67e40c1_fk","columns":["data_space_id","source_issuer_party_id"],"target":"organisation.parties","targetColumns":["data_space_id","id"]},{"name":"p_9855d8806e1d96335c_fk","columns":["data_space_id","refund_payout_id"],"target":"finance.refund_payouts","targetColumns":["data_space_id","id"]},{"name":"p_136e2abb6ab21954a1_fk","columns":["data_space_id","collection_id"],"target":"finance.collections","targetColumns":["data_space_id","id"]},{"name":"p_e38e4b6d01eb806a5d_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_a1b793d0e31c0bacac_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]},{"name":"p_1c89347d4eef2801de_fk","columns":["mapping_state_code_version_id","mapping_state_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("finance.refund_payout_collection_links", refundPayoutCollectionLinks);
