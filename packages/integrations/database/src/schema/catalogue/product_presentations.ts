import { uuid, text, date, numeric, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { catalogueSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const productPresentations = catalogueSchema.table("product_presentations", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  brand_text: text("brand_text"),
  manufacturer_text: text("manufacturer_text"),
  pack_quantity: numeric("pack_quantity", { precision: 24, scale: 8 }),
  pack_unit: text("pack_unit"),
  effective_from: date("effective_from", { mode: "string" }),
  effective_until: date("effective_until", { mode: "string" }),
  product_id: uuid("product_id").notNull(),
  medicine_id: uuid("medicine_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_e0d66587f7f74336a7_ck", columns: [t.id] }),
  uniqueIndex("p_4f9d312cec09a946b3_ix").on(t.public_id),
  uniqueIndex("p_b96597dd53c98a3c63_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_73cb246dd071772e1c_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_b7ce2ae7a7f2b3de58_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_5d9fd018e677fe1df4_ix").on(t.record_reference_id),
  index("p_11f855407e283914be_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_974f1af3467e5c1c84_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_0bb8a666738307c1a5_ix").on(t.data_space_id, t.product_id, t.id),
  index("p_80f6777cf44a95f988_ix").on(t.data_space_id, t.medicine_id, t.id).where(sql.raw("medicine_id IS NOT NULL")),
  index("p_efb324bca9f897061d_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_53ea764e1db54dfa8f_ck", sql.raw("reference_kind_key = 'catalogue.product_presentations'")),
  check("p_3b69d2376df61cfbab_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_4b6eb9d505d3f881c4_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_2f1613f5600add56f0_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_bc89a4c705e041c281_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_f549abbb8a619ca4bb_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_4608a4543de390b428_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_56039ad91e7a47d252_ck", sql.raw("\"brand_text\" IS NULL OR btrim(\"brand_text\") <> ''")),
  check("p_e9e2e80d13c70ba73a_ck", sql.raw("\"manufacturer_text\" IS NULL OR btrim(\"manufacturer_text\") <> ''")),
  check("p_c34128d4ff858113e7_ck", sql.raw("\"pack_quantity\" IS NULL OR \"pack_quantity\" NOT IN ('NaN'::numeric, 'Infinity'::numeric, '-Infinity'::numeric)")),
  check("p_d59a21c44fd311fdf9_ck", sql.raw("\"pack_unit\" IS NULL OR btrim(\"pack_unit\") <> ''")),
  check("p_bb41d6623aafb1687b_ck", sql.raw("\"effective_from\" IS NULL OR isfinite(\"effective_from\")")),
  check("p_ccb09118b4005ee897_ck", sql.raw("\"effective_until\" IS NULL OR isfinite(\"effective_until\")")),
  check("p_5757e20ce8c481b0be_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_7276bcf0848b24cbad_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  check("p_cb4b16e9792153d84e_ck", sql.raw("\"effective_until\" IS NULL OR \"effective_from\" IS NULL OR \"effective_until\" > \"effective_from\"")),
  ...foreignKeys(t, [{"name":"p_a9cb9a8c1131d58d08_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_8daa8c85988c17b380_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_7bda2fc87183d9f0e6_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_a49c1c683832011270_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_44cb496085afed7cc3_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_88e73e7494a21dda43_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_5eb138331d5449f637_fk","columns":["data_space_id","product_id"],"target":"catalogue.product_definitions","targetColumns":["data_space_id","id"]},{"name":"p_6287fd52a11b3c0868_fk","columns":["data_space_id","medicine_id"],"target":"catalogue.medicine_definitions","targetColumns":["data_space_id","id"]},{"name":"p_87d8b1eb9a54d5e5c3_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_e42b333490129c3316_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("catalogue.product_presentations", productPresentations);
