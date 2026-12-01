import { uuid, text, timestamp, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { communicationSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const notificationIntents = communicationSchema.table("notification_intents", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  communication_purpose: text("communication_purpose").notNull(),
  prepared_at: timestamp("prepared_at", { withTimezone: true, precision: 6, mode: "string" }),
  recipient_context: text("recipient_context").notNull(),
  selected_scope: text("selected_scope").notNull(),
  scheduled_at: timestamp("scheduled_at", { withTimezone: true, precision: 6, mode: "string" }),
  template_version_id: uuid("template_version_id").notNull(),
  context_reference_id: uuid("context_reference_id").notNull(),
  disclosure_request_id: uuid("disclosure_request_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_c7f77c7a8163d87579_ck", columns: [t.id] }),
  uniqueIndex("p_b653b71047700ec70a_ix").on(t.public_id),
  uniqueIndex("p_fc973517d2c79fafee_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_d0cfaca10ce401ee81_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_132431628e8a05bed3_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_64a4c1ec001336ef9e_ix").on(t.record_reference_id),
  index("p_f26fed5a56f5dc04bc_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_466e0cd8ac854d50b6_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_2f1c4c87bc684b53d6_ix").on(t.data_space_id, t.template_version_id, t.id),
  index("p_0c27fd01c0214d7281_ix").on(t.data_space_id, t.context_reference_id, t.id),
  index("p_a9fa365fce1d1e14bd_ix").on(t.data_space_id, t.disclosure_request_id, t.id).where(sql.raw("disclosure_request_id IS NOT NULL")),
  index("p_d38df9ea65812ad296_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_861b98663c66503e6d_ck", sql.raw("reference_kind_key = 'communication.notification_intents'")),
  check("p_2258491e6ce1baa288_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_9d655050e7eec873b6_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_78b7bda9c95292c21f_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_ccd6e888df410a8903_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_716d3f538c6f3b5eda_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_884e81ef27537be6d1_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_ef8c259f8a52802288_ck", sql.raw("\"communication_purpose\" IS NULL OR btrim(\"communication_purpose\") <> ''")),
  check("p_ad392a079a98eddbb7_ck", sql.raw("\"prepared_at\" IS NULL OR isfinite(\"prepared_at\")")),
  check("p_cc003f8df7042dca2e_ck", sql.raw("\"recipient_context\" IS NULL OR btrim(\"recipient_context\") <> ''")),
  check("p_77d4426a0a47c824c2_ck", sql.raw("\"selected_scope\" IS NULL OR btrim(\"selected_scope\") <> ''")),
  check("p_ab1e0e888b5efe076a_ck", sql.raw("\"scheduled_at\" IS NULL OR isfinite(\"scheduled_at\")")),
  check("p_6a3be2559075cac204_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_519c920d9fbb84a13c_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_6fdd4a902a15b83042_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_2069a6817a81237b53_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_33569a197e16b2dbb2_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_fca0e0776c1cb67a4c_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_c5d31cf0a1b609b2b7_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_2835e4e83446ec826f_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_38e717eeba37405915_fk","columns":["data_space_id","template_version_id"],"target":"communication.template_versions","targetColumns":["data_space_id","id"]},{"name":"p_90e926d54ec4b413e1_fk","columns":["context_reference_id"],"target":"platform.record_references","targetColumns":["id"]},{"name":"p_08ddb56201da39abc7_fk","columns":["data_space_id","disclosure_request_id"],"target":"records.disclosure_requests","targetColumns":["data_space_id","id"]},{"name":"p_9fd512eadcf5c95310_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_dfb05238ed7021c989_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("communication.notification_intents", notificationIntents);
