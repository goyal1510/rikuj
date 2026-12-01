import { uuid, text, timestamp, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { supplySchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const maintenanceEvents = supplySchema.table("maintenance_events", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  event_kind: text("event_kind").notNull(),
  started_at: timestamp("started_at", { withTimezone: true, precision: 6, mode: "string" }),
  completed_at: timestamp("completed_at", { withTimezone: true, precision: 6, mode: "string" }),
  result_context: text("result_context"),
  unavailable_from: timestamp("unavailable_from", { withTimezone: true, precision: 6, mode: "string" }),
  available_at: timestamp("available_at", { withTimezone: true, precision: 6, mode: "string" }),
  device_unit_id: uuid("device_unit_id").notNull(),
  plan_id: uuid("plan_id"),
  service_request_id: uuid("service_request_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  event_kind_version_id: uuid("event_kind_version_id").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_1c59e9d042478f6547_ck", columns: [t.id] }),
  uniqueIndex("p_3f242bb612cd64a3ab_ix").on(t.public_id),
  uniqueIndex("p_e23b28204cc78b2d18_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_af8e5e25678c45266d_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_3bdabe78acfa6fa7d2_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_46fdcf9a74d5bc87c6_ix").on(t.record_reference_id),
  index("p_4ee2ee2bbec72ff9d9_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_f3de250a1689fbed84_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_07c12dcbf125069e44_ix").on(t.data_space_id, t.device_unit_id, t.id),
  index("p_794bdd8805341bd8a7_ix").on(t.data_space_id, t.plan_id, t.id).where(sql.raw("plan_id IS NOT NULL")),
  index("p_5d2b0982ceea5dec38_ix").on(t.data_space_id, t.service_request_id, t.id).where(sql.raw("service_request_id IS NOT NULL")),
  index("p_ce0e1c73cb2747de85_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_1c5bef564872c7b3b8_ck", sql.raw("reference_kind_key = 'supply.maintenance_events'")),
  check("p_37bf0a6770f39ee351_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_265fc7d9d2d1bae588_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_98fd2f7d587aa8acc0_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_2ba844732ce62ea844_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_17a3036a35649a887b_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_2140c98034a6b59f70_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_9bba5ca5c1d7bae779_ck", sql.raw("\"event_kind\" IS NULL OR btrim(\"event_kind\") <> ''")),
  check("p_595d661058a1cf895a_ck", sql.raw("\"started_at\" IS NULL OR isfinite(\"started_at\")")),
  check("p_964049d2c14ca0c87b_ck", sql.raw("\"completed_at\" IS NULL OR isfinite(\"completed_at\")")),
  check("p_8c9f73d9ead6e3a45a_ck", sql.raw("\"result_context\" IS NULL OR btrim(\"result_context\") <> ''")),
  check("p_ea5c81ca343748e108_ck", sql.raw("\"unavailable_from\" IS NULL OR isfinite(\"unavailable_from\")")),
  check("p_7d05d4e5e2ae5fdbe8_ck", sql.raw("\"available_at\" IS NULL OR isfinite(\"available_at\")")),
  check("p_ea8e743561b9ad0317_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_afbdac452427da383c_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_35d5a63fc9884d13ee_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_396796e3d2edff6962_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_5a77cbd3555833bb4a_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_ddda14132778d30b98_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_900ba8b3f08dad8c4e_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_46e63cacc029899095_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_5a02b9030ec58f870d_fk","columns":["data_space_id","device_unit_id"],"target":"supply.device_units","targetColumns":["data_space_id","id"]},{"name":"p_e1bbbcb86b3b195114_fk","columns":["data_space_id","plan_id"],"target":"supply.maintenance_plans","targetColumns":["data_space_id","id"]},{"name":"p_d7e43236f8d2a980c0_fk","columns":["data_space_id","service_request_id"],"target":"support.service_requests","targetColumns":["data_space_id","id"]},{"name":"p_f7caa4c1d30fefdd16_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_7996397f9e4b4f20cd_fk","columns":["event_kind_version_id","event_kind"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]},{"name":"p_cfa16853e3a72de32f_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("supply.maintenance_events", maintenanceEvents);
