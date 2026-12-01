import { uuid, text, date, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { supplySchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const stockLots = supplySchema.table("stock_lots", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  batch_reference: text("batch_reference"),
  manufacture_on: date("manufacture_on", { mode: "string" }),
  expiry_on: date("expiry_on", { mode: "string" }),
  source_lot_context: text("source_lot_context"),
  product_id: uuid("product_id").notNull(),
  receipt_item_id: uuid("receipt_item_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_c5e8b826e4fd4d6e89_ck", columns: [t.id] }),
  uniqueIndex("p_af222c45e21eeb48e0_ix").on(t.public_id),
  uniqueIndex("p_91f1d31ea2488b7502_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_163ac76b0392819376_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_4042d98045c696ed7c_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_9b962ee12b10fd269e_ix").on(t.record_reference_id),
  index("p_a22bf047c4e5092224_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_24e809abd59566ff8f_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_664585ad5fc634e520_ix").on(t.data_space_id, t.product_id, t.id),
  index("p_d8c282aa820fdc0b10_ix").on(t.data_space_id, t.receipt_item_id, t.id).where(sql.raw("receipt_item_id IS NOT NULL")),
  index("p_f0b963b223386cbf5b_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_11c1c607d3f1c7fd8c_ck", sql.raw("reference_kind_key = 'supply.stock_lots'")),
  check("p_31ff05ab1269d83b61_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_50cd186e37e9e218cc_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_5a464d60907e8d6a3a_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_5d11db9331e5e5c3d2_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_6274a82784db4c0cbe_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_32d83426a24de8d5a0_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_5370ed0a83fa5cb8ec_ck", sql.raw("\"batch_reference\" IS NULL OR btrim(\"batch_reference\") <> ''")),
  check("p_737c1d683f18c17203_ck", sql.raw("\"manufacture_on\" IS NULL OR isfinite(\"manufacture_on\")")),
  check("p_658127570a97be31ca_ck", sql.raw("\"expiry_on\" IS NULL OR isfinite(\"expiry_on\")")),
  check("p_1b2d19d988d0ff1bee_ck", sql.raw("\"source_lot_context\" IS NULL OR btrim(\"source_lot_context\") <> ''")),
  check("p_3dfa43784d34401e8d_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_b93d69f17fe5a60173_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_12bd8d7adc1a3f0a96_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_f83c9a075709494820_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_9b24b14874bff73796_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_24fa857373a2b9357a_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_1041661caae69d1ee5_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_c25e6ddb12dd09d4c6_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_837bf7fc3cfbb441eb_fk","columns":["data_space_id","product_id"],"target":"catalogue.product_definitions","targetColumns":["data_space_id","id"]},{"name":"p_adfb5e48b6697da6cf_fk","columns":["data_space_id","receipt_item_id"],"target":"supply.goods_receipt_items","targetColumns":["data_space_id","id"]},{"name":"p_ea6b8a14bc097aa773_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_ee59c63a1832680059_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("supply.stock_lots", stockLots);
