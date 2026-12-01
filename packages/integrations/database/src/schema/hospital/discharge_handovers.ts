import { uuid, text, timestamp, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { hospitalSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const dischargeHandovers = hospitalSchema.table("discharge_handovers", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  delivered_at: timestamp("delivered_at", { withTimezone: true, precision: 6, mode: "string" }),
  recipient_context: text("recipient_context").notNull(),
  acknowledged_at: timestamp("acknowledged_at", { withTimezone: true, precision: 6, mode: "string" }),
  delivery_purpose: text("delivery_purpose").notNull(),
  summary_version_id: uuid("summary_version_id").notNull(),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_bd4252736d9e279c26_ck", columns: [t.id] }),
  uniqueIndex("p_9ee805ce1b0b14da38_ix").on(t.public_id),
  uniqueIndex("p_14e335c09516c6dd7c_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_e59c897f2b30046fcf_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_3614b74c599b5c6d8a_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_e6b678377b1f6004c2_ix").on(t.record_reference_id),
  index("p_aebf8808e37d54ae38_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_f733a9e855b92168a5_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_395285990315066fcb_ix").on(t.data_space_id, t.summary_version_id, t.id),
  index("p_5fc940f585c5395c01_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_0beba6beaf6f6eb355_ck", sql.raw("reference_kind_key = 'hospital.discharge_handovers'")),
  check("p_c14f0c7ffba760e22e_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_a5b67c343110e5dd8c_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_6d644d2b07cf9d33c6_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_ac2a0279e2a302b29c_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_8b63c5ce08b3667a35_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_13057806dd45229c35_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_d9d89848b1e51af9eb_ck", sql.raw("\"delivered_at\" IS NULL OR isfinite(\"delivered_at\")")),
  check("p_eab0764bb9e230457e_ck", sql.raw("\"recipient_context\" IS NULL OR btrim(\"recipient_context\") <> ''")),
  check("p_89fba956fcb0a1ccc4_ck", sql.raw("\"acknowledged_at\" IS NULL OR isfinite(\"acknowledged_at\")")),
  check("p_69919a77025cd10a8b_ck", sql.raw("\"delivery_purpose\" IS NULL OR btrim(\"delivery_purpose\") <> ''")),
  check("p_a25975b79b95d1d7ab_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_0c798471324cee163e_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_6bcc6f23650b2bd4aa_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_0dc182cb86728c184b_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_290ad4e3fb20279671_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_312ed0b14fc173c188_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_cd4837b9048c5f5fe4_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_141c57762869971a20_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_38aba1bf100b67cb73_fk","columns":["data_space_id","summary_version_id"],"target":"hospital.discharge_summary_versions","targetColumns":["data_space_id","id"]},{"name":"p_535520f9e22acc2d98_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_c6ba3f3d31e416ea3b_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("hospital.discharge_handovers", dischargeHandovers);
