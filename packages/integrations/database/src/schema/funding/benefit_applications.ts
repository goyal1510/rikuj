import { uuid, text, timestamp, numeric, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { fundingSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const benefitApplications = fundingSchema.table("benefit_applications", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  applied_at: timestamp("applied_at", { withTimezone: true, precision: 6, mode: "string" }),
  amount: numeric("amount", { precision: 24, scale: 6 }).notNull(),
  currency_code: text("currency_code").notNull(),
  application_basis: text("application_basis").notNull(),
  assistance_decision_id: uuid("assistance_decision_id"),
  credit_authority_id: uuid("credit_authority_id"),
  responsibility_id: uuid("responsibility_id").notNull(),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_e8a4ecf235e8d92c8a_ck", columns: [t.id] }),
  uniqueIndex("p_c4611ebae37af967d6_ix").on(t.public_id),
  uniqueIndex("p_b026928cc5c9221684_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_a9ad7ad9c55f4e011d_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_94ed64ebdea0d74f95_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_9a69bc02e76fcdb0e9_ix").on(t.record_reference_id),
  index("p_46fa22ffe2292a216c_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_5330d0ea26283b0d31_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_66ac0c09cd510d0fce_ix").on(t.data_space_id, t.assistance_decision_id, t.id).where(sql.raw("assistance_decision_id IS NOT NULL")),
  index("p_9081f0142eb67564b8_ix").on(t.data_space_id, t.credit_authority_id, t.id).where(sql.raw("credit_authority_id IS NOT NULL")),
  index("p_9e242b7bb05d70db34_ix").on(t.data_space_id, t.responsibility_id, t.id),
  index("p_ef6d72885c43711562_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_37cad91faf564ebcbf_ck", sql.raw("reference_kind_key = 'funding.benefit_applications'")),
  check("p_62a0fdd2b3edba20ef_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_725f725e35639ffb5f_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_7ec7b286bee8703c38_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_6e6fb6578f42cad0a8_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_f4836b1716ca1a680e_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_3f46c3160c36456abd_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_e01b837939d3fcd3d9_ck", sql.raw("\"applied_at\" IS NULL OR isfinite(\"applied_at\")")),
  check("p_c225d612abfa7d39b9_ck", sql.raw("\"amount\" IS NULL OR \"amount\" NOT IN ('NaN'::numeric, 'Infinity'::numeric, '-Infinity'::numeric)")),
  check("p_960966280d75757538_ck", sql.raw("\"currency_code\" IS NULL OR btrim(\"currency_code\") <> ''")),
  check("p_65a2144389736d25ff_ck", sql.raw("\"application_basis\" IS NULL OR btrim(\"application_basis\") <> ''")),
  check("p_1b48e08c50a1bb8d80_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_5c366f86a91e37d01c_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_fdbd144010f8f4a331_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_82b44f4f8a0462eb51_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_dad0ad0597a9993a97_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_d3c1ce6d0fb3c6c35b_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_7bc9e3ef7ca41c4951_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_815e058d7502dc2616_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_2334b0276ac13eb1bd_fk","columns":["data_space_id","assistance_decision_id"],"target":"funding.assistance_decisions","targetColumns":["data_space_id","id"]},{"name":"p_2d6f22b0568bdbcfd2_fk","columns":["data_space_id","credit_authority_id"],"target":"funding.credit_authorities","targetColumns":["data_space_id","id"]},{"name":"p_6ededcff94c4df61c4_fk","columns":["data_space_id","responsibility_id"],"target":"finance.responsibility_portions","targetColumns":["data_space_id","id"]},{"name":"p_825474be5f7be7adf3_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_964013bb60f8f79a97_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("funding.benefit_applications", benefitApplications);
