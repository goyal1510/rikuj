import { uuid, text, timestamp, numeric, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { fundingSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const fundMovements = fundingSchema.table("fund_movements", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  movement_kind: text("movement_kind").notNull(),
  occurred_at: timestamp("occurred_at", { withTimezone: true, precision: 6, mode: "string" }),
  amount: numeric("amount", { precision: 24, scale: 6 }).notNull(),
  currency_code: text("currency_code").notNull(),
  restriction_context: text("restriction_context"),
  fund_source_reference: text("fund_source_reference"),
  source_party_id: uuid("source_party_id").notNull(),
  evidence_version_id: uuid("evidence_version_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  movement_kind_version_id: uuid("movement_kind_version_id").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_a7ef25bb826821f424_ck", columns: [t.id] }),
  uniqueIndex("p_7c95656d14803fcf11_ix").on(t.public_id),
  uniqueIndex("p_3df00a0eebfe72ddb6_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_8d460607b2e2ab4363_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_137e924e841b9bf273_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_588a158f69fc1356a3_ix").on(t.record_reference_id),
  index("p_7b0764edd592c74099_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_c58420b41a596859ed_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_839978734edd24adee_ix").on(t.data_space_id, t.source_party_id, t.id),
  index("p_890fe1ec0a4a9be507_ix").on(t.data_space_id, t.evidence_version_id, t.id).where(sql.raw("evidence_version_id IS NOT NULL")),
  index("p_251d02d67e3224ec0a_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_12ca35504e9005cd5c_ck", sql.raw("reference_kind_key = 'funding.fund_movements'")),
  check("p_21d205f07ae52dad28_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_bbb85251436a1cb71f_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_8002f688bd96617dfc_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_d9ee299a73e29c45d2_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_37e79fe5a4376ac83e_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_dac607ef83e175b0e8_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_0de15035241a16bc88_ck", sql.raw("\"movement_kind\" IS NULL OR btrim(\"movement_kind\") <> ''")),
  check("p_a4fff62a911a2385fe_ck", sql.raw("\"occurred_at\" IS NULL OR isfinite(\"occurred_at\")")),
  check("p_68b8533f5cba390a92_ck", sql.raw("\"amount\" IS NULL OR \"amount\" NOT IN ('NaN'::numeric, 'Infinity'::numeric, '-Infinity'::numeric)")),
  check("p_6617213e396dc6b93a_ck", sql.raw("\"currency_code\" IS NULL OR btrim(\"currency_code\") <> ''")),
  check("p_d39ff8002fedf5ff27_ck", sql.raw("\"restriction_context\" IS NULL OR btrim(\"restriction_context\") <> ''")),
  check("p_bcafc5d48e7587c768_ck", sql.raw("\"fund_source_reference\" IS NULL OR btrim(\"fund_source_reference\") <> ''")),
  check("p_d8d942d32b3c1eee6b_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_1d0555aec39f1cec47_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_e3c509a6fc5102ee6f_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_3d066e992244584765_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_33b825014ed7d17e4c_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_28e069ad7a720d4257_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_c0fb24e19f0edb8773_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_092987a6e020b369d4_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_80b639bf2059a0556a_fk","columns":["data_space_id","source_party_id"],"target":"organisation.parties","targetColumns":["data_space_id","id"]},{"name":"p_becf40b804689a1017_fk","columns":["data_space_id","evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_b2a020dc08235b12f6_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_c4d3ecd0f242181c44_fk","columns":["movement_kind_version_id","movement_kind"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]},{"name":"p_b16e0accd44db03923_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("funding.fund_movements", fundMovements);
