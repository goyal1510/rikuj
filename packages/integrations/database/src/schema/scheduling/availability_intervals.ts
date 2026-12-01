import { uuid, text, timestamp, date, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { schedulingSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const availabilityIntervals = schedulingSchema.table("availability_intervals", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  interval_kind: text("interval_kind").notNull(),
  starts_at: timestamp("starts_at", { withTimezone: true, precision: 6, mode: "string" }),
  ends_at: timestamp("ends_at", { withTimezone: true, precision: 6, mode: "string" }),
  local_date: date("local_date", { mode: "string" }),
  source_time_zone: text("source_time_zone"),
  exception_reason: text("exception_reason"),
  calendar_id: uuid("calendar_id").notNull(),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  interval_kind_version_id: uuid("interval_kind_version_id").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_3681e11f073584d269_ck", columns: [t.id] }),
  uniqueIndex("p_199235c2a3c09d7be0_ix").on(t.public_id),
  uniqueIndex("p_43c4bfff98a61b98de_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_344f0d72d15d349e24_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_be3e1fbd582f65dfe7_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_9ed0bbbe1a3ecc1201_ix").on(t.record_reference_id),
  index("p_d13835e08e0e3ecb72_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_a71ca03874510f2933_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_2278e22a5e7928c23e_ix").on(t.data_space_id, t.calendar_id, t.id),
  index("p_d06739e57113bb8724_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_e94b54904bf45c4a79_ck", sql.raw("reference_kind_key = 'scheduling.availability_intervals'")),
  check("p_12d28d7d676f8cb9c8_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_e28af4033fd8c3bb7e_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_a5638d3bf0f43440a3_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_0fbceabd8a1a03aed6_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_129c19abbe5ac090dd_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_7b5175a5310c29601f_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_04f4f8dfb204f170d9_ck", sql.raw("\"interval_kind\" IS NULL OR btrim(\"interval_kind\") <> ''")),
  check("p_6cd993d2f24d6a79d5_ck", sql.raw("\"starts_at\" IS NULL OR isfinite(\"starts_at\")")),
  check("p_a2094adc9ca22270f4_ck", sql.raw("\"ends_at\" IS NULL OR isfinite(\"ends_at\")")),
  check("p_6cb06108f5ebe66f0f_ck", sql.raw("\"local_date\" IS NULL OR isfinite(\"local_date\")")),
  check("p_f6dd5c722c9fe32a05_ck", sql.raw("\"source_time_zone\" IS NULL OR btrim(\"source_time_zone\") <> ''")),
  check("p_73138e01929167dfdd_ck", sql.raw("\"exception_reason\" IS NULL OR btrim(\"exception_reason\") <> ''")),
  check("p_d0228f2fd818c6b4a5_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_1133f5ba1193220a32_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  check("p_df594a7c43e5d5ba50_ck", sql.raw("\"ends_at\" IS NULL OR \"starts_at\" IS NULL OR \"ends_at\" > \"starts_at\"")),
  ...foreignKeys(t, [{"name":"p_bd18a551ccedb8b39a_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_71142504a249662aa2_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_090e74c41a9a51b08a_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_ffe5dd3e8f75a8592e_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_b7ed0ddcfe49d499e5_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_5b46eb2d3298519f2f_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_decacb49d59e6ddc06_fk","columns":["data_space_id","calendar_id"],"target":"scheduling.resource_calendars","targetColumns":["data_space_id","id"]},{"name":"p_6f9b157f24c7461c1a_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_12d5e299337ae5f0db_fk","columns":["interval_kind_version_id","interval_kind"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]},{"name":"p_d857d9e45039289c68_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("scheduling.availability_intervals", availabilityIntervals);
