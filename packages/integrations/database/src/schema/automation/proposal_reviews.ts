import { uuid, text, timestamp, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { automationSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns, bytea } from "../common.ts";

export const proposalReviews = automationSchema.table("proposal_reviews", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  reviewed_at: timestamp("reviewed_at", { withTimezone: true, precision: 6, mode: "string" }),
  decision_code: text("decision_code").notNull(),
  proposed_effect_digest: bytea("proposed_effect_digest").notNull(),
  rationale_text: text("rationale_text").notNull(),
  run_id: uuid("run_id").notNull(),
  authority_request_id: uuid("authority_request_id").notNull(),
  effect_reference_id: uuid("effect_reference_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  decision_code_version_id: uuid("decision_code_version_id").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_dd4c1dcae86c06ba9d_ck", columns: [t.id] }),
  uniqueIndex("p_0580f4201223358b32_ix").on(t.public_id),
  uniqueIndex("p_dfd5f544bed12bceaa_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_9f616113a6518439a4_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_5bfd40427c0dc21231_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_6af11d38c600a360a4_ix").on(t.record_reference_id),
  index("p_2e2938a83f8aa17cf6_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_c5aff6eb80481eee35_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_c86be0afe763a2faaa_ix").on(t.data_space_id, t.run_id, t.id),
  index("p_2b1db3c494e139e9b6_ix").on(t.data_space_id, t.authority_request_id, t.id),
  index("p_a5c1e19aad16e9c6fe_ix").on(t.data_space_id, t.effect_reference_id, t.id).where(sql.raw("effect_reference_id IS NOT NULL")),
  index("p_6eba33bf080094040b_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_6de87e8ae335d40c0b_ck", sql.raw("reference_kind_key = 'automation.proposal_reviews'")),
  check("p_c461dd14d7e5f37a49_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_1882ba58669b67fbb8_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_75bd34fe19ce8d9f14_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_9553c2ae752ac93446_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_ee33a6e8d701e14eec_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_19d9fc652187ec2b3a_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_f6fa366fdc2c3e9f65_ck", sql.raw("\"reviewed_at\" IS NULL OR isfinite(\"reviewed_at\")")),
  check("p_f0f88841c5933b4f0f_ck", sql.raw("\"decision_code\" IS NULL OR btrim(\"decision_code\") <> ''")),
  check("p_27b05be0669c357442_ck", sql.raw("\"rationale_text\" IS NULL OR btrim(\"rationale_text\") <> ''")),
  check("p_a0187d7ce4eec90522_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_3fc576e10e03240826_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_5c780575912c217ac4_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_d0d0d4129ea4da06ff_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_c98c029dd5ce589d42_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_d2b4dbe3ca97af54cf_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_a20dccf3985126a276_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_6e255335d2f324f260_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_2cd8563b06bca4ddb7_fk","columns":["data_space_id","run_id"],"target":"automation.runs","targetColumns":["data_space_id","id"]},{"name":"p_6876a7f7783299b9ae_fk","columns":["data_space_id","authority_request_id"],"target":"iam.authority_requests","targetColumns":["data_space_id","id"]},{"name":"p_f7ff51592860ac30ba_fk","columns":["effect_reference_id"],"target":"platform.record_references","targetColumns":["id"]},{"name":"p_fa3e476c36f328a23b_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_89fcc8a6fc410bac01_fk","columns":["decision_code_version_id","decision_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]},{"name":"p_9fe63fc29277edeffd_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("automation.proposal_reviews", proposalReviews);
