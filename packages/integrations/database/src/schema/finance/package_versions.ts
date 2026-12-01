import { uuid, text, date, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { financeSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const packageVersions = financeSchema.table("package_versions", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  package_code: text("package_code").notNull(),
  package_name: text("package_name").notNull(),
  effective_from: date("effective_from", { mode: "string" }),
  effective_until: date("effective_until", { mode: "string" }),
  route_context: text("route_context"),
  source_terms: text("source_terms"),
  tariff_version_id: uuid("tariff_version_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  package_code_version_id: uuid("package_code_version_id").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_713d6e6b5bd8841a79_ck", columns: [t.id] }),
  uniqueIndex("p_9d9de05240c8d80ea8_ix").on(t.public_id),
  uniqueIndex("p_2eae22553ef2748619_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_8f829249ad4a2b6c0a_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_ee3f09d77ae8036057_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_43511662ab1581edae_ix").on(t.record_reference_id),
  index("p_3de23595483f394e55_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_05c56a1b3d147a238f_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_0b4b1cecf4d47de4c2_ix").on(t.data_space_id, t.tariff_version_id, t.id).where(sql.raw("tariff_version_id IS NOT NULL")),
  index("p_6dba2b6d47b4495bae_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_91ca1c1fdc1fa30c91_ck", sql.raw("reference_kind_key = 'finance.package_versions'")),
  check("p_a8a837a48bc4d16def_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_70bf1ceeb57323467e_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_b34dbfe46616fde225_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_f922ce65189a724c8a_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_fa1a2cb95c43ce11d6_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_d81e9783c5c24ba3a8_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_65b8c267739b19567a_ck", sql.raw("\"package_code\" IS NULL OR btrim(\"package_code\") <> ''")),
  check("p_830841110665e87f53_ck", sql.raw("\"package_name\" IS NULL OR btrim(\"package_name\") <> ''")),
  check("p_a89c17c684371d51e5_ck", sql.raw("\"effective_from\" IS NULL OR isfinite(\"effective_from\")")),
  check("p_59ccebd835044c4533_ck", sql.raw("\"effective_until\" IS NULL OR isfinite(\"effective_until\")")),
  check("p_61f11877b08482f2c9_ck", sql.raw("\"route_context\" IS NULL OR btrim(\"route_context\") <> ''")),
  check("p_61fa7dcc241b567cf6_ck", sql.raw("\"source_terms\" IS NULL OR btrim(\"source_terms\") <> ''")),
  check("p_71d742230a860c5a47_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_7c1f6d1b5c0a1c5bc6_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  check("p_02b72a396ccbe69054_ck", sql.raw("\"effective_until\" IS NULL OR \"effective_from\" IS NULL OR \"effective_until\" > \"effective_from\"")),
  ...foreignKeys(t, [{"name":"p_b5e17b6af4d413aa94_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_44004461b707eec68f_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_329179ea5dcdc1b310_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_708280e8f7f2116c79_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_3ffd793e2989737bca_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_0dcbd5b1d1066ef182_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_18e5d27f2a3607d1bb_fk","columns":["data_space_id","tariff_version_id"],"target":"finance.tariff_versions","targetColumns":["data_space_id","id"]},{"name":"p_3e1332b01e8f30ccef_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_d22cc9df62dda196ce_fk","columns":["package_code_version_id","package_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]},{"name":"p_7d3344bd1eb1f40d8f_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("finance.package_versions", packageVersions);
