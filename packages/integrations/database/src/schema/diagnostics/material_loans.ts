import { uuid, text, timestamp, date, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { diagnosticsSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const materialLoans = diagnosticsSchema.table("material_loans", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  issued_at: timestamp("issued_at", { withTimezone: true, precision: 6, mode: "string" }),
  recipient_context: text("recipient_context").notNull(),
  due_back_on: date("due_back_on", { mode: "string" }),
  returned_at: timestamp("returned_at", { withTimezone: true, precision: 6, mode: "string" }),
  condition_context: text("condition_context"),
  specimen_id: uuid("specimen_id").notNull(),
  evidence_version_id: uuid("evidence_version_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_33b4e682ed9eaeb9c0_ck", columns: [t.id] }),
  uniqueIndex("p_e179fa158886f7a508_ix").on(t.public_id),
  uniqueIndex("p_22ea0a853795a3eeee_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_e5a681fa1b6df29f6a_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_545e4c6ed7a300baa5_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_2a9fc661a0121edd11_ix").on(t.record_reference_id),
  index("p_958f1dfdfacde71550_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_6797cfc8ae8cbe38dc_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_858e947ffbf8ac9a71_ix").on(t.data_space_id, t.specimen_id, t.id),
  index("p_c611bfd6025f939610_ix").on(t.data_space_id, t.evidence_version_id, t.id).where(sql.raw("evidence_version_id IS NOT NULL")),
  index("p_e7350af0d937252a80_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_eac0113cac7cf1f3c5_ck", sql.raw("reference_kind_key = 'diagnostics.material_loans'")),
  check("p_db36f4d7f9a21ce52e_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_e770a75e0303169800_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_2bc351200c0fbe1e14_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_f3e1fb256f9250ca64_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_c322a5c8d2782d0499_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_8c4cc03d6c8b8d1fa1_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_88e1e18a5fc900380f_ck", sql.raw("\"issued_at\" IS NULL OR isfinite(\"issued_at\")")),
  check("p_9da0271a69e3d20741_ck", sql.raw("\"recipient_context\" IS NULL OR btrim(\"recipient_context\") <> ''")),
  check("p_cf626485f94e45733e_ck", sql.raw("\"due_back_on\" IS NULL OR isfinite(\"due_back_on\")")),
  check("p_5cca0be14e4b987719_ck", sql.raw("\"returned_at\" IS NULL OR isfinite(\"returned_at\")")),
  check("p_bbe65d38c8a0339101_ck", sql.raw("\"condition_context\" IS NULL OR btrim(\"condition_context\") <> ''")),
  check("p_fd33ad1d8d847370e2_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_53b5db41dfd74aed29_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_3a8f47e8eae8f188be_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_e9ebff56e357cf5c19_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_860e8d3c311512a27b_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_9fb0de1c90f2a6bda5_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_2dce67bd8473793561_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_ae39ab83d4b2221f7d_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_3db8e9f73e5fa3e3bd_fk","columns":["data_space_id","specimen_id"],"target":"diagnostics.specimens","targetColumns":["data_space_id","id"]},{"name":"p_df9c6a6fde70615645_fk","columns":["data_space_id","evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_7a3bc053814099c9f1_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_ed86eba122ef4f47ef_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("diagnostics.material_loans", materialLoans);
