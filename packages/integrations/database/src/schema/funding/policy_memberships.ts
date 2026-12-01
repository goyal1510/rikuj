import { uuid, text, date, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { fundingSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const policyMemberships = fundingSchema.table("policy_memberships", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  source_member_reference: text("source_member_reference"),
  beneficiary_name_context: text("beneficiary_name_context").notNull(),
  relation_to_policyholder: text("relation_to_policyholder"),
  member_from: date("member_from", { mode: "string" }),
  member_until: date("member_until", { mode: "string" }),
  source_benefit_scope: text("source_benefit_scope"),
  policy_version_id: uuid("policy_version_id").notNull(),
  patient_record_id: uuid("patient_record_id"),
  evidence_version_id: uuid("evidence_version_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_636fda4a0c8aa33054_ck", columns: [t.id] }),
  uniqueIndex("p_3fc69f1357c1b39f07_ix").on(t.public_id),
  uniqueIndex("p_fccd87ca7ae76047bc_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_3e68a9764ec2608348_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_de5defb4dd1d36dc12_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_5e76946c61b6177561_ix").on(t.record_reference_id),
  index("p_990eab4dbcc4c53c25_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_ce1945cbabba00e9d2_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_32c696c17baf8def49_ix").on(t.data_space_id, t.policy_version_id, t.id),
  index("p_328c1c68b4f41554de_ix").on(t.data_space_id, t.evidence_version_id, t.id).where(sql.raw("evidence_version_id IS NOT NULL")),
  index("p_51064f4c07c5356b87_ix").on(t.data_space_id, t.created_at, t.id),
  index("p_e0b775b7c24c548abd_ix").on(t.data_space_id, t.patient_record_id, t.created_at, t.id),
  check("p_76e0010639d1e00ab7_ck", sql.raw("reference_kind_key = 'funding.policy_memberships'")),
  check("p_1ed209cc4b21a8cd3f_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_1ede1b4b56b0c736a4_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_5e4afdc56a655164de_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_2f36f84f1ad02a7483_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_af7bec2d0e2413746b_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_30d8b05e27756d6ff7_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_053dabf115b5248a23_ck", sql.raw("\"source_member_reference\" IS NULL OR btrim(\"source_member_reference\") <> ''")),
  check("p_df048520839b163113_ck", sql.raw("\"beneficiary_name_context\" IS NULL OR btrim(\"beneficiary_name_context\") <> ''")),
  check("p_ac3cdccc0ba856eda8_ck", sql.raw("\"relation_to_policyholder\" IS NULL OR btrim(\"relation_to_policyholder\") <> ''")),
  check("p_c40cd8105cd298e72b_ck", sql.raw("\"member_from\" IS NULL OR isfinite(\"member_from\")")),
  check("p_cc05ee8f51222bb090_ck", sql.raw("\"member_until\" IS NULL OR isfinite(\"member_until\")")),
  check("p_5119db341f7ee34ce8_ck", sql.raw("\"source_benefit_scope\" IS NULL OR btrim(\"source_benefit_scope\") <> ''")),
  check("p_15581453a9667f94a8_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_1d903a194580c3dfcb_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  check("p_7afb4d92a825144d64_ck", sql.raw("\"member_until\" IS NULL OR \"member_from\" IS NULL OR \"member_until\" > \"member_from\"")),
  ...foreignKeys(t, [{"name":"p_a099308293773b037a_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_d7c450e4f921e21a59_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_5b4420f3f076ff178d_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_3e1cfe9df910eab0fc_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_e33dbd74b8c06b9442_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_28b8399abcf2999c97_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_3a36ef1455999f8ced_fk","columns":["data_space_id","policy_version_id"],"target":"funding.policy_versions","targetColumns":["data_space_id","id"]},{"name":"p_d877767a4533532181_fk","columns":["data_space_id","patient_record_id"],"target":"patient.patient_records","targetColumns":["data_space_id","id"]},{"name":"p_d456a7194b10c4b0a9_fk","columns":["data_space_id","evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_f78364c942da3e94d3_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_d3292eb1ac3de96d1f_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("funding.policy_memberships", policyMemberships);
