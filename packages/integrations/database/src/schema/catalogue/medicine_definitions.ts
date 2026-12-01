import { uuid, text, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { catalogueSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const medicineDefinitions = catalogueSchema.table("medicine_definitions", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  source_code: text("source_code"),
  source_release: text("source_release"),
  generic_name: text("generic_name"),
  formulation_text: text("formulation_text"),
  strength_text: text("strength_text"),
  route_context: text("route_context"),
  product_id: uuid("product_id").notNull(),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
}, t => [
  primaryKey({ name: "p_0ad75e640d7cc9b34e_ck", columns: [t.id] }),
  uniqueIndex("p_7f8d8a5b13c3b3de84_ix").on(t.public_id),
  uniqueIndex("p_03b30d057077bd625a_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_915dca7aaf37dd2301_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_b3cd67847d849e14af_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_d7988576c88c0fbb2a_ix").on(t.record_reference_id),
  index("p_d8efcc127975fd3b4c_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_48a0a204dd06b06da4_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_a5a52dad0833290159_ix").on(t.data_space_id, t.product_id, t.id),
  index("p_ca4d80d8ef0c2bd950_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_7ec33806f5d4f22ec9_ck", sql.raw("reference_kind_key = 'catalogue.medicine_definitions'")),
  check("p_55eae6e90cfdbeb713_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_c40f5ba03167563f44_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_6d6066024d71159af1_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_768deb42520eabf2ff_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_6f720f4ba10893eb47_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_3784bc0d37aa24996d_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_72b2e8c768757963b5_ck", sql.raw("\"source_code\" IS NULL OR btrim(\"source_code\") <> ''")),
  check("p_27619642bb9baf5539_ck", sql.raw("\"source_release\" IS NULL OR btrim(\"source_release\") <> ''")),
  check("p_6c6207eac716cff305_ck", sql.raw("\"generic_name\" IS NULL OR btrim(\"generic_name\") <> ''")),
  check("p_0ac07462f702985825_ck", sql.raw("\"formulation_text\" IS NULL OR btrim(\"formulation_text\") <> ''")),
  check("p_c00086840f3bbec770_ck", sql.raw("\"strength_text\" IS NULL OR btrim(\"strength_text\") <> ''")),
  check("p_67ad2e6c21ed8937b0_ck", sql.raw("\"route_context\" IS NULL OR btrim(\"route_context\") <> ''")),
  check("p_7239cbd9590e0c1a7a_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  ...foreignKeys(t, [{"name":"p_538259216f33ce8743_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_e06e11beccdd000e40_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_9df4fd5b2730415cda_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_04b4da18c9e2103ee4_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_bd6bbe75b7460180d2_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_7118e55ee70e081410_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_ed19ea56630e8de46d_fk","columns":["data_space_id","product_id"],"target":"catalogue.product_definitions","targetColumns":["data_space_id","id"]},{"name":"p_15bd7b82b1183ecc93_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_db04867f171a5b0d69_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("catalogue.medicine_definitions", medicineDefinitions);
