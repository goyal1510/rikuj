import { uuid, text, timestamp, date, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { communitySchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const rentalPeriods = communitySchema.table("rental_periods", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  delivered_at: timestamp("delivered_at", { withTimezone: true, precision: 6, mode: "string" }),
  rental_from: date("rental_from", { mode: "string" }),
  rental_until: date("rental_until", { mode: "string" }),
  returned_at: timestamp("returned_at", { withTimezone: true, precision: 6, mode: "string" }),
  condition_context: text("condition_context"),
  price_basis: text("price_basis").notNull(),
  request_id: uuid("request_id").notNull(),
  device_unit_id: uuid("device_unit_id").notNull(),
  agreement_version_id: uuid("agreement_version_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_b1a99300244a5fb274_ck", columns: [t.id] }),
  uniqueIndex("p_518901f6eda21cba0c_ix").on(t.public_id),
  uniqueIndex("p_b4bf59579c504f035f_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_1d7ea84bdafc28d15e_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_c9bd2c9fa7532b0be5_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_56d3461339b4d41aad_ix").on(t.record_reference_id),
  index("p_5cc9f2e6cf564b8e61_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_e3b532b9e32ca7effe_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_53c6c88b108549b503_ix").on(t.data_space_id, t.request_id, t.id),
  index("p_0a27549cf56e6c7cf8_ix").on(t.data_space_id, t.device_unit_id, t.id),
  index("p_d3d93257e3a06547bc_ix").on(t.data_space_id, t.agreement_version_id, t.id).where(sql.raw("agreement_version_id IS NOT NULL")),
  index("p_142af326db8ba53970_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_108a1d437333e24b9b_ck", sql.raw("reference_kind_key = 'community.rental_periods'")),
  check("p_c6639f046d193f032d_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_201cbc1e3edcace6b1_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_dff4fd6e6f88f00524_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_da6a74fe061478af14_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_ece63ff76b20c6d712_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_a373f97f50dcc0a160_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_de903964353a63311c_ck", sql.raw("\"delivered_at\" IS NULL OR isfinite(\"delivered_at\")")),
  check("p_cf8794060f19c6e382_ck", sql.raw("\"rental_from\" IS NULL OR isfinite(\"rental_from\")")),
  check("p_d6e7657ab98278747f_ck", sql.raw("\"rental_until\" IS NULL OR isfinite(\"rental_until\")")),
  check("p_888dd2ddfbf7e936c3_ck", sql.raw("\"returned_at\" IS NULL OR isfinite(\"returned_at\")")),
  check("p_33c4f870f89f4ee084_ck", sql.raw("\"condition_context\" IS NULL OR btrim(\"condition_context\") <> ''")),
  check("p_a24d0f29d6554f54c2_ck", sql.raw("\"price_basis\" IS NULL OR btrim(\"price_basis\") <> ''")),
  check("p_cd8516f451cda117a8_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_cee55a34ec22346fbe_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_2fe102a99b46988ab3_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_c19f50d4a58ec80a7b_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_2bd0fab0b6c61acb52_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_4b048c363f8c546440_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_c5dbed7158e7fb3330_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_1626cc7868166b0e7d_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_14d62d5ac97b3b37a6_fk","columns":["data_space_id","request_id"],"target":"community.service_requests","targetColumns":["data_space_id","id"]},{"name":"p_f71fb076745e4d1273_fk","columns":["data_space_id","device_unit_id"],"target":"supply.device_units","targetColumns":["data_space_id","id"]},{"name":"p_9e711e4dbc4ded7c69_fk","columns":["data_space_id","agreement_version_id"],"target":"commercial.partner_agreement_versions","targetColumns":["data_space_id","id"]},{"name":"p_00d864dc06c3d00d17_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_1e8e9ebda96fe95a9e_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("community.rental_periods", rentalPeriods);
