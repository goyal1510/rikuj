import { uuid, text, date, numeric, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { supplySchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const unitConversions = supplySchema.table("unit_conversions", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  from_unit: text("from_unit").notNull(),
  to_unit: text("to_unit").notNull(),
  conversion_numerator: numeric("conversion_numerator", { precision: 24, scale: 8 }).notNull(),
  conversion_denominator: numeric("conversion_denominator", { precision: 24, scale: 8 }).notNull(),
  effective_from: date("effective_from", { mode: "string" }),
  effective_until: date("effective_until", { mode: "string" }),
  product_id: uuid("product_id").notNull(),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_aa3038105c66ca0c29_ck", columns: [t.id] }),
  uniqueIndex("p_ae6db00c4a478f480c_ix").on(t.public_id),
  uniqueIndex("p_8c7f79bb49cda29079_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_5b042324d74a8604ae_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_ae512e6d739ab1bcf1_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_74a3a8c3ee24a39604_ix").on(t.record_reference_id),
  index("p_a8028dd4bd902bd337_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_0978b143f43375e922_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_ae6e6b15b2f54c0043_ix").on(t.data_space_id, t.product_id, t.id),
  index("p_69f98b6fdb6a49a6df_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_def148a3f57daa58cb_ck", sql.raw("reference_kind_key = 'supply.unit_conversions'")),
  check("p_e304058dd7dc0a98bd_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_5f42610b511373ed58_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_1200f380b11b92cf3c_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_9d53043bafec3072f7_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_4c743e014cab28ca3d_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_630ab921f03b792349_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_ce9e7a544a8099ad1c_ck", sql.raw("\"from_unit\" IS NULL OR btrim(\"from_unit\") <> ''")),
  check("p_bf60273f298a5a1ab0_ck", sql.raw("\"to_unit\" IS NULL OR btrim(\"to_unit\") <> ''")),
  check("p_01fa2d796ac5020a1a_ck", sql.raw("\"conversion_numerator\" IS NULL OR \"conversion_numerator\" NOT IN ('NaN'::numeric, 'Infinity'::numeric, '-Infinity'::numeric)")),
  check("p_289ce9537c41c595c4_ck", sql.raw("\"conversion_denominator\" IS NULL OR \"conversion_denominator\" NOT IN ('NaN'::numeric, 'Infinity'::numeric, '-Infinity'::numeric)")),
  check("p_1f2deb7f3eaa6bf2f3_ck", sql.raw("\"effective_from\" IS NULL OR isfinite(\"effective_from\")")),
  check("p_0d6827f72cd57b768a_ck", sql.raw("\"effective_until\" IS NULL OR isfinite(\"effective_until\")")),
  check("p_ed897e1772dc9dc5a3_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_592f278e2ce371e8cd_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  check("p_8096f8bd03fe18910c_ck", sql.raw("\"effective_until\" IS NULL OR \"effective_from\" IS NULL OR \"effective_until\" > \"effective_from\"")),
  ...foreignKeys(t, [{"name":"p_cb7b967b558c5b6037_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_2a594214c1e7b4434b_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_f820a5f4f6d1298e27_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_a28f9e3a86fb241024_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_fe8b0bd39cf928597e_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_3d8ef714baa77abfe0_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_b9b3e4684d7d0cddd6_fk","columns":["data_space_id","product_id"],"target":"catalogue.product_definitions","targetColumns":["data_space_id","id"]},{"name":"p_f7b247cd657a2e9842_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_0057a57fa0af7a977d_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("supply.unit_conversions", unitConversions);
