import { uuid, text, timestamp, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { fundingSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const claimAppeals = fundingSchema.table("claim_appeals", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  submitted_at: timestamp("submitted_at", { withTimezone: true, precision: 6, mode: "string" }),
  appeal_reference: text("appeal_reference"),
  appeal_basis: text("appeal_basis").notNull(),
  response_due_at: timestamp("response_due_at", { withTimezone: true, precision: 6, mode: "string" }),
  recorded_outcome: text("recorded_outcome"),
  decision_id: uuid("decision_id").notNull(),
  evidence_version_id: uuid("evidence_version_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_bb1dff21b3b5be6061_ck", columns: [t.id] }),
  uniqueIndex("p_e2dba3b95e161ae532_ix").on(t.public_id),
  uniqueIndex("p_09b58510f57d9ad1fd_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_2bbb99183f89fdd7e9_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_0d7c29163899eca223_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_57ec10206fcbf16e79_ix").on(t.record_reference_id),
  index("p_9aac113a7a17c69fb2_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_e3c4ddf7b1be71d5e1_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_efe534a25971ef2f72_ix").on(t.data_space_id, t.decision_id, t.id),
  index("p_6a53f4185f595c47cf_ix").on(t.data_space_id, t.evidence_version_id, t.id).where(sql.raw("evidence_version_id IS NOT NULL")),
  index("p_b773eccfc46d246b6f_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_65a8d43f1d43cc5636_ck", sql.raw("reference_kind_key = 'funding.claim_appeals'")),
  check("p_6f584b344baa8c0794_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_24b403f8c8e5df6c6e_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_2d0c5ad66f4dfbc11c_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_78a34c15dba9d3b16d_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_983ec1106ce812f6f4_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_2d1fc4189ceeac755c_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_77a2c28be3e9f4909a_ck", sql.raw("\"submitted_at\" IS NULL OR isfinite(\"submitted_at\")")),
  check("p_7f50ff195e72d8970b_ck", sql.raw("\"appeal_reference\" IS NULL OR btrim(\"appeal_reference\") <> ''")),
  check("p_eea6a4e63c3f213660_ck", sql.raw("\"appeal_basis\" IS NULL OR btrim(\"appeal_basis\") <> ''")),
  check("p_e726cac0520916cd82_ck", sql.raw("\"response_due_at\" IS NULL OR isfinite(\"response_due_at\")")),
  check("p_0e0c32fc50e3d0d3da_ck", sql.raw("\"recorded_outcome\" IS NULL OR btrim(\"recorded_outcome\") <> ''")),
  check("p_7184f8b68f7c184832_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_b0272afe0a767bcc45_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_0de202375bdf0533ae_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_a9a467de8b46a5655c_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_238248334e262ec56d_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_516fabfce13d5e9a06_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_e303e2fc3b6740a09e_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_e94dfe74e85a5a63ce_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_3cc17000bc4e28cfe9_fk","columns":["data_space_id","decision_id"],"target":"funding.claim_decisions","targetColumns":["data_space_id","id"]},{"name":"p_6af9d5285a429859e6_fk","columns":["data_space_id","evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_094b1cf76c8965e981_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_b060497105a0fae2cd_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("funding.claim_appeals", claimAppeals);
