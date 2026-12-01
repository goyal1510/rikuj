import { uuid, text, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { financeSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const estimateChargeLinks = financeSchema.table("estimate_charge_links", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  source_issuer_party_id: uuid("source_issuer_party_id"),
  source_author_label: text("source_author_label"),
  estimate_version_id: uuid("estimate_version_id").notNull(),
  charge_item_id: uuid("charge_item_id").notNull(),
  association_basis: text("association_basis").notNull(),
  pricing_relationship_note: text("pricing_relationship_note").notNull(),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
}, t => [
  primaryKey({ name: "p_9a6beb0c9e73ff0bd3_ck", columns: [t.id] }),
  uniqueIndex("p_6c7fa9637884d5e2f9_ix").on(t.public_id),
  uniqueIndex("p_a00de5caad1c301897_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_23c4b5d24d974ae97c_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_2de8b2d1bbaf24c8c3_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_82f3938de95462d80b_ix").on(t.record_reference_id),
  index("p_e38ebfa17cddf505e7_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_9de423f2b839b50b1b_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_164a98d73c6ba8631f_ix").on(t.data_space_id, t.source_issuer_party_id, t.id).where(sql.raw("source_issuer_party_id IS NOT NULL")),
  index("p_cf2373024a098cab87_ix").on(t.data_space_id, t.estimate_version_id, t.id),
  index("p_b367f5870a862a5e1e_ix").on(t.data_space_id, t.charge_item_id, t.id),
  index("p_998d675a5139643d67_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_140ee354ff711d5b67_ck", sql.raw("reference_kind_key = 'finance.estimate_charge_links'")),
  check("p_4704987e02a905a36a_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_fe78fa32cf9c68c79d_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_48c9bf72f4b03a5315_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_230e2131aac45db40c_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_b3a477e9b49b4606d7_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_03bae88abb4864873d_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_9a7d7ab3ff5e28618b_ck", sql.raw("\"source_author_label\" IS NULL OR btrim(\"source_author_label\") <> ''")),
  check("p_500caeccaa40729b66_ck", sql.raw("\"association_basis\" IS NULL OR btrim(\"association_basis\") <> ''")),
  check("p_1b09cf327cbda653ff_ck", sql.raw("\"pricing_relationship_note\" IS NULL OR btrim(\"pricing_relationship_note\") <> ''")),
  check("p_3eb3ca52800a88085c_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  ...foreignKeys(t, [{"name":"p_00a41465624cc6163f_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_ecf5c39699ae1f5754_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_896e2924c738f3f452_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_453e9b06b71e3e651a_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_8673e683f4feba35a1_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_9cb3e234fceb6632d9_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_d5ff5116e26f709ddf_fk","columns":["data_space_id","source_issuer_party_id"],"target":"organisation.parties","targetColumns":["data_space_id","id"]},{"name":"p_e64f6ea0a1578cac36_fk","columns":["data_space_id","estimate_version_id"],"target":"finance.estimate_versions","targetColumns":["data_space_id","id"]},{"name":"p_42fa8a556b9189ff57_fk","columns":["data_space_id","charge_item_id"],"target":"finance.charge_items","targetColumns":["data_space_id","id"]},{"name":"p_d45cb31608b06a4088_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_bdf40372ad45607f53_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("finance.estimate_charge_links", estimateChargeLinks);
