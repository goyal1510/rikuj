import { uuid, text, timestamp, numeric, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { fundingSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const settlementItems = fundingSchema.table("settlement_items", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  advised_at: timestamp("advised_at", { withTimezone: true, precision: 6, mode: "string" }),
  payable_amount: numeric("payable_amount", { precision: 24, scale: 6 }).notNull(),
  currency_code: text("currency_code").notNull(),
  recipient_context: text("recipient_context").notNull(),
  source_settlement_reference: text("source_settlement_reference"),
  deduction_context: text("deduction_context"),
  decision_id: uuid("decision_id").notNull(),
  movement_evidence_id: uuid("movement_evidence_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_1a283af7673aa8ddd7_ck", columns: [t.id] }),
  uniqueIndex("p_ca2c364368b6419715_ix").on(t.public_id),
  uniqueIndex("p_ff7c7c33429f3a07a8_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_f0f372a6660f11fd1d_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_1a8c1e5505fcbc82ce_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_d10d355adec8468767_ix").on(t.record_reference_id),
  index("p_98f4a00894a6122e18_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_2e159ec90fdf114c0c_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_61d137451fc1916d5f_ix").on(t.data_space_id, t.decision_id, t.id),
  index("p_54e715b288e730922a_ix").on(t.data_space_id, t.movement_evidence_id, t.id).where(sql.raw("movement_evidence_id IS NOT NULL")),
  index("p_d0fd5881feaaf0ee06_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_8495206204a207ce79_ck", sql.raw("reference_kind_key = 'funding.settlement_items'")),
  check("p_3ba9179e191c9e86c4_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_1e04ecc21ae91de781_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_6387534769cc9209f2_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_07cc6658ec9a943eb9_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_da11fea4334fc1ef0d_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_73705dcf5817f99db9_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_e91912668f0354b26a_ck", sql.raw("\"advised_at\" IS NULL OR isfinite(\"advised_at\")")),
  check("p_418df6676d112bcf51_ck", sql.raw("\"payable_amount\" IS NULL OR \"payable_amount\" NOT IN ('NaN'::numeric, 'Infinity'::numeric, '-Infinity'::numeric)")),
  check("p_34a8742b3a5de3e507_ck", sql.raw("\"currency_code\" IS NULL OR btrim(\"currency_code\") <> ''")),
  check("p_fae5d59a3d630d3c7c_ck", sql.raw("\"recipient_context\" IS NULL OR btrim(\"recipient_context\") <> ''")),
  check("p_4911e42db1fe1ebe2e_ck", sql.raw("\"source_settlement_reference\" IS NULL OR btrim(\"source_settlement_reference\") <> ''")),
  check("p_a815f5578699d75c66_ck", sql.raw("\"deduction_context\" IS NULL OR btrim(\"deduction_context\") <> ''")),
  check("p_b73b5ddd104b537d4f_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_58fe97d16cf122b549_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_13e4ebfda0bfe1f56a_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_997c051dce72546b7e_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_8bab0d646c86a634aa_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_eb949c681856bdb368_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_1cf024fd753162bd49_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_5c16e4318ed4dafb62_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_b4552374cfb641e507_fk","columns":["data_space_id","decision_id"],"target":"funding.claim_decisions","targetColumns":["data_space_id","id"]},{"name":"p_9dfb70bfbde12713c4_fk","columns":["data_space_id","movement_evidence_id"],"target":"finance.movement_evidence","targetColumns":["data_space_id","id"]},{"name":"p_a20c61c9950e2e9a8f_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_26913e75c051a5b18c_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("funding.settlement_items", settlementItems);
