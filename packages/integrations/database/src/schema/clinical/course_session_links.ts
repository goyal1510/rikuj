import { uuid, text, numeric, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { clinicalSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns, bigintString } from "../common.ts";

export const courseSessionLinks = clinicalSchema.table("course_session_links", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  session_number: bigintString("session_number"),
  planned_duration: numeric("planned_duration", { precision: 24, scale: 8 }),
  actual_duration: numeric("actual_duration", { precision: 24, scale: 8 }),
  duration_unit: text("duration_unit"),
  completion_context: text("completion_context"),
  course_id: uuid("course_id").notNull(),
  work_id: uuid("work_id"),
  plan_item_id: uuid("plan_item_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
}, t => [
  primaryKey({ name: "p_f58ebd6818db76d001_ck", columns: [t.id] }),
  uniqueIndex("p_4fb29dfabc64b43a00_ix").on(t.public_id),
  uniqueIndex("p_90d5e4d550999946db_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_6c5b9879472ceed4e8_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_f8d73a4dee0f07f7f0_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_b4f5223ed8be42b0cb_ix").on(t.record_reference_id),
  index("p_cdff7ca4280ef6a8da_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_6f72897eb3740e4421_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_e07714550609ccc546_ix").on(t.data_space_id, t.course_id, t.id),
  index("p_676350d5b29c380ee0_ix").on(t.data_space_id, t.work_id, t.id).where(sql.raw("work_id IS NOT NULL")),
  index("p_b599fb6c62400ed9c5_ix").on(t.data_space_id, t.plan_item_id, t.id).where(sql.raw("plan_item_id IS NOT NULL")),
  index("p_ae260fdcf09c649bd0_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_94ac4d9695592fbbaf_ck", sql.raw("reference_kind_key = 'clinical.course_session_links'")),
  check("p_175a8a706e5fcbd219_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_b525787a06d37e5bce_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_9f8c66f79936ab0d31_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_b473831a4abffa6890_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_a95cf612a2252961e9_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_c80f4a1fd03b1a0dba_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_bb6b9e7586f36d0880_ck", sql.raw("\"planned_duration\" IS NULL OR \"planned_duration\" NOT IN ('NaN'::numeric, 'Infinity'::numeric, '-Infinity'::numeric)")),
  check("p_b5f96d946dcd477953_ck", sql.raw("\"actual_duration\" IS NULL OR \"actual_duration\" NOT IN ('NaN'::numeric, 'Infinity'::numeric, '-Infinity'::numeric)")),
  check("p_c2031eaaae7bd6a419_ck", sql.raw("\"duration_unit\" IS NULL OR btrim(\"duration_unit\") <> ''")),
  check("p_3c9bdafb52a06342b7_ck", sql.raw("\"completion_context\" IS NULL OR btrim(\"completion_context\") <> ''")),
  check("p_45787f95efe3efb89d_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  ...foreignKeys(t, [{"name":"p_508e4d634dce55aaec_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_9869da498163e52817_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_05318e95874852303e_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_cb59e25fe9fdbc1d6c_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_282b81032150e4fdd0_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_f989389d13ef2830c8_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_7a901600f4dbaa4b48_fk","columns":["data_space_id","course_id"],"target":"clinical.care_courses","targetColumns":["data_space_id","id"]},{"name":"p_608e92d9c1d6912bb9_fk","columns":["data_space_id","work_id"],"target":"clinical.performed_works","targetColumns":["data_space_id","id"]},{"name":"p_5f949e59263acaf926_fk","columns":["data_space_id","plan_item_id"],"target":"clinical.plan_item_versions","targetColumns":["data_space_id","id"]},{"name":"p_9b443437cbf1892265_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_9e532dd7dc926bc3c6_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("clinical.course_session_links", courseSessionLinks);
