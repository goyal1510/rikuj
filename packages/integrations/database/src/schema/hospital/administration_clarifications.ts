import { uuid, text, timestamp, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { hospitalSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const administrationClarifications = hospitalSchema.table("administration_clarifications", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  raised_at: timestamp("raised_at", { withTimezone: true, precision: 6, mode: "string" }),
  question_text: text("question_text").notNull(),
  resolved_at: timestamp("resolved_at", { withTimezone: true, precision: 6, mode: "string" }),
  response_text: text("response_text"),
  prescription_item_id: uuid("prescription_item_id").notNull(),
  work_item_id: uuid("work_item_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_8587c0fa639376003f_ck", columns: [t.id] }),
  uniqueIndex("p_63d9b2d9a965dc2724_ix").on(t.public_id),
  uniqueIndex("p_a1d957fdc8529ca106_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_bdfc4143b21aa36243_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_c60bd9cbcd431e8f8d_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_6988fce9d945327264_ix").on(t.record_reference_id),
  index("p_b46113cfe2154a766a_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_6d759eac9dbc6108c2_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_eda986005e1dbbe589_ix").on(t.data_space_id, t.prescription_item_id, t.id),
  index("p_8093371bd9d0261723_ix").on(t.data_space_id, t.work_item_id, t.id).where(sql.raw("work_item_id IS NOT NULL")),
  index("p_c70ee9dfcf24fd5cb8_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_0c7a5fa4120fde10fc_ck", sql.raw("reference_kind_key = 'hospital.administration_clarifications'")),
  check("p_a0214c20d2dd259355_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_302f20093df99394b0_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_9c4f91df267e0221dd_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_c2f653418098d507f1_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_aef3de00bceb14dd79_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_ab6ff2f1ea925c9599_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_bb6af4ba43415e14bf_ck", sql.raw("\"raised_at\" IS NULL OR isfinite(\"raised_at\")")),
  check("p_0e75ad75f4bb6c6815_ck", sql.raw("\"question_text\" IS NULL OR btrim(\"question_text\") <> ''")),
  check("p_d8cd9e4c2a130b97c5_ck", sql.raw("\"resolved_at\" IS NULL OR isfinite(\"resolved_at\")")),
  check("p_16a37fa56b35aaa434_ck", sql.raw("\"response_text\" IS NULL OR btrim(\"response_text\") <> ''")),
  check("p_876e3bb58ef9b3d0c2_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_52990a39e297de1cb7_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_4db8b78e962599779f_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_14b49daf32b957b116_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_adafefc4eb9e7e3056_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_b3434d7521a6da95ff_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_173641e73b3d847fa6_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_bc1bbe1ea663384638_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_e3800d3c25e1d48a80_fk","columns":["data_space_id","prescription_item_id"],"target":"clinical.prescription_items","targetColumns":["data_space_id","id"]},{"name":"p_e7ec36c041ea3ae9c9_fk","columns":["data_space_id","work_item_id"],"target":"coordination.work_items","targetColumns":["data_space_id","id"]},{"name":"p_f3914b9f4791685587_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_16e9ee44193f7cde38_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("hospital.administration_clarifications", administrationClarifications);
