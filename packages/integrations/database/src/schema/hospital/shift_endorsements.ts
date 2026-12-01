import { uuid, text, timestamp, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { hospitalSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const shiftEndorsements = hospitalSchema.table("shift_endorsements", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  handed_over_at: timestamp("handed_over_at", { withTimezone: true, precision: 6, mode: "string" }),
  received_at: timestamp("received_at", { withTimezone: true, precision: 6, mode: "string" }),
  pending_work_summary: text("pending_work_summary"),
  unresolved_context: text("unresolved_context"),
  from_assignment_id: uuid("from_assignment_id").notNull(),
  to_assignment_id: uuid("to_assignment_id").notNull(),
  evidence_version_id: uuid("evidence_version_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_d7eb4a9775d650e9b8_ck", columns: [t.id] }),
  uniqueIndex("p_097d808e0290d56dd0_ix").on(t.public_id),
  uniqueIndex("p_f1b3fe43eb4ec614c8_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_404e2e4016331a804d_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_909aa11f93d43b4597_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_9a0e451a45fff05adc_ix").on(t.record_reference_id),
  index("p_bc3fdf867dd6f82581_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_9b82a3223a1ca92674_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_fb362189aa3dae1b6f_ix").on(t.data_space_id, t.from_assignment_id, t.id),
  index("p_62d005a71de63dd8b3_ix").on(t.data_space_id, t.to_assignment_id, t.id),
  index("p_b8f22f9e4c14f112cc_ix").on(t.data_space_id, t.evidence_version_id, t.id).where(sql.raw("evidence_version_id IS NOT NULL")),
  index("p_eeb58692be1af241f7_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_b63aae1a96c0ae5b7f_ck", sql.raw("reference_kind_key = 'hospital.shift_endorsements'")),
  check("p_da97bde4ec26ee56d0_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_3c341cac46f80a81dd_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_61af7b19406b8b6518_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_d8a30a372fcf146506_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_283a3d3f7f52479753_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_4e2f73f547b3febf96_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_dff923bbddf91c8c6f_ck", sql.raw("\"handed_over_at\" IS NULL OR isfinite(\"handed_over_at\")")),
  check("p_786bba75bad6df7f7b_ck", sql.raw("\"received_at\" IS NULL OR isfinite(\"received_at\")")),
  check("p_8fe0974f5d38eee961_ck", sql.raw("\"pending_work_summary\" IS NULL OR btrim(\"pending_work_summary\") <> ''")),
  check("p_eede04fb8a873567ed_ck", sql.raw("\"unresolved_context\" IS NULL OR btrim(\"unresolved_context\") <> ''")),
  check("p_0a1c6b2d1f9540a66d_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_9441bfc5b207a3b3a8_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_3010d20b2e59c56131_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_fc598a95648407da32_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_596ff40be80acf3c61_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_45322dbb49e63d586e_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_560909590338ea9abb_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_bddf1d0161c1491a0e_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_bfdefe5874fafbd7cf_fk","columns":["data_space_id","from_assignment_id"],"target":"hospital.nursing_assignments","targetColumns":["data_space_id","id"]},{"name":"p_78fcc78b4548254035_fk","columns":["data_space_id","to_assignment_id"],"target":"hospital.nursing_assignments","targetColumns":["data_space_id","id"]},{"name":"p_fc5c2ccfa314f932a8_fk","columns":["data_space_id","evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_805a2ac182f22d8065_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_6d640dca1049002a95_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("hospital.shift_endorsements", shiftEndorsements);
