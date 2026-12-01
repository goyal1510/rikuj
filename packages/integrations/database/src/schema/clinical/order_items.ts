import { uuid, text, numeric, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { clinicalSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const orderItems = clinicalSchema.table("order_items", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  requested_item_text: text("requested_item_text").notNull(),
  requested_quantity: numeric("requested_quantity", { precision: 24, scale: 8 }),
  quantity_unit: text("quantity_unit"),
  intended_receiver_context: text("intended_receiver_context"),
  item_instruction: text("item_instruction"),
  order_version_id: uuid("order_version_id").notNull(),
  plan_item_version_id: uuid("plan_item_version_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
}, t => [
  primaryKey({ name: "p_efa82ae67d3dfd0a87_ck", columns: [t.id] }),
  uniqueIndex("p_68a3c3c2c6b61af5b3_ix").on(t.public_id),
  uniqueIndex("p_47dd0cd057ef1a78c3_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_26bef85f00936c7b22_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_e7081b397f014d3be8_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_c3c72a60d2565fb964_ix").on(t.record_reference_id),
  index("p_728ebda76f11bb73f7_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_7546bf60499198347c_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_26d3f0d46723da18a8_ix").on(t.data_space_id, t.order_version_id, t.id),
  index("p_c30924256dbdc31448_ix").on(t.data_space_id, t.plan_item_version_id, t.id).where(sql.raw("plan_item_version_id IS NOT NULL")),
  index("p_53046e12a77909915d_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_71696a175a93c438aa_ck", sql.raw("reference_kind_key = 'clinical.order_items'")),
  check("p_bc1b676afb5938f03c_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_3a7a0005b422f8ab9e_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_643773b56f9cf418d5_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_f1e7f303256be61fdc_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_869f9266573bec6fb6_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_61d8b548860acf1f49_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_fc663864ef294b29ef_ck", sql.raw("\"requested_item_text\" IS NULL OR btrim(\"requested_item_text\") <> ''")),
  check("p_58dd18652c7d68cbf8_ck", sql.raw("\"requested_quantity\" IS NULL OR \"requested_quantity\" NOT IN ('NaN'::numeric, 'Infinity'::numeric, '-Infinity'::numeric)")),
  check("p_5ebd7e7fc924bd960a_ck", sql.raw("\"quantity_unit\" IS NULL OR btrim(\"quantity_unit\") <> ''")),
  check("p_41a1e3cfaf9ab70ec2_ck", sql.raw("\"intended_receiver_context\" IS NULL OR btrim(\"intended_receiver_context\") <> ''")),
  check("p_94e953c7821242c03f_ck", sql.raw("\"item_instruction\" IS NULL OR btrim(\"item_instruction\") <> ''")),
  check("p_420f717272f678feb3_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  ...foreignKeys(t, [{"name":"p_709e0e984ade2d8d2e_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_18e9c6c864bd960c0d_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_6058072bd83993648e_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_f87ba7fb76b1e9868a_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_546bbff826312874e8_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_b0c9df3859f7195894_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_bf7bf8d7ab05c4472f_fk","columns":["data_space_id","order_version_id"],"target":"clinical.order_versions","targetColumns":["data_space_id","id"]},{"name":"p_4ec2c6ff5a37bd43b9_fk","columns":["data_space_id","plan_item_version_id"],"target":"clinical.plan_item_versions","targetColumns":["data_space_id","id"]},{"name":"p_ca6c9d99d505233cc6_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_d0d813632ab5c3f999_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("clinical.order_items", orderItems);
