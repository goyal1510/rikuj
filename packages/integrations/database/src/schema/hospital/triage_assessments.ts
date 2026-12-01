import { uuid, text, timestamp, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { hospitalSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const triageAssessments = hospitalSchema.table("triage_assessments", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  assessed_at: timestamp("assessed_at", { withTimezone: true, precision: 6, mode: "string" }),
  recorded_category: text("recorded_category").notNull(),
  method_reference: text("method_reference").notNull(),
  reassessment_reason: text("reassessment_reason"),
  presentation_id: uuid("presentation_id").notNull(),
  evidence_version_id: uuid("evidence_version_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_fe2c3cca05a812b204_ck", columns: [t.id] }),
  uniqueIndex("p_f7842e42c046e8bf7f_ix").on(t.public_id),
  uniqueIndex("p_c4a95f34f4ec8c821c_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_e99a636180fbe180d6_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_bb39d68972c529ea89_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_3a3413bfec26edbc15_ix").on(t.record_reference_id),
  index("p_e7cd84398560c246bd_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_66730b1b11a7e6c720_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_9773d092ff5c176bf4_ix").on(t.data_space_id, t.presentation_id, t.id),
  index("p_8bd0826fe1932aadd7_ix").on(t.data_space_id, t.evidence_version_id, t.id).where(sql.raw("evidence_version_id IS NOT NULL")),
  index("p_3ba4e17dacdf307d79_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_2964ae07ab9c6d26c5_ck", sql.raw("reference_kind_key = 'hospital.triage_assessments'")),
  check("p_3413b775eb581ccb4b_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_c2e78186885af73bd3_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_46baa7e02eca480ac8_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_1b7fe473d19b71da8d_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_0d34b35aaa2cf9e9a4_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_51cd45d0f2951dabce_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_876e0df1d41363d68f_ck", sql.raw("\"assessed_at\" IS NULL OR isfinite(\"assessed_at\")")),
  check("p_b6ea922d977692911b_ck", sql.raw("\"recorded_category\" IS NULL OR btrim(\"recorded_category\") <> ''")),
  check("p_dfea942d9cbee9d167_ck", sql.raw("\"method_reference\" IS NULL OR btrim(\"method_reference\") <> ''")),
  check("p_8c1068801b37127e70_ck", sql.raw("\"reassessment_reason\" IS NULL OR btrim(\"reassessment_reason\") <> ''")),
  check("p_2e2b124817dd367165_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_0504341df528abe710_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_be35c6c215d752dada_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_325e94fe613f36e4d8_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_489ca284eef747f9f9_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_b3a8e2d57f8e42d7b3_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_3721a991f5b57a4bfb_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_dd7fbed2baba7cc4b0_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_4d83fa99f38c09b997_fk","columns":["data_space_id","presentation_id"],"target":"hospital.emergency_presentations","targetColumns":["data_space_id","id"]},{"name":"p_2a93bcf951d612177d_fk","columns":["data_space_id","evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_11f2b00e22a7f6ffb3_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_bf74b9a8a6efd1fd73_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("hospital.triage_assessments", triageAssessments);
