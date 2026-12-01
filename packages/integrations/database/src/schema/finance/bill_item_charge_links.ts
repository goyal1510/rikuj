import { uuid, text, numeric, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { financeSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const billItemChargeLinks = financeSchema.table("bill_item_charge_links", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  source_issuer_party_id: uuid("source_issuer_party_id"),
  source_author_label: text("source_author_label"),
  bill_item_id: uuid("bill_item_id").notNull(),
  charge_item_id: uuid("charge_item_id").notNull(),
  association_basis: text("association_basis").notNull(),
  association_kind_code: text("association_kind_code").notNull(),
  attributed_amount: numeric("attributed_amount", { precision: 24, scale: 6 }),
  currency_code: text("currency_code"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  association_kind_code_version_id: uuid("association_kind_code_version_id").notNull(),
}, t => [
  primaryKey({ name: "p_d032d537840870289f_ck", columns: [t.id] }),
  uniqueIndex("p_3193c0fe6233cdda57_ix").on(t.public_id),
  uniqueIndex("p_df80112ad34c7fca20_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_229d96d593e7fc03a8_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_9f66c7d3264bb2fc1e_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_92a963d22e4a2d9f48_ix").on(t.record_reference_id),
  index("p_2c944c3828395907ff_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_b286a95539f271c344_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_87cd3262bb598dc2a1_ix").on(t.data_space_id, t.source_issuer_party_id, t.id).where(sql.raw("source_issuer_party_id IS NOT NULL")),
  index("p_1ff635ebb9aff5e576_ix").on(t.data_space_id, t.bill_item_id, t.id),
  index("p_85c56fab5eef2962a0_ix").on(t.data_space_id, t.charge_item_id, t.id),
  index("p_91bb0d2476cc7fced4_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_8c3e40966bacc0e6bb_ck", sql.raw("reference_kind_key = 'finance.bill_item_charge_links'")),
  check("p_f7cfc498beb4c3644b_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_277131f73e58a7d782_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_05dc6ab86dbf7089b9_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_3b17a5b61dbb74be50_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_8ed952e88d66b669b6_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_5013f817ea16ca8e12_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_af4621aae7bd904319_ck", sql.raw("\"source_author_label\" IS NULL OR btrim(\"source_author_label\") <> ''")),
  check("p_313c7d498abd950ffe_ck", sql.raw("\"association_basis\" IS NULL OR btrim(\"association_basis\") <> ''")),
  check("p_b66258a5cfa34f906c_ck", sql.raw("\"association_kind_code\" IS NULL OR btrim(\"association_kind_code\") <> ''")),
  check("p_6aa636ce1b27d001ac_ck", sql.raw("\"attributed_amount\" IS NULL OR \"attributed_amount\" NOT IN ('NaN'::numeric, 'Infinity'::numeric, '-Infinity'::numeric)")),
  check("p_54e52a8a1df6ca22f5_ck", sql.raw("\"currency_code\" IS NULL OR btrim(\"currency_code\") <> ''")),
  check("p_b174a7667412e36c6d_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  ...foreignKeys(t, [{"name":"p_2a98e40edcb793b4bc_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_efb76a4600e744ee59_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_70b12765b8770365a9_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_2280bab4e416dc6a18_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_9efc7c6b2e16ff82ae_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_d43062939d8a6dbcca_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_6659bfaabc0706a222_fk","columns":["data_space_id","source_issuer_party_id"],"target":"organisation.parties","targetColumns":["data_space_id","id"]},{"name":"p_a9ad3b2a9a30c10818_fk","columns":["data_space_id","bill_item_id"],"target":"finance.bill_items","targetColumns":["data_space_id","id"]},{"name":"p_4cc7d9bcf375b362ff_fk","columns":["data_space_id","charge_item_id"],"target":"finance.charge_items","targetColumns":["data_space_id","id"]},{"name":"p_541373c2ba8a076d67_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_541fe63d4f5c756bb2_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]},{"name":"p_98345206f9787a072f_fk","columns":["association_kind_code_version_id","association_kind_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("finance.bill_item_charge_links", billItemChargeLinks);
