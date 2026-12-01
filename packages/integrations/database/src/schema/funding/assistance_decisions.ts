import { uuid, text, timestamp, numeric, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { fundingSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const assistanceDecisions = fundingSchema.table("assistance_decisions", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  decided_at: timestamp("decided_at", { withTimezone: true, precision: 6, mode: "string" }),
  decision_kind: text("decision_kind").notNull(),
  approved_amount: numeric("approved_amount", { precision: 24, scale: 6 }),
  currency_code: text("currency_code"),
  conditions_context: text("conditions_context"),
  request_id: uuid("request_id").notNull(),
  evidence_version_id: uuid("evidence_version_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  decision_kind_version_id: uuid("decision_kind_version_id").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_b451b38efcd864fc8d_ck", columns: [t.id] }),
  uniqueIndex("p_0e0416128949b59a65_ix").on(t.public_id),
  uniqueIndex("p_344d6228b6b5c71332_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_e60808e972594398a7_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_8979ffd62fad6e71f8_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_ed622361018d56451c_ix").on(t.record_reference_id),
  index("p_69f4a1ec842fd671e4_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_ba3ebc95b2079bc723_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_5b437dba2c9f985e0c_ix").on(t.data_space_id, t.request_id, t.id),
  index("p_17ae75303d90daf25c_ix").on(t.data_space_id, t.evidence_version_id, t.id).where(sql.raw("evidence_version_id IS NOT NULL")),
  index("p_19d087c80811c9c268_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_928f1ddd9d49a812fa_ck", sql.raw("reference_kind_key = 'funding.assistance_decisions'")),
  check("p_9b0834c234318b7f28_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_64d682113f131d5652_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_4300622e644a5a76f6_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_f2dec4616506f38850_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_00ab6ac69c48efc50e_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_58bfb2b5f9c5af4a80_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_e2f0de27afade835f2_ck", sql.raw("\"decided_at\" IS NULL OR isfinite(\"decided_at\")")),
  check("p_7a53a105b6ac76d6d1_ck", sql.raw("\"decision_kind\" IS NULL OR btrim(\"decision_kind\") <> ''")),
  check("p_95b287e2f30e9d954b_ck", sql.raw("\"approved_amount\" IS NULL OR \"approved_amount\" NOT IN ('NaN'::numeric, 'Infinity'::numeric, '-Infinity'::numeric)")),
  check("p_f926b1d6d19a17814b_ck", sql.raw("\"currency_code\" IS NULL OR btrim(\"currency_code\") <> ''")),
  check("p_628ed877a833c11059_ck", sql.raw("\"conditions_context\" IS NULL OR btrim(\"conditions_context\") <> ''")),
  check("p_d7a62ecd1bbed0fbf9_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_f410c55e398fb0e27f_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_3664c00586df286715_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_d4598cce24a7f45b20_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_099d6d150e0263c6b7_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_624c77e3c31f9f9530_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_45ef90a8dcb73ad6fe_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_4eee59f5fb8bf2bfa0_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_445e9968576dc8025d_fk","columns":["data_space_id","request_id"],"target":"funding.assistance_requests","targetColumns":["data_space_id","id"]},{"name":"p_7dbb600936c120c994_fk","columns":["data_space_id","evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_86f4f09d15e0177f3b_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_db4f07db516c812ab2_fk","columns":["decision_kind_version_id","decision_kind"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]},{"name":"p_c350f8d0c205210cb9_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("funding.assistance_decisions", assistanceDecisions);
