import { uuid, text, timestamp, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { diagnosticsSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const resultNotifications = diagnosticsSchema.table("result_notifications", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  notification_purpose: text("notification_purpose").notNull(),
  attempted_at: timestamp("attempted_at", { withTimezone: true, precision: 6, mode: "string" }),
  delivered_at: timestamp("delivered_at", { withTimezone: true, precision: 6, mode: "string" }),
  acknowledged_at: timestamp("acknowledged_at", { withTimezone: true, precision: 6, mode: "string" }),
  recipient_context: text("recipient_context"),
  report_version_id: uuid("report_version_id").notNull(),
  review_id: uuid("review_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_06fa8ee7082eb84107_ck", columns: [t.id] }),
  uniqueIndex("p_c0a7a85de55d77ea1c_ix").on(t.public_id),
  uniqueIndex("p_2caab890b7b4a5f717_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_93a2a4f4ffd94f4087_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_d8215f3a9c816a7e3f_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_c335380521f1972dfc_ix").on(t.record_reference_id),
  index("p_09d47975b8d6779e8f_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_8654f302ab9101129d_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_00b4a38833c9429330_ix").on(t.data_space_id, t.report_version_id, t.id),
  index("p_edf15e5236df7b9234_ix").on(t.data_space_id, t.review_id, t.id).where(sql.raw("review_id IS NOT NULL")),
  index("p_60d948f4e245c29371_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_a42bca75004b771b6c_ck", sql.raw("reference_kind_key = 'diagnostics.result_notifications'")),
  check("p_8f28c24deb23497446_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_2592e9d5a95db0cc5a_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_4157fc9414b5e84d7b_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_dac1ea25884355c9ec_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_efad8bda11fb5e2f47_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_35fbf10b7d4024b902_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_5c739205d1eaf59a25_ck", sql.raw("\"notification_purpose\" IS NULL OR btrim(\"notification_purpose\") <> ''")),
  check("p_e78d9ef327f55a1799_ck", sql.raw("\"attempted_at\" IS NULL OR isfinite(\"attempted_at\")")),
  check("p_0c5e807988c8cb9f28_ck", sql.raw("\"delivered_at\" IS NULL OR isfinite(\"delivered_at\")")),
  check("p_4c609cb76d31530bb1_ck", sql.raw("\"acknowledged_at\" IS NULL OR isfinite(\"acknowledged_at\")")),
  check("p_3435f7ea646b927641_ck", sql.raw("\"recipient_context\" IS NULL OR btrim(\"recipient_context\") <> ''")),
  check("p_3df6a38478e4bb6af1_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_8a093e5f547b0c1ade_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_9782b85d46d1273065_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_d8c29a35c67cbcc5f5_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_083debf51ee161ff4f_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_460719adfc6c5ab9ee_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_4dc8dda7a944b50364_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_22db5ddbb9080dc175_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_43a64bdb481bed9d68_fk","columns":["data_space_id","report_version_id"],"target":"diagnostics.report_versions","targetColumns":["data_space_id","id"]},{"name":"p_8d48c5461ef5fc2b21_fk","columns":["data_space_id","review_id"],"target":"clinical.clinical_reviews","targetColumns":["data_space_id","id"]},{"name":"p_a1f18bf0941dd15f98_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_70bd10cc8f085416e7_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("diagnostics.result_notifications", resultNotifications);
