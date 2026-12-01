import { uuid, text, timestamp, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { supplySchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const storageObservations = supplySchema.table("storage_observations", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  observed_at: timestamp("observed_at", { withTimezone: true, precision: 6, mode: "string" }).notNull(),
  value_text: text("value_text"),
  unit_text: text("unit_text"),
  source_condition_context: text("source_condition_context").notNull(),
  exception_note: text("exception_note"),
  lot_id: uuid("lot_id"),
  device_unit_id: uuid("device_unit_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_3e4e6fb8adb1cf6296_ck", columns: [t.id] }),
  uniqueIndex("p_b3a863283589b60a10_ix").on(t.public_id),
  uniqueIndex("p_023093dfe733c500b0_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_80909459c45247f7c6_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_2d5c1f9b99ec4df32f_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_3964c1d061447433c2_ix").on(t.record_reference_id),
  index("p_dcbad1fcee2c51791c_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_deb6d7a64b56f238b9_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_1a653a801ca681f1d9_ix").on(t.data_space_id, t.lot_id, t.id).where(sql.raw("lot_id IS NOT NULL")),
  index("p_30ad6fdede8055b653_ix").on(t.data_space_id, t.device_unit_id, t.id).where(sql.raw("device_unit_id IS NOT NULL")),
  index("p_3cfc6f1cef23365783_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_d7c4320d5ff2b7c778_ck", sql.raw("reference_kind_key = 'supply.storage_observations'")),
  check("p_96d9fc9796225c6353_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_e9712c47ef88f0c5a8_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_0ecffbb65b9db2b594_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_068242c8c51d4c66be_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_26ca468c083bc2f99a_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_5326aea7fbd2280668_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_f634d680a66e640db9_ck", sql.raw("\"observed_at\" IS NULL OR isfinite(\"observed_at\")")),
  check("p_675a2de81622245c8d_ck", sql.raw("\"value_text\" IS NULL OR btrim(\"value_text\") <> ''")),
  check("p_f536bfd26330bf260c_ck", sql.raw("\"unit_text\" IS NULL OR btrim(\"unit_text\") <> ''")),
  check("p_15362464ee9d879bf6_ck", sql.raw("\"source_condition_context\" IS NULL OR btrim(\"source_condition_context\") <> ''")),
  check("p_d5e014e1dd7feb47fc_ck", sql.raw("\"exception_note\" IS NULL OR btrim(\"exception_note\") <> ''")),
  check("p_bb20108c8a8408b2a8_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_41db7985561c3a0476_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_1d70e115544251ff9f_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_2c2f6b15c4528a9052_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_fb1a7843c2cd8b3a94_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_e3ca7a3cb59db4d79d_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_3ce3ac097af4442001_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_338ab0b306bead3a76_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_959900220c4e64e84c_fk","columns":["data_space_id","lot_id"],"target":"supply.stock_lots","targetColumns":["data_space_id","id"]},{"name":"p_0d9eab92ce0ed52651_fk","columns":["data_space_id","device_unit_id"],"target":"supply.device_units","targetColumns":["data_space_id","id"]},{"name":"p_e9235bb74bf80ebfd1_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_1fc3023c7798b31ab5_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("supply.storage_observations", storageObservations);
