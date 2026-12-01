import { uuid, text, numeric, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { supplySchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const purchaseRequestItems = supplySchema.table("purchase_request_items", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  requested_quantity: numeric("requested_quantity", { precision: 24, scale: 8 }),
  unit_code: text("unit_code"),
  needed_by: text("needed_by"),
  requested_description: text("requested_description").notNull(),
  request_id: uuid("request_id").notNull(),
  product_id: uuid("product_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  unit_code_version_id: uuid("unit_code_version_id"),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
}, t => [
  primaryKey({ name: "p_84c0a327eb52fac774_ck", columns: [t.id] }),
  uniqueIndex("p_e063c3ae35b8d99984_ix").on(t.public_id),
  uniqueIndex("p_a60e1cca4409733eac_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_b5b105ae1437987221_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_0f5a83d11b442ea168_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_bfca51450b48919b2a_ix").on(t.record_reference_id),
  index("p_71382f23ea922f8977_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_c9601b07cd5fd56675_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_0d2eeafdb0762f847e_ix").on(t.data_space_id, t.request_id, t.id),
  index("p_2d30aa8194d54d3d6d_ix").on(t.data_space_id, t.product_id, t.id).where(sql.raw("product_id IS NOT NULL")),
  index("p_0590da349fa377fd24_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_be66850ce713231949_ck", sql.raw("reference_kind_key = 'supply.purchase_request_items'")),
  check("p_637408712aadc68535_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_ae61f66dc80df3b6d2_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_c442c2ac9a94fe2e61_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_8ef9d8b4697cdc6155_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_f56ca7c9c37073cd16_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_6413991d735933d12f_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_24aa1c09b04331089d_ck", sql.raw("\"requested_quantity\" IS NULL OR \"requested_quantity\" NOT IN ('NaN'::numeric, 'Infinity'::numeric, '-Infinity'::numeric)")),
  check("p_c8799e8965f2f86d46_ck", sql.raw("\"unit_code\" IS NULL OR btrim(\"unit_code\") <> ''")),
  check("p_47730a282853dbabb3_ck", sql.raw("\"needed_by\" IS NULL OR btrim(\"needed_by\") <> ''")),
  check("p_25dc122b314fdc057f_ck", sql.raw("\"requested_description\" IS NULL OR btrim(\"requested_description\") <> ''")),
  check("p_158179ad309f0eee8f_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  ...foreignKeys(t, [{"name":"p_da6a3e7eeec739bebd_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_33bd11e5e6e24feb58_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_72cdb5f54a049a008d_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_cbe56f47a65da02b2d_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_4b87551d0d0c713ed1_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_35bf9b0e9aa87cd5c9_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_5cde6d8d4864076e92_fk","columns":["data_space_id","request_id"],"target":"supply.purchase_requests","targetColumns":["data_space_id","id"]},{"name":"p_cbedfde7d4c9f35eeb_fk","columns":["data_space_id","product_id"],"target":"catalogue.product_definitions","targetColumns":["data_space_id","id"]},{"name":"p_53d2c3b2a448686a99_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_2bc14c099580f8eb31_fk","columns":["unit_code_version_id","unit_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]},{"name":"p_fc5b627d951440323d_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("supply.purchase_request_items", purchaseRequestItems);
