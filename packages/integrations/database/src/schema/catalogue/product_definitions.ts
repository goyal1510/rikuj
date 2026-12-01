import { uuid, text, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { catalogueSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const productDefinitions = catalogueSchema.table("product_definitions", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  source_issuer_party_id: uuid("source_issuer_party_id"),
  source_author_label: text("source_author_label"),
  product_name: text("product_name").notNull(),
  manufacturer_name: text("manufacturer_name"),
  model_reference: text("model_reference"),
  product_code: text("product_code"),
  product_code_system: text("product_code_system"),
  product_kind_code: text("product_kind_code"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  product_kind_code_version_id: uuid("product_kind_code_version_id"),
  product_code_version_id: uuid("product_code_version_id"),
}, t => [
  primaryKey({ name: "p_a3dbc3b893d9d54553_ck", columns: [t.id] }),
  uniqueIndex("p_c3c53efbec82b82818_ix").on(t.public_id),
  uniqueIndex("p_594f40341b9a1a1a12_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_eda5e8a09ebee672ff_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_8bbaa9b4f6e0abef35_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_13634250c73ddd7ad6_ix").on(t.record_reference_id),
  index("p_cb728e067ff961e5f8_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_19a8ac3ec3033ba44c_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_36f58419d4df3c3ee4_ix").on(t.data_space_id, t.source_issuer_party_id, t.id).where(sql.raw("source_issuer_party_id IS NOT NULL")),
  index("p_f1a6b1ddccd34b30af_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_040cf5b22091651442_ck", sql.raw("reference_kind_key = 'catalogue.product_definitions'")),
  check("p_619a6f9182bc7cf50d_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_38b1816062e05d24cb_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_f6a7b0a4bf9c0b3245_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_86069c6718381b92c9_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_2c2cd73f75f75fdb1c_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_37acc3f179c1278a96_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_e2cff3df57386a4d3f_ck", sql.raw("\"source_author_label\" IS NULL OR btrim(\"source_author_label\") <> ''")),
  check("p_9d0c66cc63da0395a5_ck", sql.raw("\"product_name\" IS NULL OR btrim(\"product_name\") <> ''")),
  check("p_0c6947aa20cb4db36c_ck", sql.raw("\"manufacturer_name\" IS NULL OR btrim(\"manufacturer_name\") <> ''")),
  check("p_9bea6e3e5230bb14ba_ck", sql.raw("\"model_reference\" IS NULL OR btrim(\"model_reference\") <> ''")),
  check("p_c240b58e4ab505d7ef_ck", sql.raw("\"product_code\" IS NULL OR btrim(\"product_code\") <> ''")),
  check("p_d902da7a468023ba32_ck", sql.raw("\"product_code_system\" IS NULL OR btrim(\"product_code_system\") <> ''")),
  check("p_b8c660378253ad2716_ck", sql.raw("\"product_kind_code\" IS NULL OR btrim(\"product_kind_code\") <> ''")),
  check("p_d55d81221138ba3b09_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  ...foreignKeys(t, [{"name":"p_25ae055bf64d9b6f0e_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_143ab607909ab30b57_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_c5006c2b3b825276ab_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_967a89483212ed2134_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_d7d75e4df505618ede_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_1695542a235a443649_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_f8936cf433c63f04a6_fk","columns":["data_space_id","source_issuer_party_id"],"target":"organisation.parties","targetColumns":["data_space_id","id"]},{"name":"p_c702fb84fa3bd5f030_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_0463753070486dafd3_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]},{"name":"p_59b336a43623b57f47_fk","columns":["product_kind_code_version_id","product_kind_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]},{"name":"p_3affb0ac3f3ec14c12_fk","columns":["product_code_version_id","product_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("catalogue.product_definitions", productDefinitions);
