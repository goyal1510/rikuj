import { uuid, text, timestamp, numeric, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { financeSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const closeExceptions = financeSchema.table("close_exceptions", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  exception_kind: text("exception_kind").notNull(),
  amount: numeric("amount", { precision: 24, scale: 6 }),
  currency_code: text("currency_code").notNull(),
  opened_at: timestamp("opened_at", { withTimezone: true, precision: 6, mode: "string" }),
  resolved_at: timestamp("resolved_at", { withTimezone: true, precision: 6, mode: "string" }),
  resolution_basis: text("resolution_basis"),
  close_id: uuid("close_id").notNull(),
  work_item_id: uuid("work_item_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  exception_kind_version_id: uuid("exception_kind_version_id").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_9cb0adc3377bd41feb_ck", columns: [t.id] }),
  uniqueIndex("p_5473f623479deb3cdb_ix").on(t.public_id),
  uniqueIndex("p_fc25251c2297d9fb49_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_bdd585f2d333dae545_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_41dac7bf0372740100_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_2e41510935df279196_ix").on(t.record_reference_id),
  index("p_0e7550c5d9c6cc0953_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_550e4f1bcbe4191835_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_e80691c48f8294db74_ix").on(t.data_space_id, t.close_id, t.id),
  index("p_1041eac4b2d8ce00f4_ix").on(t.data_space_id, t.work_item_id, t.id).where(sql.raw("work_item_id IS NOT NULL")),
  index("p_a51e3fa3af93f232de_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_13c852a48ed2e7b625_ck", sql.raw("reference_kind_key = 'finance.close_exceptions'")),
  check("p_f9112649aead11fecb_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_ba284a11d207a038a6_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_5c17192f6df7398957_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_b53d940ba3184e83e1_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_de438209a7e9c1b491_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_7cc8b67e7e61c3a9fb_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_127ef6149131205576_ck", sql.raw("\"exception_kind\" IS NULL OR btrim(\"exception_kind\") <> ''")),
  check("p_46dd15e7858c68c157_ck", sql.raw("\"amount\" IS NULL OR \"amount\" NOT IN ('NaN'::numeric, 'Infinity'::numeric, '-Infinity'::numeric)")),
  check("p_217720f96902e442ff_ck", sql.raw("\"currency_code\" IS NULL OR btrim(\"currency_code\") <> ''")),
  check("p_7dce5f9039e5256a2f_ck", sql.raw("\"opened_at\" IS NULL OR isfinite(\"opened_at\")")),
  check("p_4f967dce2ca94d475a_ck", sql.raw("\"resolved_at\" IS NULL OR isfinite(\"resolved_at\")")),
  check("p_e802eac3d8804d960f_ck", sql.raw("\"resolution_basis\" IS NULL OR btrim(\"resolution_basis\") <> ''")),
  check("p_d2d8e6a42efc04efaf_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_33b5c37139f011eeb8_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_a26811eafb5b478586_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_dc4abecfa487b24baa_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_724e715976716f230e_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_51665f0acd31334176_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_73ce3ef42c53996939_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_d26e2c4a7aa9f2c117_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_17ab742c8bd44ac93e_fk","columns":["data_space_id","close_id"],"target":"finance.period_closes","targetColumns":["data_space_id","id"]},{"name":"p_ec5c9fe87de8f330ce_fk","columns":["data_space_id","work_item_id"],"target":"coordination.work_items","targetColumns":["data_space_id","id"]},{"name":"p_aff7d14f0b7d7e0745_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_270c22f2cd522ce4be_fk","columns":["exception_kind_version_id","exception_kind"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]},{"name":"p_16bd18998c7c6cbf79_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("finance.close_exceptions", closeExceptions);
