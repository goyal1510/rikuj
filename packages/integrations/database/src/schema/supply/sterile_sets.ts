import { uuid, text, timestamp, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { supplySchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const sterileSets = supplySchema.table("sterile_sets", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  set_label: text("set_label").notNull(),
  version_label: text("version_label").notNull(),
  assembled_at: timestamp("assembled_at", { withTimezone: true, precision: 6, mode: "string" }),
  composition_basis: text("composition_basis"),
  device_unit_id: uuid("device_unit_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_d5846daf3c9066520c_ck", columns: [t.id] }),
  uniqueIndex("p_75ad9c116f77d993e6_ix").on(t.public_id),
  uniqueIndex("p_78e302869e756d05d1_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_1a7152a8bacc4f9d36_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_916e2772247acf70ad_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_182fa2d20eda995022_ix").on(t.record_reference_id),
  index("p_ecba788ca484cda12a_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_ac4541babc31b18629_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_828ff6db056cdd4b93_ix").on(t.data_space_id, t.device_unit_id, t.id).where(sql.raw("device_unit_id IS NOT NULL")),
  index("p_3fc91f621301db5c41_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_b88a3edd86c17be094_ck", sql.raw("reference_kind_key = 'supply.sterile_sets'")),
  check("p_07817bf3d6fc68574d_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_4900590987d9314c58_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_88aedef6578e02e283_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_63d984178c6b333de3_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_75b72aad91c1100b4a_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_e73ceb8f89d4103db4_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_27a031ee82e695420e_ck", sql.raw("\"set_label\" IS NULL OR btrim(\"set_label\") <> ''")),
  check("p_d6284cf188e27b16ec_ck", sql.raw("\"version_label\" IS NULL OR btrim(\"version_label\") <> ''")),
  check("p_f585173aff4c58b627_ck", sql.raw("\"assembled_at\" IS NULL OR isfinite(\"assembled_at\")")),
  check("p_2fc84ce23d23b7c94a_ck", sql.raw("\"composition_basis\" IS NULL OR btrim(\"composition_basis\") <> ''")),
  check("p_b2d0d70b3da4b57fe2_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_1319994309d9c66d04_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_26454c1fd46c763d02_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_2ae1955dfd4615699e_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_6db181822bcb529cf5_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_33ac629d8f1cce9fda_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_0b8ec9f5c0e9a22898_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_1424678de0fbbe97a7_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_dc2e8a0a42ac99a5b3_fk","columns":["data_space_id","device_unit_id"],"target":"supply.device_units","targetColumns":["data_space_id","id"]},{"name":"p_06dfffc99d30c625f7_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_3620c0e362f313322b_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("supply.sterile_sets", sterileSets);
