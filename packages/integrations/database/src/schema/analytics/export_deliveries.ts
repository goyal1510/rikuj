import { uuid, text, timestamp, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { analyticsSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns, bytea } from "../common.ts";

export const exportDeliveries = analyticsSchema.table("export_deliveries", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  prepared_at: timestamp("prepared_at", { withTimezone: true, precision: 6, mode: "string" }).notNull(),
  expires_at: timestamp("expires_at", { withTimezone: true, precision: 6, mode: "string" }).notNull(),
  delivered_at: timestamp("delivered_at", { withTimezone: true, precision: 6, mode: "string" }),
  recipient_context: text("recipient_context").notNull(),
  selection_digest: bytea("selection_digest").notNull(),
  report_run_id: uuid("report_run_id").notNull(),
  evidence_version_id: uuid("evidence_version_id").notNull(),
  disclosure_request_id: uuid("disclosure_request_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_dbd86aa2c00c5ff5cc_ck", columns: [t.id] }),
  uniqueIndex("p_e73a678549c32dfd9e_ix").on(t.public_id),
  uniqueIndex("p_a7217c0ac34422f652_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_f32fc33862c5c569c0_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_4b05f0108f71f164c0_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_633670ac76e3dcebd0_ix").on(t.record_reference_id),
  index("p_2e51efba82974facd4_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_e711f6967b3d768cb1_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_0f86fd2381297a97dd_ix").on(t.data_space_id, t.report_run_id, t.id),
  index("p_89c2fe80ed160a3169_ix").on(t.data_space_id, t.evidence_version_id, t.id),
  index("p_bbac00f01d3b768c10_ix").on(t.data_space_id, t.disclosure_request_id, t.id).where(sql.raw("disclosure_request_id IS NOT NULL")),
  index("p_af3706614e95b79b34_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_3b9f70a4f31bbbf89e_ck", sql.raw("reference_kind_key = 'analytics.export_deliveries'")),
  check("p_579a78839fa47c43ec_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_858b1e5f4ccd6b975a_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_85623753d642320d5f_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_57060d505267be4b6e_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_73cdd663a17f4700bd_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_3eb097a0259af3a3cb_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_cf591198aa37e1e6d1_ck", sql.raw("\"prepared_at\" IS NULL OR isfinite(\"prepared_at\")")),
  check("p_fe45da1ac4225a59f8_ck", sql.raw("\"expires_at\" IS NULL OR isfinite(\"expires_at\")")),
  check("p_aba0dd30736698c4a2_ck", sql.raw("\"delivered_at\" IS NULL OR isfinite(\"delivered_at\")")),
  check("p_a2e4fa19d474f60e7b_ck", sql.raw("\"recipient_context\" IS NULL OR btrim(\"recipient_context\") <> ''")),
  check("p_22d7f3103441185233_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_41ecd110aa7e510334_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_7f3d031ea654d8a0f4_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_30a72124ebc3d03a5a_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_6be129b0fbabe1dbf3_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_0bbf43fe0cbbb4bc0c_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_686d4c8358b562a9fe_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_209e77c07059652cee_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_7ee27d10085a9d9591_fk","columns":["data_space_id","report_run_id"],"target":"analytics.report_runs","targetColumns":["data_space_id","id"]},{"name":"p_deb4ad1e3bc821d320_fk","columns":["data_space_id","evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_ebe93eece32dbe16cf_fk","columns":["data_space_id","disclosure_request_id"],"target":"records.disclosure_requests","targetColumns":["data_space_id","id"]},{"name":"p_7d116da96a03757329_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_784cdae32315acb991_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("analytics.export_deliveries", exportDeliveries);
