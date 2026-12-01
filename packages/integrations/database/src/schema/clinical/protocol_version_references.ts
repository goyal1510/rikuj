import { uuid, text, date, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { clinicalSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const protocolVersionReferences = clinicalSchema.table("protocol_version_references", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  protocol_purpose: text("protocol_purpose").notNull(),
  publisher: text("publisher").notNull(),
  version_label: text("version_label").notNull(),
  effective_from: date("effective_from", { mode: "string" }),
  effective_until: date("effective_until", { mode: "string" }),
  source_locator: text("source_locator"),
  evidence_version_id: uuid("evidence_version_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_f39a965b0b0428c7ea_ck", columns: [t.id] }),
  uniqueIndex("p_c35834c27e3dcea74e_ix").on(t.public_id),
  uniqueIndex("p_3195dfb551d9353c6b_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_5c27aa3c0096a4082d_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_06de12262bddeb6434_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_f701ea8ff35abfb7fe_ix").on(t.record_reference_id),
  index("p_242efbdfab6f31c906_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_b74012b949e96364ce_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_547de82abf587993a1_ix").on(t.data_space_id, t.evidence_version_id, t.id).where(sql.raw("evidence_version_id IS NOT NULL")),
  index("p_aee8664fa561b4bea0_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_0e6d5dcf97ad7693ff_ck", sql.raw("reference_kind_key = 'clinical.protocol_version_references'")),
  check("p_d40339da5545310a59_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_667ba154b12832a565_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_c3255b86999869002e_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_42fb7c293c723c38a0_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_55515033c997f6354f_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_0b6bca87cacadc8187_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_e85de6ac4d697d60d7_ck", sql.raw("\"protocol_purpose\" IS NULL OR btrim(\"protocol_purpose\") <> ''")),
  check("p_6219f0bc756caea7b2_ck", sql.raw("\"publisher\" IS NULL OR btrim(\"publisher\") <> ''")),
  check("p_1b3fa9fd2e50bb9a09_ck", sql.raw("\"version_label\" IS NULL OR btrim(\"version_label\") <> ''")),
  check("p_57433c353682a394f0_ck", sql.raw("\"effective_from\" IS NULL OR isfinite(\"effective_from\")")),
  check("p_dd403a9d94ec5a7c0e_ck", sql.raw("\"effective_until\" IS NULL OR isfinite(\"effective_until\")")),
  check("p_4fe23d62e895787f1f_ck", sql.raw("\"source_locator\" IS NULL OR btrim(\"source_locator\") <> ''")),
  check("p_165353a5e04775c83a_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_9bace5f2b69fb9a9c1_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  check("p_d1fba87ab84263378c_ck", sql.raw("\"effective_until\" IS NULL OR \"effective_from\" IS NULL OR \"effective_until\" > \"effective_from\"")),
  ...foreignKeys(t, [{"name":"p_88b9a7d7b3e2bb9437_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_46a020fa123b5d3b04_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_7d3c8508d2a7fe9bfc_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_b5b6bacaf321fef393_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_5e3bd1dedad7169786_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_03168a88131a36a787_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_36ba4f2fa011c77ead_fk","columns":["data_space_id","evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_ab8ab1fe781159c467_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_f201a70b97a663f9ad_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("clinical.protocol_version_references", protocolVersionReferences);
