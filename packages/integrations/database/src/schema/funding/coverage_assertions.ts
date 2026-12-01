import { uuid, text, timestamp, date, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { fundingSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const coverageAssertions = fundingSchema.table("coverage_assertions", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  asserted_status: text("asserted_status").notNull(),
  active_from: date("active_from", { mode: "string" }),
  active_until: date("active_until", { mode: "string" }),
  reported_at: timestamp("reported_at", { withTimezone: true, precision: 6, mode: "string" }),
  source_context: text("source_context"),
  coverage_id: uuid("coverage_id").notNull(),
  evidence_version_id: uuid("evidence_version_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_d393933f0290c9c4d8_ck", columns: [t.id] }),
  uniqueIndex("p_f89469d5e2200da8bc_ix").on(t.public_id),
  uniqueIndex("p_92fe712e78fa2e3bf8_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_dcea84431c14864aca_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_abca9a9d49bb4287da_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_0efb005401b6fedd33_ix").on(t.record_reference_id),
  index("p_00ed2ac2b59d3c897b_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_c0d21069b14c02ba65_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_251bb437df5a4428bc_ix").on(t.data_space_id, t.coverage_id, t.id),
  index("p_300f20eb89d0d805e8_ix").on(t.data_space_id, t.evidence_version_id, t.id).where(sql.raw("evidence_version_id IS NOT NULL")),
  index("p_8dcd3076cfaf1ffa24_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_449eec367f101ed13d_ck", sql.raw("reference_kind_key = 'funding.coverage_assertions'")),
  check("p_c1c9dc86ac0285fe67_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_75253a997852de179b_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_4eb7d1840881165ae3_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_212c2751a04979d2a1_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_30cbb5ddef70ac3c83_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_19fc212755ec9cf415_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_3ac0887f8193275017_ck", sql.raw("\"asserted_status\" IS NULL OR btrim(\"asserted_status\") <> ''")),
  check("p_d215de5cbb45bf3897_ck", sql.raw("\"active_from\" IS NULL OR isfinite(\"active_from\")")),
  check("p_b2bca1e1e6cf5d7045_ck", sql.raw("\"active_until\" IS NULL OR isfinite(\"active_until\")")),
  check("p_7870d1c2f295b16b2f_ck", sql.raw("\"reported_at\" IS NULL OR isfinite(\"reported_at\")")),
  check("p_2f4f5c0affd3dfd396_ck", sql.raw("\"source_context\" IS NULL OR btrim(\"source_context\") <> ''")),
  check("p_481f92c0aeaaafc206_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_02d9cd54bb25c548ae_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  check("p_58202e311a33a3a95d_ck", sql.raw("\"active_until\" IS NULL OR \"active_from\" IS NULL OR \"active_until\" > \"active_from\"")),
  ...foreignKeys(t, [{"name":"p_23ca55547e16eda65e_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_d3924bfd6b8236ea70_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_34b93298c322d1400e_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_6c4829ecd2d6d0bcdd_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_2df009ed8feee8c1ac_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_4c5ac20a5fb66398cb_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_91201a12c642ba6c5b_fk","columns":["data_space_id","coverage_id"],"target":"funding.coverages","targetColumns":["data_space_id","id"]},{"name":"p_5c5ab3f6426e24f173_fk","columns":["data_space_id","evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_478775ec7087635ac4_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_d931ba5c2ae1b56ef7_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("funding.coverage_assertions", coverageAssertions);
