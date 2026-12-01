import { uuid, text, timestamp, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { supportSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const serviceRequests = supportSchema.table("service_requests", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  request_kind: text("request_kind").notNull(),
  requested_at: timestamp("requested_at", { withTimezone: true, precision: 6, mode: "string" }),
  accepted_at: timestamp("accepted_at", { withTimezone: true, precision: 6, mode: "string" }),
  completed_at: timestamp("completed_at", { withTimezone: true, precision: 6, mode: "string" }),
  requested_scope: text("requested_scope").notNull(),
  result_context: text("result_context"),
  site_id: uuid("site_id").notNull(),
  location_id: uuid("location_id"),
  work_item_id: uuid("work_item_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  request_kind_version_id: uuid("request_kind_version_id").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_e8be9c678e69a23bf5_ck", columns: [t.id] }),
  uniqueIndex("p_80dfebfd5da5b131f4_ix").on(t.public_id),
  uniqueIndex("p_40caa49539db0e3a60_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_d6d87f635fa6e9083c_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_7f77dc15f4f39964af_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_907eb422acf48561a0_ix").on(t.record_reference_id),
  index("p_25290c18bef2020383_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_a80f2c3c89df92119d_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_e6456df126f6642033_ix").on(t.data_space_id, t.site_id, t.id),
  index("p_4d0a38d75164e11369_ix").on(t.data_space_id, t.location_id, t.id).where(sql.raw("location_id IS NOT NULL")),
  index("p_550e6c5ce3d9c4f1d7_ix").on(t.data_space_id, t.work_item_id, t.id).where(sql.raw("work_item_id IS NOT NULL")),
  index("p_0faf75347b71fb8ad7_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_438b0b37d998491402_ck", sql.raw("reference_kind_key = 'support.service_requests'")),
  check("p_758ea28e99fa63e157_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_2011733feaa42ba09a_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_c73e85b1d735f0d8fe_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_35a6b4eef61018609f_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_63fbe8d3d62cf47698_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_00a750febc84f4c63e_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_dbe760cad0952e41a7_ck", sql.raw("\"request_kind\" IS NULL OR btrim(\"request_kind\") <> ''")),
  check("p_5f5309adc50d1c7258_ck", sql.raw("\"requested_at\" IS NULL OR isfinite(\"requested_at\")")),
  check("p_a325ba897a5b2f65be_ck", sql.raw("\"accepted_at\" IS NULL OR isfinite(\"accepted_at\")")),
  check("p_cb031a037b7ea57217_ck", sql.raw("\"completed_at\" IS NULL OR isfinite(\"completed_at\")")),
  check("p_3b93dadb3ca84abb80_ck", sql.raw("\"requested_scope\" IS NULL OR btrim(\"requested_scope\") <> ''")),
  check("p_60db44ae0c6ff181e7_ck", sql.raw("\"result_context\" IS NULL OR btrim(\"result_context\") <> ''")),
  check("p_26ea3714476255c239_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_b250d695faa2d579a0_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_d9c1afc35b7b1a94dd_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_488b0d1c1c1c3f9f8a_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_d4b22c6e8e34534d3b_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_fa6bfa944e4cd03a86_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_ebed0d331b66993e33_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_eaf0ca1ea9f97e9037_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_77b675537aeadaf698_fk","columns":["data_space_id","site_id"],"target":"organisation.sites","targetColumns":["data_space_id","id"]},{"name":"p_0f40eb1d0df80cd6a3_fk","columns":["data_space_id","location_id"],"target":"organisation.locations","targetColumns":["data_space_id","id"]},{"name":"p_8cc94ed209024f86e8_fk","columns":["data_space_id","work_item_id"],"target":"coordination.work_items","targetColumns":["data_space_id","id"]},{"name":"p_8fa561b0c33c7a920d_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_25dc7f07523e2eb269_fk","columns":["request_kind_version_id","request_kind"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]},{"name":"p_525d5cdd98019c2d0a_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("support.service_requests", serviceRequests);
