import { uuid, text, timestamp, numeric, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { workforceSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const paySettlements = workforceSchema.table("pay_settlements", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  instructed_at: timestamp("instructed_at", { withTimezone: true, precision: 6, mode: "string" }),
  amount: numeric("amount", { precision: 24, scale: 6 }).notNull(),
  currency_code: text("currency_code").notNull(),
  confirmed_at: timestamp("confirmed_at", { withTimezone: true, precision: 6, mode: "string" }),
  payment_reference: text("payment_reference"),
  pay_input_id: uuid("pay_input_id").notNull(),
  movement_id: uuid("movement_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_c5ff20903049eee8c6_ck", columns: [t.id] }),
  uniqueIndex("p_0490f9951d8331682a_ix").on(t.public_id),
  uniqueIndex("p_0ef7223a55ed727efe_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_400335ae0f4fdff200_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_05f90560b806054936_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_6f0442dad4e45f4b49_ix").on(t.record_reference_id),
  index("p_60c350c77de25b1ab0_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_176839205fc8fcb857_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_6a89c2b54642abdf76_ix").on(t.data_space_id, t.pay_input_id, t.id),
  index("p_2c0e98eda128e119f3_ix").on(t.data_space_id, t.movement_id, t.id).where(sql.raw("movement_id IS NOT NULL")),
  index("p_676b36fd0ee7a068f6_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_b9e8040329e0dbb3a2_ck", sql.raw("reference_kind_key = 'workforce.pay_settlements'")),
  check("p_e3e9d7b0f97d35dfdf_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_ef578c6d1f9a248b52_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_b0cfb8bf6be7f8a790_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_ebb506789cc62b9b60_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_22b6de28d14ad752b0_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_7fec82d8738151e7c7_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_0481e8b6b5e864e332_ck", sql.raw("\"instructed_at\" IS NULL OR isfinite(\"instructed_at\")")),
  check("p_d0fff0906690553dd9_ck", sql.raw("\"amount\" IS NULL OR \"amount\" NOT IN ('NaN'::numeric, 'Infinity'::numeric, '-Infinity'::numeric)")),
  check("p_76e41c0a5f43eea7f9_ck", sql.raw("\"currency_code\" IS NULL OR btrim(\"currency_code\") <> ''")),
  check("p_ddd85b42a907dc4e70_ck", sql.raw("\"confirmed_at\" IS NULL OR isfinite(\"confirmed_at\")")),
  check("p_8d14d5e9043f27541d_ck", sql.raw("\"payment_reference\" IS NULL OR btrim(\"payment_reference\") <> ''")),
  check("p_57b71e1a25a45656a6_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_63b81d357c101a12ce_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_0a5ba7f513cf73e670_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_36f6309a7f539320a4_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_e92b8de3b80c6193fe_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_34dec6ffd0403c4532_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_75cdc2e9da596dc5ff_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_a72d92538551b30ac6_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_69e7ac3df5696f6700_fk","columns":["data_space_id","pay_input_id"],"target":"workforce.pay_input_versions","targetColumns":["data_space_id","id"]},{"name":"p_62b82e9681b79963cc_fk","columns":["data_space_id","movement_id"],"target":"finance.movement_evidence","targetColumns":["data_space_id","id"]},{"name":"p_78e2cafe17e1fce8aa_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_e5d4077854c92384fe_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("workforce.pay_settlements", paySettlements);
