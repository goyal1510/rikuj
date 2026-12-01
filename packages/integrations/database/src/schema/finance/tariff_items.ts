import { uuid, text, numeric, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { financeSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const tariffItems = financeSchema.table("tariff_items", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  source_item_code: text("source_item_code"),
  unit_price: numeric("unit_price", { precision: 24, scale: 6 }),
  currency_code: text("currency_code"),
  price_unit: text("price_unit").notNull(),
  inclusions_context: text("inclusions_context"),
  tariff_version_id: uuid("tariff_version_id").notNull(),
  service_id: uuid("service_id"),
  product_id: uuid("product_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  source_item_code_version_id: uuid("source_item_code_version_id"),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
}, t => [
  primaryKey({ name: "p_9974a1a988d0b93cc8_ck", columns: [t.id] }),
  uniqueIndex("p_aaf0da452ff7cfccb6_ix").on(t.public_id),
  uniqueIndex("p_4ab9d4246a4096fa32_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_118a90e4ade9ad6175_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_7ee67d68e02840fc9b_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_24e57aec2a4e540405_ix").on(t.record_reference_id),
  index("p_8ade7434fba653ab30_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_b9b1e58cd0ea5f5b78_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_1133490fa66bf92e91_ix").on(t.data_space_id, t.tariff_version_id, t.id),
  index("p_b1786be909c2c37de1_ix").on(t.data_space_id, t.service_id, t.id).where(sql.raw("service_id IS NOT NULL")),
  index("p_e50f4d67043e5c4b04_ix").on(t.data_space_id, t.product_id, t.id).where(sql.raw("product_id IS NOT NULL")),
  index("p_3e43eb94f22be2f126_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_6f7e8af5c2498f6ae7_ck", sql.raw("reference_kind_key = 'finance.tariff_items'")),
  check("p_64f16e4ec28baee75e_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_3c53b6e8f1645f94ae_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_8220998820fd64f3be_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_5eac3fc0b559bd4149_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_f82302939ce09361cb_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_5999a3a1250fa88e79_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_70af634f0d8e650649_ck", sql.raw("\"source_item_code\" IS NULL OR btrim(\"source_item_code\") <> ''")),
  check("p_265b6930682184c2da_ck", sql.raw("\"unit_price\" IS NULL OR \"unit_price\" NOT IN ('NaN'::numeric, 'Infinity'::numeric, '-Infinity'::numeric)")),
  check("p_71ddeb6d5b24e96729_ck", sql.raw("\"currency_code\" IS NULL OR btrim(\"currency_code\") <> ''")),
  check("p_61b3d3b22e8aab7f16_ck", sql.raw("\"price_unit\" IS NULL OR btrim(\"price_unit\") <> ''")),
  check("p_cbf71babc0ae72e9be_ck", sql.raw("\"inclusions_context\" IS NULL OR btrim(\"inclusions_context\") <> ''")),
  check("p_1ac9cef30ee2997973_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  ...foreignKeys(t, [{"name":"p_5dbe19d68f8aa0eef0_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_863be6954a2472e943_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_d1f75fcd5662e2149e_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_7ea5aaf0997614d2a7_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_41b9b53688d0d68451_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_da14e53fe9cb8f6844_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_2f431ca07bfb1c365e_fk","columns":["data_space_id","tariff_version_id"],"target":"finance.tariff_versions","targetColumns":["data_space_id","id"]},{"name":"p_c8e0d72a8d1e80ab91_fk","columns":["data_space_id","service_id"],"target":"organisation.service_definitions","targetColumns":["data_space_id","id"]},{"name":"p_2f9f2042ec57823274_fk","columns":["data_space_id","product_id"],"target":"catalogue.product_definitions","targetColumns":["data_space_id","id"]},{"name":"p_7bbd94a5330042206f_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_5aa88536f5c80ade21_fk","columns":["source_item_code_version_id","source_item_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]},{"name":"p_33c2c0f7380e046cab_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("finance.tariff_items", tariffItems);
