import { uuid, text, date, numeric, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { financeSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const bankTransactions = financeSchema.table("bank_transactions", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  source_transaction_reference: text("source_transaction_reference").notNull(),
  value_on: date("value_on", { mode: "string" }),
  posted_on: date("posted_on", { mode: "string" }),
  amount: numeric("amount", { precision: 24, scale: 6 }).notNull(),
  currency_code: text("currency_code").notNull(),
  money_direction: text("money_direction").notNull(),
  source_batch_reference: text("source_batch_reference"),
  evidence_version_id: uuid("evidence_version_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  money_direction_version_id: uuid("money_direction_version_id").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_32bd88b8bbd5598d67_ck", columns: [t.id] }),
  uniqueIndex("p_73dfcf02228ded84ab_ix").on(t.public_id),
  uniqueIndex("p_287a1d0a0d27a6220a_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_d7986f38e282fab875_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_3959a31feba5e1220e_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_5d564a271ce296616b_ix").on(t.record_reference_id),
  index("p_835bc5e9b51a3e1298_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_64e75183b1de7a3f08_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_fafbdb548d6f7837e0_ix").on(t.data_space_id, t.evidence_version_id, t.id).where(sql.raw("evidence_version_id IS NOT NULL")),
  index("p_83abea0de880d627c4_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_81c227319959c1affd_ck", sql.raw("reference_kind_key = 'finance.bank_transactions'")),
  check("p_d3d9fd16aab9d40604_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_10e1f64593aa6e41d4_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_dc7df3cc38809e8b63_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_59c4c4267204dad7c4_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_2c8a3522430a982f1d_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_dfb4f6eb21abc5903a_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_c39f1f13b5b100a00e_ck", sql.raw("\"source_transaction_reference\" IS NULL OR btrim(\"source_transaction_reference\") <> ''")),
  check("p_b9fad8f90c2ff9c163_ck", sql.raw("\"value_on\" IS NULL OR isfinite(\"value_on\")")),
  check("p_44e92c6fd72110eca5_ck", sql.raw("\"posted_on\" IS NULL OR isfinite(\"posted_on\")")),
  check("p_6c73fe97048f1b1a83_ck", sql.raw("\"amount\" IS NULL OR \"amount\" NOT IN ('NaN'::numeric, 'Infinity'::numeric, '-Infinity'::numeric)")),
  check("p_5a089c89e323c82542_ck", sql.raw("\"currency_code\" IS NULL OR btrim(\"currency_code\") <> ''")),
  check("p_186e541094c915da1b_ck", sql.raw("\"money_direction\" IS NULL OR btrim(\"money_direction\") <> ''")),
  check("p_b4352a83de07c93b4c_ck", sql.raw("\"source_batch_reference\" IS NULL OR btrim(\"source_batch_reference\") <> ''")),
  check("p_56d530aa9e71606aa2_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_a16e329fa11b2e9fb2_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_73be8c94b235dd4f6d_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_11f9d876867ee11f90_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_ee337e513cfefb858e_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_4525cc99351debd859_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_cac313cf812ab9aad4_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_b7c4e77cc4cec060f9_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_587cf20f17c1a17333_fk","columns":["data_space_id","evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_17190d97de29753942_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_078e2eb3ed4c589e35_fk","columns":["money_direction_version_id","money_direction"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]},{"name":"p_aa68e380bf2af8672c_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("finance.bank_transactions", bankTransactions);
