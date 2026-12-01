import { uuid, text, numeric, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { fundingSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const claimItems = fundingSchema.table("claim_items", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  claimed_amount: numeric("claimed_amount", { precision: 24, scale: 6 }).notNull(),
  currency_code: text("currency_code").notNull(),
  claimed_units: numeric("claimed_units", { precision: 24, scale: 8 }),
  unit_code: text("unit_code"),
  source_item_reference: text("source_item_reference"),
  packet_version_id: uuid("packet_version_id").notNull(),
  bill_item_id: uuid("bill_item_id"),
  package_version_id: uuid("package_version_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  unit_code_version_id: uuid("unit_code_version_id"),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
}, t => [
  primaryKey({ name: "p_79c4fc066ddf83c99f_ck", columns: [t.id] }),
  uniqueIndex("p_f565e3892291228b9c_ix").on(t.public_id),
  uniqueIndex("p_c904908c3b9b036459_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_74010827ee86330a10_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_2cce7adeb6924367d3_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_1fabd2717e669fabbe_ix").on(t.record_reference_id),
  index("p_122adcb7e136356af4_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_3ba6db26d69c89e38e_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_6861b49e663ab00996_ix").on(t.data_space_id, t.packet_version_id, t.id),
  index("p_f7bb2d8149a27bb588_ix").on(t.data_space_id, t.bill_item_id, t.id).where(sql.raw("bill_item_id IS NOT NULL")),
  index("p_8d161a31580945e25f_ix").on(t.data_space_id, t.package_version_id, t.id).where(sql.raw("package_version_id IS NOT NULL")),
  index("p_70424cbba90926aba0_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_d4dd2200d2af1481fd_ck", sql.raw("reference_kind_key = 'funding.claim_items'")),
  check("p_aa9dc6dc31d72c4751_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_ecf792824ea90c2f28_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_42c887c334aa36687d_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_bf172ea7d6e9a2db44_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_9b786721b1612a5fdf_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_958d0cf2b3e053e623_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_d7b00470a2d5471385_ck", sql.raw("\"claimed_amount\" IS NULL OR \"claimed_amount\" NOT IN ('NaN'::numeric, 'Infinity'::numeric, '-Infinity'::numeric)")),
  check("p_e199d8cc6b8f4ba0d8_ck", sql.raw("\"currency_code\" IS NULL OR btrim(\"currency_code\") <> ''")),
  check("p_9d2dd6d3512e28e7fa_ck", sql.raw("\"claimed_units\" IS NULL OR \"claimed_units\" NOT IN ('NaN'::numeric, 'Infinity'::numeric, '-Infinity'::numeric)")),
  check("p_d2eb1dc6e3a2a01b8c_ck", sql.raw("\"unit_code\" IS NULL OR btrim(\"unit_code\") <> ''")),
  check("p_a5e554966df0370ae2_ck", sql.raw("\"source_item_reference\" IS NULL OR btrim(\"source_item_reference\") <> ''")),
  check("p_95da95b3a04acfa18d_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  ...foreignKeys(t, [{"name":"p_7412d30c3c06c8270b_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_7cbaa0866dbc5821a0_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_7f4603f361bcd25ac8_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_d94c9233312c7b2951_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_4e7dc0557fe36af6ba_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_b6729835af60dbcce6_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_38403f4c4e713b879d_fk","columns":["data_space_id","packet_version_id"],"target":"funding.claim_packet_versions","targetColumns":["data_space_id","id"]},{"name":"p_5ac0e1304ba1fde4c9_fk","columns":["data_space_id","bill_item_id"],"target":"finance.bill_items","targetColumns":["data_space_id","id"]},{"name":"p_3a18375197ba1a83b6_fk","columns":["data_space_id","package_version_id"],"target":"finance.package_versions","targetColumns":["data_space_id","id"]},{"name":"p_b2ed5333aa2ffb4b72_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_33b8a1d119bcd5f551_fk","columns":["unit_code_version_id","unit_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]},{"name":"p_55980f79374b841dfd_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("funding.claim_items", claimItems);
