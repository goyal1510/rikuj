import { uuid, text, numeric, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { commercialSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const companyInvoiceItems = commercialSchema.table("company_invoice_items", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  service_description: text("service_description").notNull(),
  quantity: numeric("quantity", { precision: 24, scale: 8 }),
  quantity_unit: text("quantity_unit"),
  unit_price: numeric("unit_price", { precision: 24, scale: 6 }),
  currency_code: text("currency_code"),
  line_amount: numeric("line_amount", { precision: 24, scale: 6 }),
  invoice_id: uuid("invoice_id").notNull(),
  agreement_service_id: uuid("agreement_service_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
}, t => [
  primaryKey({ name: "p_ba08d9aabb96d25a86_ck", columns: [t.id] }),
  uniqueIndex("p_2ddd64e64b3091aa02_ix").on(t.public_id),
  uniqueIndex("p_abff67ffdef580289c_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_c42e6ae45b80f32173_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_bcf35dd13648677aa9_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_4d3c7f85105a4c4836_ix").on(t.record_reference_id),
  index("p_8f9607177e88ceb209_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_bbca23a5876a4dd277_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_858768bb9e45e2e04d_ix").on(t.data_space_id, t.invoice_id, t.id),
  index("p_3db681c58ed36c7718_ix").on(t.data_space_id, t.agreement_service_id, t.id).where(sql.raw("agreement_service_id IS NOT NULL")),
  index("p_37e58cb8d567ae99a0_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_480eaa79e6b97e49c3_ck", sql.raw("reference_kind_key = 'commercial.company_invoice_items'")),
  check("p_e83b805723c7fb2702_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_6761b2449e5e39122a_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_c194bf3d182e4e84e2_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_6d6a552514d9a08e00_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_278b78431e4fca5d96_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_45d071565b216b7a98_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_ce9b9d8e8b59259a4e_ck", sql.raw("\"service_description\" IS NULL OR btrim(\"service_description\") <> ''")),
  check("p_8a7769789713c56ee7_ck", sql.raw("\"quantity\" IS NULL OR \"quantity\" NOT IN ('NaN'::numeric, 'Infinity'::numeric, '-Infinity'::numeric)")),
  check("p_05ebddd39237e2765c_ck", sql.raw("\"quantity_unit\" IS NULL OR btrim(\"quantity_unit\") <> ''")),
  check("p_cfaba464092ef71944_ck", sql.raw("\"unit_price\" IS NULL OR \"unit_price\" NOT IN ('NaN'::numeric, 'Infinity'::numeric, '-Infinity'::numeric)")),
  check("p_01f6b13fe38bd99704_ck", sql.raw("\"currency_code\" IS NULL OR btrim(\"currency_code\") <> ''")),
  check("p_da09e35c18274f6e71_ck", sql.raw("\"line_amount\" IS NULL OR \"line_amount\" NOT IN ('NaN'::numeric, 'Infinity'::numeric, '-Infinity'::numeric)")),
  check("p_0375723588a153c3e3_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  ...foreignKeys(t, [{"name":"p_e93c6cc9967d26faaf_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_38726758dc8dae0bf7_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_3142e0be4d1795b6f8_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_a0f7688e90177d464c_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_37452091a069c2d373_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_e535ecd242ff18aa6b_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_a0846d22d20feca05f_fk","columns":["data_space_id","invoice_id"],"target":"commercial.company_invoice_versions","targetColumns":["data_space_id","id"]},{"name":"p_be51e233d8a8733a12_fk","columns":["data_space_id","agreement_service_id"],"target":"commercial.agreement_services","targetColumns":["data_space_id","id"]},{"name":"p_fa7e53a23aa85b451f_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_955643009f6110d014_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("commercial.company_invoice_items", companyInvoiceItems);
