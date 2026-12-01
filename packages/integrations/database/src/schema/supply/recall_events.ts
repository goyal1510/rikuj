import { uuid, text, timestamp, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { supplySchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const recallEvents = supplySchema.table("recall_events", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  recall_reference: text("recall_reference").notNull(),
  notified_at: timestamp("notified_at", { withTimezone: true, precision: 6, mode: "string" }),
  affected_scope: text("affected_scope"),
  resolution_context: text("resolution_context"),
  product_id: uuid("product_id").notNull(),
  evidence_version_id: uuid("evidence_version_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_47b750c3b2434377b6_ck", columns: [t.id] }),
  uniqueIndex("p_8fc348fab0b8f6868e_ix").on(t.public_id),
  uniqueIndex("p_29d9f4cd58a7fdaf85_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_2d34167551a9b9acc2_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_da21a5ca4f57c7e19b_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_8b7af60d16df5cc705_ix").on(t.record_reference_id),
  index("p_9cbf48558e117a9ecc_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_fb0ea43e79bc087333_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_450550770ca26d958a_ix").on(t.data_space_id, t.product_id, t.id),
  index("p_e4a4a5a407f76ca018_ix").on(t.data_space_id, t.evidence_version_id, t.id).where(sql.raw("evidence_version_id IS NOT NULL")),
  index("p_b2318c510189dba44b_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_e572b7423de670910e_ck", sql.raw("reference_kind_key = 'supply.recall_events'")),
  check("p_ed390f4f34fc7b6943_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_617a1d3cb132ef9179_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_eda42024631b34f680_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_6231df1a413787cd20_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_5c66f43b9407e69f51_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_96ce0d42ea7e6164eb_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_fa08bafc7416081a7e_ck", sql.raw("\"recall_reference\" IS NULL OR btrim(\"recall_reference\") <> ''")),
  check("p_d389b363e5218fef49_ck", sql.raw("\"notified_at\" IS NULL OR isfinite(\"notified_at\")")),
  check("p_a4b727aa0163712364_ck", sql.raw("\"affected_scope\" IS NULL OR btrim(\"affected_scope\") <> ''")),
  check("p_d8db00add47f4b4161_ck", sql.raw("\"resolution_context\" IS NULL OR btrim(\"resolution_context\") <> ''")),
  check("p_264b57adfc627ebd99_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_58843b44dc3c4bc587_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_99fc78b715d29f43ae_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_d3b24b53885bd7f4ea_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_6b6d9eda75b1ff8c92_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_89958b63cb1f708587_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_57606e8e61122ec639_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_72e8ddaaea3657d8fd_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_0b25b01a8674b43a86_fk","columns":["data_space_id","product_id"],"target":"catalogue.product_definitions","targetColumns":["data_space_id","id"]},{"name":"p_06d963f8c47fb73a46_fk","columns":["data_space_id","evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_fd5dfc1a8c127305c6_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_4720f2219886752d99_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("supply.recall_events", recallEvents);
