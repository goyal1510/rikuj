import { uuid, text, timestamp, numeric, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { supportSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const wasteMovements = supportSchema.table("waste_movements", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  source_category: text("source_category").notNull(),
  quantity: numeric("quantity", { precision: 24, scale: 8 }).notNull(),
  unit_code: text("unit_code").notNull(),
  occurred_at: timestamp("occurred_at", { withTimezone: true, precision: 6, mode: "string" }),
  from_custodian: text("from_custodian"),
  to_custodian: text("to_custodian"),
  container_reference: text("container_reference"),
  site_id: uuid("site_id").notNull(),
  evidence_version_id: uuid("evidence_version_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  unit_code_version_id: uuid("unit_code_version_id").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_71a682589f524cb2bd_ck", columns: [t.id] }),
  uniqueIndex("p_faf7e9afdd1ee155be_ix").on(t.public_id),
  uniqueIndex("p_b7004d27d630071552_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_3d2e15a572c14ba763_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_4ec9e475ecdf4e3753_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_db4d89fabbb6f8a665_ix").on(t.record_reference_id),
  index("p_e5c13cd2669a3ceecd_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_e0369a45e30435928f_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_ca3412dd38b29acc10_ix").on(t.data_space_id, t.site_id, t.id),
  index("p_519e22866518554fd3_ix").on(t.data_space_id, t.evidence_version_id, t.id).where(sql.raw("evidence_version_id IS NOT NULL")),
  index("p_c6d8d6986f40c0e85a_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_590a86a68aa7c01076_ck", sql.raw("reference_kind_key = 'support.waste_movements'")),
  check("p_9a0e257cb0f3bac28a_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_68164b70c2a69968c6_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_8460fc2e8c898ae21f_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_f60e56a90de03929c8_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_e5fbedee567114fc5d_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_6cda65ba1fbc5be08e_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_ccb1b94dafb1d2a5ae_ck", sql.raw("\"source_category\" IS NULL OR btrim(\"source_category\") <> ''")),
  check("p_a5a4510c5a4d0971ac_ck", sql.raw("\"quantity\" IS NULL OR \"quantity\" NOT IN ('NaN'::numeric, 'Infinity'::numeric, '-Infinity'::numeric)")),
  check("p_5957c4584605ecbe82_ck", sql.raw("\"unit_code\" IS NULL OR btrim(\"unit_code\") <> ''")),
  check("p_d0b2305342295fd970_ck", sql.raw("\"occurred_at\" IS NULL OR isfinite(\"occurred_at\")")),
  check("p_3a1af49ee4b7cd81fc_ck", sql.raw("\"from_custodian\" IS NULL OR btrim(\"from_custodian\") <> ''")),
  check("p_0efd5cdd0983af0e4a_ck", sql.raw("\"to_custodian\" IS NULL OR btrim(\"to_custodian\") <> ''")),
  check("p_a62da18905cdcf2274_ck", sql.raw("\"container_reference\" IS NULL OR btrim(\"container_reference\") <> ''")),
  check("p_0bd039d75078c86adb_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_5768b51824bcd32223_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_b85f75b1465cdcf095_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_b1d8e4dce76dde0747_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_5569b9131766fba4b7_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_fe57b1d33cb081c418_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_1d58781748039a6d96_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_cbaa5d1afd2795b246_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_210fb3494d3069cbcf_fk","columns":["data_space_id","site_id"],"target":"organisation.sites","targetColumns":["data_space_id","id"]},{"name":"p_7a7a662426fd730d73_fk","columns":["data_space_id","evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_c160076b24b689d1c6_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_fefcf03a495bbeaef9_fk","columns":["unit_code_version_id","unit_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]},{"name":"p_a2537ca94ddd5fd38f_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("support.waste_movements", wasteMovements);
