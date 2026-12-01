import { uuid, text, numeric, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { financeSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const estimatePlanItemLinks = financeSchema.table("estimate_plan_item_links", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  source_issuer_party_id: uuid("source_issuer_party_id"),
  source_author_label: text("source_author_label"),
  estimate_version_id: uuid("estimate_version_id").notNull(),
  plan_item_version_id: uuid("plan_item_version_id").notNull(),
  association_basis: text("association_basis").notNull(),
  pricing_scope_code: text("pricing_scope_code").notNull(),
  quoted_amount: numeric("quoted_amount", { precision: 24, scale: 6 }),
  currency_code: text("currency_code"),
  priced_scope_note: text("priced_scope_note").notNull(),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  pricing_scope_code_version_id: uuid("pricing_scope_code_version_id").notNull(),
}, t => [
  primaryKey({ name: "p_cb33508818d624b50b_ck", columns: [t.id] }),
  uniqueIndex("p_8ddc963f268b5012cd_ix").on(t.public_id),
  uniqueIndex("p_16d14ad2acbf1abf6f_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_eabd9084bb5dfacf23_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_6e90de9801a2cb91d2_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_b7b598922a1f5f9c06_ix").on(t.record_reference_id),
  index("p_02fbbb01676b4eb98f_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_3ee9871f1e85ebb0b3_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_83e946eeb858005d84_ix").on(t.data_space_id, t.source_issuer_party_id, t.id).where(sql.raw("source_issuer_party_id IS NOT NULL")),
  index("p_a150a04cf58dfbec01_ix").on(t.data_space_id, t.estimate_version_id, t.id),
  index("p_075577dabfc7b7c306_ix").on(t.data_space_id, t.plan_item_version_id, t.id),
  index("p_17bfb08b300dc7bb1b_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_368c4bcdbf2563606a_ck", sql.raw("reference_kind_key = 'finance.estimate_plan_item_links'")),
  check("p_6d08e593146767820f_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_ea124f6a6b4adaca39_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_be5783c5df706571b0_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_c60c8703e9445f14a2_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_6a6a7ca8242600a165_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_259b304ead33d1acbe_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_8ec00b0e2a614d29f5_ck", sql.raw("\"source_author_label\" IS NULL OR btrim(\"source_author_label\") <> ''")),
  check("p_522adb679523ab61de_ck", sql.raw("\"association_basis\" IS NULL OR btrim(\"association_basis\") <> ''")),
  check("p_760f4b268890145425_ck", sql.raw("\"pricing_scope_code\" IS NULL OR btrim(\"pricing_scope_code\") <> ''")),
  check("p_b518f31a236c20972a_ck", sql.raw("\"quoted_amount\" IS NULL OR \"quoted_amount\" NOT IN ('NaN'::numeric, 'Infinity'::numeric, '-Infinity'::numeric)")),
  check("p_c10bf44deabc053390_ck", sql.raw("\"currency_code\" IS NULL OR btrim(\"currency_code\") <> ''")),
  check("p_0866eca4a1d3c18a6e_ck", sql.raw("\"priced_scope_note\" IS NULL OR btrim(\"priced_scope_note\") <> ''")),
  check("p_99924ed0e64f50cf82_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  ...foreignKeys(t, [{"name":"p_2071d6befaa984a8b1_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_231532a81891cc9852_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_27bd1860dc2727a72e_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_a945834d0100b7d5ad_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_ac34ef52fee8ae6c73_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_1271f96abcecdd4c25_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_4225df4755a154edf9_fk","columns":["data_space_id","source_issuer_party_id"],"target":"organisation.parties","targetColumns":["data_space_id","id"]},{"name":"p_56e9964d8037910ad8_fk","columns":["data_space_id","estimate_version_id"],"target":"finance.estimate_versions","targetColumns":["data_space_id","id"]},{"name":"p_7efa53f387bf72f984_fk","columns":["data_space_id","plan_item_version_id"],"target":"clinical.plan_item_versions","targetColumns":["data_space_id","id"]},{"name":"p_56f02361668f20eb64_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_7346a6ba4a01c6a555_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]},{"name":"p_ca4ee1fe4c85718304_fk","columns":["pricing_scope_code_version_id","pricing_scope_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("finance.estimate_plan_item_links", estimatePlanItemLinks);
