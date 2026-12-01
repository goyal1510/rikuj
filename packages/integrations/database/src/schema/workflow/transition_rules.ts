import { uuid, text, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { workflowSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const transitionRules = workflowSchema.table("transition_rules", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  action_code: text("action_code").notNull(),
  from_state_code: text("from_state_code").notNull(),
  to_state_code: text("to_state_code").notNull(),
  reason_requirement: text("reason_requirement"),
  outcome_requirement: text("outcome_requirement"),
  guard_contract: text("guard_contract").notNull(),
  definition_version_id: uuid("definition_version_id").notNull(),
  capability_id: uuid("capability_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  action_code_version_id: uuid("action_code_version_id").notNull(),
  from_state_code_version_id: uuid("from_state_code_version_id").notNull(),
  to_state_code_version_id: uuid("to_state_code_version_id").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
}, t => [
  primaryKey({ name: "p_fab9ea5e4a7177e2b4_ck", columns: [t.id] }),
  uniqueIndex("p_ed3b8fe02c929de564_ix").on(t.public_id),
  uniqueIndex("p_31f5752f3d2a3790fe_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_f83108e0762c8c405d_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_5c9e4a92183a1b5986_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_932926dcb7698ee5ad_ix").on(t.record_reference_id),
  index("p_bad03a90f03be8bd70_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_f7db9dc6720e1a1a66_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_cb66d7d8935add6c0c_ix").on(t.data_space_id, t.definition_version_id, t.id),
  index("p_9f0fb108013595c3c5_ix").on(t.data_space_id, t.capability_id, t.id).where(sql.raw("capability_id IS NOT NULL")),
  index("p_1b2e357dcd79218fba_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_a2050c02aeaac5a4d4_ck", sql.raw("reference_kind_key = 'workflow.transition_rules'")),
  check("p_609d0944b24897604f_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_70a1de124674cb55eb_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_17ef7f2ba5e2167b1d_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_f78906608194dcb459_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_4236689da5f62d7d63_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_de5601a52d12afdcb0_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_87014e2900267d0300_ck", sql.raw("\"action_code\" IS NULL OR btrim(\"action_code\") <> ''")),
  check("p_5d2a65ce5f797a1871_ck", sql.raw("\"from_state_code\" IS NULL OR btrim(\"from_state_code\") <> ''")),
  check("p_8daee8495320c91691_ck", sql.raw("\"to_state_code\" IS NULL OR btrim(\"to_state_code\") <> ''")),
  check("p_f7d417d61e355bb5e9_ck", sql.raw("\"reason_requirement\" IS NULL OR btrim(\"reason_requirement\") <> ''")),
  check("p_1e687cb33b9560840d_ck", sql.raw("\"outcome_requirement\" IS NULL OR btrim(\"outcome_requirement\") <> ''")),
  check("p_617b9cd0a48fa6f262_ck", sql.raw("\"guard_contract\" IS NULL OR btrim(\"guard_contract\") <> ''")),
  check("p_3e22e8769a23ae8731_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  ...foreignKeys(t, [{"name":"p_43c54766f1d4f24ba0_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_031453865eb3cc0b23_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_2b71b7b8dca555fbc9_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_f7a6d52bcc52d74d76_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_98a74a139da0cdc7f1_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_e7e5d7eda04194297b_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_9039cfda2857287a6a_fk","columns":["data_space_id","definition_version_id"],"target":"workflow.definition_versions","targetColumns":["data_space_id","id"]},{"name":"p_2f5329cf211e5b7342_fk","columns":["capability_id"],"target":"iam.capability_definitions","targetColumns":["id"]},{"name":"p_aa70e795164bc5d1b3_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_932b9405537e3a2ed6_fk","columns":["action_code_version_id","action_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]},{"name":"p_6ed1da7aa42f7af295_fk","columns":["from_state_code_version_id","from_state_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]},{"name":"p_d4860d7b3b3e923839_fk","columns":["to_state_code_version_id","to_state_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]},{"name":"p_ac4b9660f42134f880_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("workflow.transition_rules", transitionRules);
