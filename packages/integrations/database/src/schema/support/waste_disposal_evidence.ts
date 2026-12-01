import { uuid, text, timestamp, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { supportSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const wasteDisposalEvidence = supportSchema.table("waste_disposal_evidence", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  record_purpose: text("record_purpose").notNull(),
  source_manifest_reference: text("source_manifest_reference"),
  reported_at: timestamp("reported_at", { withTimezone: true, precision: 6, mode: "string" }),
  reported_scope: text("reported_scope"),
  movement_id: uuid("movement_id").notNull(),
  evidence_version_id: uuid("evidence_version_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_d69db5c15ff5cd12da_ck", columns: [t.id] }),
  uniqueIndex("p_2fcf36b1d188eb7327_ix").on(t.public_id),
  uniqueIndex("p_4d4601e85c312088f6_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_73d7b19d1df0a84fe1_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_e204d06bc34bfe7550_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_a7a3c139bffaffe541_ix").on(t.record_reference_id),
  index("p_26b24fd7ef9fc3361a_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_447984ce6f325ea0f6_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_aa10287d9bd725a9f7_ix").on(t.data_space_id, t.movement_id, t.id),
  index("p_75095432c1dda92387_ix").on(t.data_space_id, t.evidence_version_id, t.id).where(sql.raw("evidence_version_id IS NOT NULL")),
  index("p_850dcb73505a292f0c_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_1bcf527a556e3fd2e1_ck", sql.raw("reference_kind_key = 'support.waste_disposal_evidence'")),
  check("p_ae26f6e70d46ec40bd_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_7e4641103b5d38e165_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_884a55d0797e26f410_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_71ca0043b89eb5f7f9_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_7a096188abf183620b_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_505ca89464a9979d82_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_fb032601094fc57ac3_ck", sql.raw("\"record_purpose\" IS NULL OR btrim(\"record_purpose\") <> ''")),
  check("p_b4d2930c91b3e0de60_ck", sql.raw("\"source_manifest_reference\" IS NULL OR btrim(\"source_manifest_reference\") <> ''")),
  check("p_51a53c8d5229bf259f_ck", sql.raw("\"reported_at\" IS NULL OR isfinite(\"reported_at\")")),
  check("p_b4042c9287769b29f9_ck", sql.raw("\"reported_scope\" IS NULL OR btrim(\"reported_scope\") <> ''")),
  check("p_333cb2e1c9e4d988b0_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_b6ce3805ec45c5ab02_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_012fd39bcca36f2780_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_9c058776f4194b311a_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_bf7f428bdcd71963f2_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_1e4cadeb8d09f44324_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_dee2710c874be077f7_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_5a1b1c5c590c37388e_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_28fd1a6271c52a0abf_fk","columns":["data_space_id","movement_id"],"target":"support.waste_movements","targetColumns":["data_space_id","id"]},{"name":"p_c96d6c8be2208b060a_fk","columns":["data_space_id","evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_991aadb2555ed79ff9_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_49eb75d501d4f2aebf_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("support.waste_disposal_evidence", wasteDisposalEvidence);
