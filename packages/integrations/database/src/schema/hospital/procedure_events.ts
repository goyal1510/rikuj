import { uuid, text, timestamp, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { hospitalSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const procedureEvents = hospitalSchema.table("procedure_events", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  event_kind: text("event_kind").notNull(),
  started_at: timestamp("started_at", { withTimezone: true, precision: 6, mode: "string" }),
  ended_at: timestamp("ended_at", { withTimezone: true, precision: 6, mode: "string" }),
  actual_scope: text("actual_scope").notNull(),
  source_event_reference: text("source_event_reference"),
  booking_id: uuid("booking_id"),
  performed_work_id: uuid("performed_work_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  event_kind_version_id: uuid("event_kind_version_id").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_2253d7c3da30159bde_ck", columns: [t.id] }),
  uniqueIndex("p_90a058fa3fae9dceca_ix").on(t.public_id),
  uniqueIndex("p_6f0f45fb23c0f1fc96_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_2e97602da7f7304195_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_6f27e7cfd53c77a541_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_079c15660e5ae37c6c_ix").on(t.record_reference_id),
  index("p_b51077bfa288be7254_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_f9b778b59580410766_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_b7c1322526eefe4515_ix").on(t.data_space_id, t.booking_id, t.id).where(sql.raw("booking_id IS NOT NULL")),
  index("p_8d3cb54a2349b79b11_ix").on(t.data_space_id, t.performed_work_id, t.id).where(sql.raw("performed_work_id IS NOT NULL")),
  index("p_40b22de09c5bca8f0e_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_06962cf777c8b7e246_ck", sql.raw("reference_kind_key = 'hospital.procedure_events'")),
  check("p_c880d1cd36b7a57ab7_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_0e6b2e821c35d08e82_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_1f14399379c0ab1469_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_ce19244b5144711013_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_d0822170fb99fafad9_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_ec1f37802c25b6b41a_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_414a93313b94a2add6_ck", sql.raw("\"event_kind\" IS NULL OR btrim(\"event_kind\") <> ''")),
  check("p_5673da2147c9b2f33f_ck", sql.raw("\"started_at\" IS NULL OR isfinite(\"started_at\")")),
  check("p_35a2f396609a338919_ck", sql.raw("\"ended_at\" IS NULL OR isfinite(\"ended_at\")")),
  check("p_55e564319d97ca4f4e_ck", sql.raw("\"actual_scope\" IS NULL OR btrim(\"actual_scope\") <> ''")),
  check("p_62171d0863d4db2fcd_ck", sql.raw("\"source_event_reference\" IS NULL OR btrim(\"source_event_reference\") <> ''")),
  check("p_421b519b8dfb91a52f_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_d276fdc6eaae10262e_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_bfc79efce7760b7504_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_ceb075f14595708080_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_8eb423bdc319bb5d2d_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_15c1e94263ae1b703f_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_ce0fe0445c513973ca_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_83694683031a829278_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_bc0ac41c9be3e75ce7_fk","columns":["data_space_id","booking_id"],"target":"hospital.procedure_bookings","targetColumns":["data_space_id","id"]},{"name":"p_54611e62dc1a56c5fe_fk","columns":["data_space_id","performed_work_id"],"target":"clinical.performed_works","targetColumns":["data_space_id","id"]},{"name":"p_5b48b2f96c6b2b47aa_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_acc0c7402ece69b730_fk","columns":["event_kind_version_id","event_kind"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]},{"name":"p_5814db409e759f188f_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("hospital.procedure_events", procedureEvents);
