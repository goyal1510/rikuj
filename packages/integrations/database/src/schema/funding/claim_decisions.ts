import { uuid, text, timestamp, numeric, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { fundingSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const claimDecisions = fundingSchema.table("claim_decisions", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  decided_at: timestamp("decided_at", { withTimezone: true, precision: 6, mode: "string" }),
  decision_kind: text("decision_kind").notNull(),
  assessed_amount: numeric("assessed_amount", { precision: 24, scale: 6 }),
  payable_amount: numeric("payable_amount", { precision: 24, scale: 6 }),
  currency_code: text("currency_code").notNull(),
  reason_text: text("reason_text"),
  source_decision_reference: text("source_decision_reference"),
  claim_item_id: uuid("claim_item_id").notNull(),
  evidence_version_id: uuid("evidence_version_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  decision_kind_version_id: uuid("decision_kind_version_id").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_a4db9396796b909c0c_ck", columns: [t.id] }),
  uniqueIndex("p_a89a5d6db093b6afbe_ix").on(t.public_id),
  uniqueIndex("p_9414b13ea1345023e3_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_1f3f0248c366155243_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_43521825fa31a24121_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_8799825f6812d7013b_ix").on(t.record_reference_id),
  index("p_2b620eca8e03c8a936_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_ac8129b38724b4c1b5_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_29a29a9e486151ed8d_ix").on(t.data_space_id, t.claim_item_id, t.id),
  index("p_9c75122377b9ce5ec6_ix").on(t.data_space_id, t.evidence_version_id, t.id).where(sql.raw("evidence_version_id IS NOT NULL")),
  index("p_585e40040158159bdf_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_ffb48bf2661635c254_ck", sql.raw("reference_kind_key = 'funding.claim_decisions'")),
  check("p_5b36e97f815caf8934_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_cb0be1cf53a2d66835_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_cb0d2552e3e4e95501_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_7d752e15db9490c2d5_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_a55f3348bf4f049fee_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_60f37f99a77fbe8dde_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_92ddaacfdae969bc6d_ck", sql.raw("\"decided_at\" IS NULL OR isfinite(\"decided_at\")")),
  check("p_2f7ef02d8ee239c62c_ck", sql.raw("\"decision_kind\" IS NULL OR btrim(\"decision_kind\") <> ''")),
  check("p_b6c435ab89cc2b05e0_ck", sql.raw("\"assessed_amount\" IS NULL OR \"assessed_amount\" NOT IN ('NaN'::numeric, 'Infinity'::numeric, '-Infinity'::numeric)")),
  check("p_c3dc1104189a88b7b1_ck", sql.raw("\"payable_amount\" IS NULL OR \"payable_amount\" NOT IN ('NaN'::numeric, 'Infinity'::numeric, '-Infinity'::numeric)")),
  check("p_d5cce71a68e93d1294_ck", sql.raw("\"currency_code\" IS NULL OR btrim(\"currency_code\") <> ''")),
  check("p_9153d0a1659f74ccac_ck", sql.raw("\"reason_text\" IS NULL OR btrim(\"reason_text\") <> ''")),
  check("p_f45339819a4d35fcda_ck", sql.raw("\"source_decision_reference\" IS NULL OR btrim(\"source_decision_reference\") <> ''")),
  check("p_03ee14c00dc8edc7b1_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_781f8648df9c75355e_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_deff6d229852a0cce7_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_fcd2eac821017f6417_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_24acc6515f66f7cb5c_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_24309aebb87bc83a39_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_7d8b1d9f47b22f6159_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_3bb947c0c4594533ce_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_507b8f2ae8e825be64_fk","columns":["data_space_id","claim_item_id"],"target":"funding.claim_items","targetColumns":["data_space_id","id"]},{"name":"p_c60fd87ca1db9dae80_fk","columns":["data_space_id","evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_67f537a3b979195586_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_4d65be37b839f19ae7_fk","columns":["decision_kind_version_id","decision_kind"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]},{"name":"p_e63bb25ab1c272eaad_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("funding.claim_decisions", claimDecisions);
