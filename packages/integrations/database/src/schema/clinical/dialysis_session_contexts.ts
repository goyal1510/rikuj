import { uuid, text, numeric, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { clinicalSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const dialysisSessionContexts = clinicalSchema.table("dialysis_session_contexts", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  source_session_reference: text("source_session_reference"),
  actual_duration: numeric("actual_duration", { precision: 24, scale: 8 }),
  duration_unit: text("duration_unit"),
  access_context: text("access_context"),
  completion_context: text("completion_context").notNull(),
  course_id: uuid("course_id"),
  work_id: uuid("work_id"),
  device_use_id: uuid("device_use_id"),
  evidence_version_id: uuid("evidence_version_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
}, t => [
  primaryKey({ name: "p_c41228d4b76ae49f6c_ck", columns: [t.id] }),
  uniqueIndex("p_36d837c1a386fbf7fe_ix").on(t.public_id),
  uniqueIndex("p_9c42cbc444fd07a7a8_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_0e4e15cb4bb86a8ab2_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_d6b448b34591734afd_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_0f890f319bfa3b002c_ix").on(t.record_reference_id),
  index("p_e89e74ce9cae3e4579_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_e32bca3afeeee09164_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_0fd54313e5ef4196a1_ix").on(t.data_space_id, t.course_id, t.id).where(sql.raw("course_id IS NOT NULL")),
  index("p_a57352d3608e778d3f_ix").on(t.data_space_id, t.work_id, t.id).where(sql.raw("work_id IS NOT NULL")),
  index("p_55d528c8c1ab9a3f92_ix").on(t.data_space_id, t.device_use_id, t.id).where(sql.raw("device_use_id IS NOT NULL")),
  index("p_92ee17ab2462b68b96_ix").on(t.data_space_id, t.evidence_version_id, t.id).where(sql.raw("evidence_version_id IS NOT NULL")),
  index("p_b11cdb155a81e68db0_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_82bc8726466fee422c_ck", sql.raw("reference_kind_key = 'clinical.dialysis_session_contexts'")),
  check("p_f27f38fc4a1ae2f9a3_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_d5760a42184757c798_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_0d9ba197306b4a7104_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_8daba4f540fd2956cc_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_64005e2eb2dec0d9cd_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_9f876195df5eef7708_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_1120973ff7e9928ce1_ck", sql.raw("\"source_session_reference\" IS NULL OR btrim(\"source_session_reference\") <> ''")),
  check("p_22b9a159a6afc2fa08_ck", sql.raw("\"actual_duration\" IS NULL OR \"actual_duration\" NOT IN ('NaN'::numeric, 'Infinity'::numeric, '-Infinity'::numeric)")),
  check("p_69ac62566d17c5ffb4_ck", sql.raw("\"duration_unit\" IS NULL OR btrim(\"duration_unit\") <> ''")),
  check("p_eaec0d12e43872a1ac_ck", sql.raw("\"access_context\" IS NULL OR btrim(\"access_context\") <> ''")),
  check("p_1da3ed12c2308c317f_ck", sql.raw("\"completion_context\" IS NULL OR btrim(\"completion_context\") <> ''")),
  check("p_fb9abaa9b0cef6634d_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  ...foreignKeys(t, [{"name":"p_5d535c08166f7958c8_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_924726979f67b6a51a_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_a2bf4183755fdfc263_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_933271f9a42379097c_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_b7d21cae0f0a9cb2a7_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_a9368ef57063305fa7_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_df6d32d8e7a1d50c87_fk","columns":["data_space_id","course_id"],"target":"clinical.care_courses","targetColumns":["data_space_id","id"]},{"name":"p_4702cf2feeb13fd20b_fk","columns":["data_space_id","work_id"],"target":"clinical.performed_works","targetColumns":["data_space_id","id"]},{"name":"p_1aedcef2000dd69145_fk","columns":["data_space_id","device_use_id"],"target":"supply.device_uses","targetColumns":["data_space_id","id"]},{"name":"p_3f776c6d9c6d0597ef_fk","columns":["data_space_id","evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_c7752eaa2300a6b9cb_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_9aef243faf805eb065_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("clinical.dialysis_session_contexts", dialysisSessionContexts);
