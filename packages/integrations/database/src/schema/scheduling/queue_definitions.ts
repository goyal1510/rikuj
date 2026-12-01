import { uuid, text, date, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { schedulingSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const queueDefinitions = schedulingSchema.table("queue_definitions", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  queue_purpose: text("queue_purpose").notNull(),
  token_issuer_context: text("token_issuer_context"),
  active_from: date("active_from", { mode: "string" }),
  active_until: date("active_until", { mode: "string" }),
  site_id: uuid("site_id").notNull(),
  service_offer_id: uuid("service_offer_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_764819250adaf2a1d2_ck", columns: [t.id] }),
  uniqueIndex("p_f36ce64e984d9d9305_ix").on(t.public_id),
  uniqueIndex("p_30d75a67bc3d746929_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_08eec4d116ce32ae1a_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_94c4904f1907bbb4df_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_3ee93ef6ad7c8d58bc_ix").on(t.record_reference_id),
  index("p_7133d1899c05b48188_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_c9338c9008d1aead0f_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_d3c15439c1861d98c8_ix").on(t.data_space_id, t.site_id, t.id),
  index("p_383916b82f15b66fcd_ix").on(t.data_space_id, t.service_offer_id, t.id).where(sql.raw("service_offer_id IS NOT NULL")),
  index("p_4bbed876cdacbfac22_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_8868a952726c2622d9_ck", sql.raw("reference_kind_key = 'scheduling.queue_definitions'")),
  check("p_63cd4ebcadfaea8d70_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_6c027278858c51209e_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_6219763cbfef373086_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_6375e981fe83c52701_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_8d397bdc72e212650d_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_c1e047bb4214d1f7fe_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_3cf237f5b28e9f2fcb_ck", sql.raw("\"queue_purpose\" IS NULL OR btrim(\"queue_purpose\") <> ''")),
  check("p_2118f91240a1a01fe9_ck", sql.raw("\"token_issuer_context\" IS NULL OR btrim(\"token_issuer_context\") <> ''")),
  check("p_2d4ed9be8e5704f099_ck", sql.raw("\"active_from\" IS NULL OR isfinite(\"active_from\")")),
  check("p_ef0564f224d9662703_ck", sql.raw("\"active_until\" IS NULL OR isfinite(\"active_until\")")),
  check("p_3fa1d46ac769cd1320_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_8226d00ac8a5d9f4c1_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  check("p_ce072fe08f512148f0_ck", sql.raw("\"active_until\" IS NULL OR \"active_from\" IS NULL OR \"active_until\" > \"active_from\"")),
  ...foreignKeys(t, [{"name":"p_85fcafae61cbaa622c_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_37f713dc89f9f4a46c_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_509225cb161f3adc66_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_17aa044a4349cf2cf3_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_230e0df03e4257bd13_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_872ade3a36a3d16c1b_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_69117154ddb166d3f5_fk","columns":["data_space_id","site_id"],"target":"organisation.sites","targetColumns":["data_space_id","id"]},{"name":"p_880da5857987016ae8_fk","columns":["data_space_id","service_offer_id"],"target":"organisation.service_offers","targetColumns":["data_space_id","id"]},{"name":"p_0969b92efc8bc0960d_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_634b310355126bd74e_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("scheduling.queue_definitions", queueDefinitions);
