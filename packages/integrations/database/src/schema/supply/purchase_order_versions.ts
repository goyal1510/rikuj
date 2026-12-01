import { uuid, text, timestamp, date, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { supplySchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const purchaseOrderVersions = supplySchema.table("purchase_order_versions", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  order_reference: text("order_reference").notNull(),
  issued_at: timestamp("issued_at", { withTimezone: true, precision: 6, mode: "string" }),
  expected_on: date("expected_on", { mode: "string" }),
  revision_reason: text("revision_reason"),
  currency_code: text("currency_code"),
  supplier_party_id: uuid("supplier_party_id").notNull(),
  request_id: uuid("request_id"),
  previous_version_id: uuid("previous_version_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_5349a4063b08cd1ee2_ck", columns: [t.id] }),
  uniqueIndex("p_19eebbe6ced930e9cf_ix").on(t.public_id),
  uniqueIndex("p_d3b7a1d3af74f8f4c1_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_59b6c7da9936e89427_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_6f79aa8d0b121fff67_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_749f5edeb68836a1da_ix").on(t.record_reference_id),
  index("p_9730b43a12423e2f1c_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_10737488e33e70b270_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_2b103dbefcc5bbb36e_ix").on(t.data_space_id, t.supplier_party_id, t.id),
  index("p_9d96ab7c94c1c1b9ad_ix").on(t.data_space_id, t.request_id, t.id).where(sql.raw("request_id IS NOT NULL")),
  index("p_7cd69b634cb30a86c9_ix").on(t.data_space_id, t.previous_version_id, t.id).where(sql.raw("previous_version_id IS NOT NULL")),
  index("p_e5540201de44171871_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_8ad294a566c7626ece_ck", sql.raw("reference_kind_key = 'supply.purchase_order_versions'")),
  check("p_8f15313a2a8295fa0c_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_4a58e783697be94ffd_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_4173afefe46897a56b_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_ca362a2d4485b5bb69_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_8d14342d537efde017_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_57c32e3b518cb5dc15_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_ef1bbd5c5908838daa_ck", sql.raw("\"order_reference\" IS NULL OR btrim(\"order_reference\") <> ''")),
  check("p_c1d17a911ceb9b63a9_ck", sql.raw("\"issued_at\" IS NULL OR isfinite(\"issued_at\")")),
  check("p_2986e67d519aaa0663_ck", sql.raw("\"expected_on\" IS NULL OR isfinite(\"expected_on\")")),
  check("p_c33980f7c35e9df07b_ck", sql.raw("\"revision_reason\" IS NULL OR btrim(\"revision_reason\") <> ''")),
  check("p_5237f1247ded0162c3_ck", sql.raw("\"currency_code\" IS NULL OR btrim(\"currency_code\") <> ''")),
  check("p_eddf3753033b320a73_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_e15b0fa437ae927720_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_5d77ef39b1ff5c817c_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_780f407f978f5606f0_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_f054f533434a8c00fa_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_6fe31678fe287cbdca_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_c957e76ae35f7cc1d1_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_8a5272d0cbd39c6ea2_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_978367221959cb4dbe_fk","columns":["data_space_id","supplier_party_id"],"target":"organisation.parties","targetColumns":["data_space_id","id"]},{"name":"p_be6614acac992da66f_fk","columns":["data_space_id","request_id"],"target":"supply.purchase_requests","targetColumns":["data_space_id","id"]},{"name":"p_12028cac3f2eeb1382_fk","columns":["data_space_id","previous_version_id"],"target":"supply.purchase_order_versions","targetColumns":["data_space_id","id"]},{"name":"p_6feb145bb79f074644_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_34f0cce6a056f9e75c_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("supply.purchase_order_versions", purchaseOrderVersions);
