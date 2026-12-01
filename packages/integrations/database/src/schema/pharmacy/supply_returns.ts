import { uuid, text, timestamp, numeric, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { pharmacySchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const supplyReturns = pharmacySchema.table("supply_returns", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  returned_at: timestamp("returned_at", { withTimezone: true, precision: 6, mode: "string" }),
  returned_quantity: numeric("returned_quantity", { precision: 24, scale: 8 }).notNull(),
  unit_text: text("unit_text").notNull(),
  return_reason: text("return_reason"),
  recorded_disposition: text("recorded_disposition"),
  dispensed_item_id: uuid("dispensed_item_id").notNull(),
  evidence_version_id: uuid("evidence_version_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_e3f4c25fbd4205ad00_ck", columns: [t.id] }),
  uniqueIndex("p_993c43722454689883_ix").on(t.public_id),
  uniqueIndex("p_90e14e1c4f32dd17a4_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_2ce16b47f3a30676cd_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_bf20264a3cafa85c7e_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_6c49d2da80fb25179e_ix").on(t.record_reference_id),
  index("p_6fc9420ddd259450c1_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_9fa040f27c730bf95c_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_0e70b8943e8dc6e65f_ix").on(t.data_space_id, t.dispensed_item_id, t.id),
  index("p_7efc8fab34e9500be2_ix").on(t.data_space_id, t.evidence_version_id, t.id).where(sql.raw("evidence_version_id IS NOT NULL")),
  index("p_b9f03318ef324a5bbf_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_6698dae0803d82f673_ck", sql.raw("reference_kind_key = 'pharmacy.supply_returns'")),
  check("p_3f0bc71da9cdd49c68_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_a34f64d9f2d8dc00de_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_419d24f8dd5984e304_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_7bb3491e3131eb500f_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_f04ed8ccda1fc3df08_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_538e16dced96590b74_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_c5685c052e4d6f7cae_ck", sql.raw("\"returned_at\" IS NULL OR isfinite(\"returned_at\")")),
  check("p_21316865c4e7acef77_ck", sql.raw("\"returned_quantity\" IS NULL OR \"returned_quantity\" NOT IN ('NaN'::numeric, 'Infinity'::numeric, '-Infinity'::numeric)")),
  check("p_4405b0de3effee43c4_ck", sql.raw("\"unit_text\" IS NULL OR btrim(\"unit_text\") <> ''")),
  check("p_d74cb330be9b42c52b_ck", sql.raw("\"return_reason\" IS NULL OR btrim(\"return_reason\") <> ''")),
  check("p_4dafd8fc72ea9af945_ck", sql.raw("\"recorded_disposition\" IS NULL OR btrim(\"recorded_disposition\") <> ''")),
  check("p_7231e8852fc5b34685_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_8bd7545d70de1819f0_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_6a0bf6a7f8f32990b4_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_f717bf7e08d835c8c7_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_5aea9eaafb5c9367be_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_e0b6911bd28b416eca_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_416d8814e83adb5b16_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_89ccb51b7b7e195ede_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_7d8211425db7389c13_fk","columns":["data_space_id","dispensed_item_id"],"target":"pharmacy.dispensed_items","targetColumns":["data_space_id","id"]},{"name":"p_783f7bf70440f1bb06_fk","columns":["data_space_id","evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_63124fd365435773e3_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_c9ecdb4549ffb4acfc_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("pharmacy.supply_returns", supplyReturns);
