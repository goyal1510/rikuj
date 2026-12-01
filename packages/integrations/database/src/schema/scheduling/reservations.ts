import { uuid, text, timestamp, numeric, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { schedulingSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const reservations = schedulingSchema.table("reservations", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  reservation_purpose: text("reservation_purpose").notNull(),
  starts_at: timestamp("starts_at", { withTimezone: true, precision: 6, mode: "string" }),
  ends_at: timestamp("ends_at", { withTimezone: true, precision: 6, mode: "string" }),
  quantity: numeric("quantity", { precision: 24, scale: 8 }),
  unit_code: text("unit_code"),
  reservation_state: text("reservation_state"),
  calendar_id: uuid("calendar_id").notNull(),
  appointment_id: uuid("appointment_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  unit_code_version_id: uuid("unit_code_version_id"),
  reservation_state_version_id: uuid("reservation_state_version_id"),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_61e2c1bd21e890039f_ck", columns: [t.id] }),
  uniqueIndex("p_a5172aa8b67b9372c5_ix").on(t.public_id),
  uniqueIndex("p_fb0a82030135efff86_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_c162f2966d0a9208b5_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_7201682ccf297d673b_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_2ea56f1fd6577d1d19_ix").on(t.record_reference_id),
  index("p_865030425a1f644a78_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_8c7be6e64b4caf1d4e_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_4b28a7ee71a1b02ac2_ix").on(t.data_space_id, t.calendar_id, t.id),
  index("p_b6249d689ad1161fbd_ix").on(t.data_space_id, t.appointment_id, t.id).where(sql.raw("appointment_id IS NOT NULL")),
  index("p_6c8e4f5cf0bbf093e2_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_030e897231f95acd48_ck", sql.raw("reference_kind_key = 'scheduling.reservations'")),
  check("p_f2e4bd0d4b6da2f396_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_0002c23109cef1cf3e_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_5130e4b8e8ec53df48_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_b96e71e747fb7d7a1a_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_db14eeb7746221a101_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_00742bb0e189449261_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_53e77815aefb2a06c4_ck", sql.raw("\"reservation_purpose\" IS NULL OR btrim(\"reservation_purpose\") <> ''")),
  check("p_6a44d55cab4e65843a_ck", sql.raw("\"starts_at\" IS NULL OR isfinite(\"starts_at\")")),
  check("p_1c9b7bdedb87739c9c_ck", sql.raw("\"ends_at\" IS NULL OR isfinite(\"ends_at\")")),
  check("p_344280e7ecb02f85c8_ck", sql.raw("\"quantity\" IS NULL OR \"quantity\" NOT IN ('NaN'::numeric, 'Infinity'::numeric, '-Infinity'::numeric)")),
  check("p_2d9049004d48422fd7_ck", sql.raw("\"unit_code\" IS NULL OR btrim(\"unit_code\") <> ''")),
  check("p_cb903e43c03c9e426f_ck", sql.raw("\"reservation_state\" IS NULL OR btrim(\"reservation_state\") <> ''")),
  check("p_8b05a92944614f0e29_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_6af243b3b8f6f739d9_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  check("p_4d443302aacf93f1fc_ck", sql.raw("\"ends_at\" IS NULL OR \"starts_at\" IS NULL OR \"ends_at\" > \"starts_at\"")),
  ...foreignKeys(t, [{"name":"p_37db868802b9d5e628_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_9b6bfcf00f6fa61fbb_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_3ff82a91c7b2b17070_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_0bde4abd40561632a0_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_22509d2be9d9a8dc9a_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_2bbf82e9712504504d_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_afa68015d9ab55b424_fk","columns":["data_space_id","calendar_id"],"target":"scheduling.resource_calendars","targetColumns":["data_space_id","id"]},{"name":"p_09203c3c8df476596b_fk","columns":["data_space_id","appointment_id"],"target":"scheduling.appointments","targetColumns":["data_space_id","id"]},{"name":"p_563c7167c6c6668af4_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_087e8b481bd0a2896e_fk","columns":["unit_code_version_id","unit_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]},{"name":"p_333150ad64ef0fe28b_fk","columns":["reservation_state_version_id","reservation_state"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]},{"name":"p_a1adf289c321c498f8_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("scheduling.reservations", reservations);
