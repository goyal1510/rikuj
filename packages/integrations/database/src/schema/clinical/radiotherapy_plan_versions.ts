import { uuid, text, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { clinicalSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const radiotherapyPlanVersions = clinicalSchema.table("radiotherapy_plan_versions", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  source_plan_reference: text("source_plan_reference"),
  version_label: text("version_label").notNull(),
  source_technique_text: text("source_technique_text"),
  planned_fraction_context: text("planned_fraction_context"),
  course_id: uuid("course_id").notNull(),
  previous_plan_id: uuid("previous_plan_id"),
  evidence_version_id: uuid("evidence_version_id").notNull(),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
}, t => [
  primaryKey({ name: "p_70c6de70480bbab325_ck", columns: [t.id] }),
  uniqueIndex("p_896e287d3e94045a8e_ix").on(t.public_id),
  uniqueIndex("p_836e6fafd672d7d61d_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_7bbca5467c8004ec20_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_70b7df8be7ca2edacc_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_2ee7dae63d23cf0612_ix").on(t.record_reference_id),
  index("p_7577b1dc59ae913d9d_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_17ce7bdebea5a1a5c0_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_39ee713642220b1342_ix").on(t.data_space_id, t.course_id, t.id),
  index("p_f5018c5ad3d7177819_ix").on(t.data_space_id, t.previous_plan_id, t.id).where(sql.raw("previous_plan_id IS NOT NULL")),
  index("p_b33c4c9de5b3b2767c_ix").on(t.data_space_id, t.evidence_version_id, t.id),
  index("p_95a194632bed7d8e2e_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_78b60801ea39ab3954_ck", sql.raw("reference_kind_key = 'clinical.radiotherapy_plan_versions'")),
  check("p_f9b6a8c0d98fc9ae91_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_350326c21bf439ceb9_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_5fedd4adfc92e57fc4_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_8a7833c6d923b757ac_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_52e74cf2e13d089143_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_fc6facc8d934812d5a_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_1d1997b9f5f44ddb7e_ck", sql.raw("\"source_plan_reference\" IS NULL OR btrim(\"source_plan_reference\") <> ''")),
  check("p_6ddff4448b4ef0c269_ck", sql.raw("\"version_label\" IS NULL OR btrim(\"version_label\") <> ''")),
  check("p_7f680beabacdfc14a3_ck", sql.raw("\"source_technique_text\" IS NULL OR btrim(\"source_technique_text\") <> ''")),
  check("p_818dc974f98b484417_ck", sql.raw("\"planned_fraction_context\" IS NULL OR btrim(\"planned_fraction_context\") <> ''")),
  check("p_a43951bbe22a877273_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  ...foreignKeys(t, [{"name":"p_ae7e81d1d9d56841c8_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_367b94286201df89c0_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_7e8319f96c4503b848_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_7034aa94558183e254_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_53a482d6c728117990_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_de780ff0d7f0b7e314_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_6c1ba3f2412b3f1ff3_fk","columns":["data_space_id","course_id"],"target":"clinical.care_courses","targetColumns":["data_space_id","id"]},{"name":"p_eab9e833a5fe44835b_fk","columns":["data_space_id","previous_plan_id"],"target":"clinical.radiotherapy_plan_versions","targetColumns":["data_space_id","id"]},{"name":"p_2c5c965de3b71b5362_fk","columns":["data_space_id","evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_164af6314529d48c90_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_b32cdae6e20988fd05_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("clinical.radiotherapy_plan_versions", radiotherapyPlanVersions);
