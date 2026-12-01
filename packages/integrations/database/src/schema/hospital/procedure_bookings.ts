import { uuid, text, timestamp, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { hospitalSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const procedureBookings = hospitalSchema.table("procedure_bookings", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  requested_at: timestamp("requested_at", { withTimezone: true, precision: 6, mode: "string" }),
  intended_start: text("intended_start"),
  accepted_start: text("accepted_start"),
  procedure_context: text("procedure_context").notNull(),
  cancellation_reason: text("cancellation_reason"),
  order_item_id: uuid("order_item_id"),
  location_id: uuid("location_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_12081ca4c9928b888f_ck", columns: [t.id] }),
  uniqueIndex("p_676a04b50d36b5594f_ix").on(t.public_id),
  uniqueIndex("p_ed698d14b1e95de5a5_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_0fbec025b9cccc0242_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_797a25f1bede61315e_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_0734da7805cf9767d5_ix").on(t.record_reference_id),
  index("p_fee5253960c55081e9_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_aab9c114f6920b6029_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_b7561d4fcbf825babd_ix").on(t.data_space_id, t.order_item_id, t.id).where(sql.raw("order_item_id IS NOT NULL")),
  index("p_daf4a53785dd988101_ix").on(t.data_space_id, t.location_id, t.id).where(sql.raw("location_id IS NOT NULL")),
  index("p_10cc1458c719cd321d_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_a89fc42f81f66b0abc_ck", sql.raw("reference_kind_key = 'hospital.procedure_bookings'")),
  check("p_b70245a70ae8f3d9cd_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_8adfe1d02f2560765f_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_1bdb539d2f2a9cd2f2_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_f0e2770e7ea4b6c748_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_791d810a57331bbb14_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_30abeee01fe5ba2ad2_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_9d41ab86769697fa1e_ck", sql.raw("\"requested_at\" IS NULL OR isfinite(\"requested_at\")")),
  check("p_426062737f5ea6f6f4_ck", sql.raw("\"intended_start\" IS NULL OR btrim(\"intended_start\") <> ''")),
  check("p_fe004a012445200273_ck", sql.raw("\"accepted_start\" IS NULL OR btrim(\"accepted_start\") <> ''")),
  check("p_7318cb1ed6386c4df4_ck", sql.raw("\"procedure_context\" IS NULL OR btrim(\"procedure_context\") <> ''")),
  check("p_11bd63c9ad052ebf42_ck", sql.raw("\"cancellation_reason\" IS NULL OR btrim(\"cancellation_reason\") <> ''")),
  check("p_89932ddabc665b98ea_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_c98aa11b428ceef7c8_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_fe07cf8b1ba650b62e_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_563cf8712aaac9fc41_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_d85e7de22fde436158_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_9772f9371422e9115a_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_e8492532ba3c44a32a_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_5329caf657588c3aa7_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_7ef89dcf31917c0965_fk","columns":["data_space_id","order_item_id"],"target":"clinical.order_items","targetColumns":["data_space_id","id"]},{"name":"p_aa9283a32dc1f33a2d_fk","columns":["data_space_id","location_id"],"target":"organisation.locations","targetColumns":["data_space_id","id"]},{"name":"p_ef8728a4443c2d167a_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_8f3cb9d83594289d94_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("hospital.procedure_bookings", procedureBookings);
