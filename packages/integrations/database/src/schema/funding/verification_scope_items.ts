import { uuid, text, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { fundingSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const verificationScopeItems = fundingSchema.table("verification_scope_items", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  scope_kind_code: text("scope_kind_code").notNull(),
  scope_basis: text("scope_basis").notNull(),
  verification_id: uuid("verification_id").notNull(),
  site_id: uuid("site_id"),
  service_offer_id: uuid("service_offer_id"),
  order_item_id: uuid("order_item_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  scope_kind_code_version_id: uuid("scope_kind_code_version_id").notNull(),
}, t => [
  primaryKey({ name: "p_322c9cd4c54b552df0_ck", columns: [t.id] }),
  uniqueIndex("p_793c032265e5cf29f9_ix").on(t.public_id),
  uniqueIndex("p_b983305baeaa4cfadf_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_e19ff6ef51f8d90ae6_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_cfb6a5c59e6ef5b5f0_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_a12d4ae3c3122bd1c7_ix").on(t.record_reference_id),
  index("p_527bb291875f09a010_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_425abf58e8391cadd3_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_ed449077954264cb37_ix").on(t.data_space_id, t.verification_id, t.id),
  index("p_40886aa4863375ab99_ix").on(t.data_space_id, t.site_id, t.id).where(sql.raw("site_id IS NOT NULL")),
  index("p_be4a567b5cf37d1a1f_ix").on(t.data_space_id, t.service_offer_id, t.id).where(sql.raw("service_offer_id IS NOT NULL")),
  index("p_c5a58848e8978380f1_ix").on(t.data_space_id, t.order_item_id, t.id).where(sql.raw("order_item_id IS NOT NULL")),
  index("p_f290785e9766be0aeb_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_68f96420f90c0fb902_ck", sql.raw("reference_kind_key = 'funding.verification_scope_items'")),
  check("p_db8f8aad90306e0a1c_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_0d85bffefcdbcb937e_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_1f943c20458fa0cccc_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_7e4c6dcef1ae523fab_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_89e3e3b159de3a5f9d_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_6fe34d43f5df52dd70_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_126cd824d6dd701ffc_ck", sql.raw("\"scope_kind_code\" IS NULL OR btrim(\"scope_kind_code\") <> ''")),
  check("p_49910cebac024a51e1_ck", sql.raw("\"scope_basis\" IS NULL OR btrim(\"scope_basis\") <> ''")),
  check("p_2b5ecd4ca26dd951c8_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  ...foreignKeys(t, [{"name":"p_b66c558066ea934397_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_9c800fe88151588607_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_0e4b2fe5c9190fda6a_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_09f6e9c57510ee49e0_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_042f92f2ab67dda141_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_20bea4d6d70dd2e0a1_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_00c38655dbc326f588_fk","columns":["data_space_id","verification_id"],"target":"funding.eligibility_verifications","targetColumns":["data_space_id","id"]},{"name":"p_ccbc4546f0980a2b5a_fk","columns":["data_space_id","site_id"],"target":"organisation.sites","targetColumns":["data_space_id","id"]},{"name":"p_fccd8341b01f6c52ef_fk","columns":["data_space_id","service_offer_id"],"target":"organisation.service_offers","targetColumns":["data_space_id","id"]},{"name":"p_f6d02710011ec50e8a_fk","columns":["data_space_id","order_item_id"],"target":"clinical.order_items","targetColumns":["data_space_id","id"]},{"name":"p_db49b5e9564c2d03e3_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_6261e7d82477fe433f_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]},{"name":"p_0cf23f0ec83b540b0a_fk","columns":["scope_kind_code_version_id","scope_kind_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("funding.verification_scope_items", verificationScopeItems);
