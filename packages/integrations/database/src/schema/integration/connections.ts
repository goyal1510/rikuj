import { uuid, text, date, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { integrationSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const connections = integrationSchema.table("connections", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  connection_kind: text("connection_kind").notNull(),
  external_issuer: text("external_issuer").notNull(),
  environment_label: text("environment_label").notNull(),
  secret_reference: text("secret_reference"),
  active_from: date("active_from", { mode: "string" }),
  active_until: date("active_until", { mode: "string" }),
  party_id: uuid("party_id").notNull(),
  agreement_version_id: uuid("agreement_version_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  connection_kind_version_id: uuid("connection_kind_version_id").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_6385f54a85d2f4c10b_ck", columns: [t.id] }),
  uniqueIndex("p_b7900e307fb917fecf_ix").on(t.public_id),
  uniqueIndex("p_bc8009734782434054_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_12d49fb6891588858e_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_648d726b7a0ef0b7c8_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_ced607e07815ec7b88_ix").on(t.record_reference_id),
  index("p_2ac8928bae6f096573_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_3c004fedfa4f78338a_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_3560972059b8848554_ix").on(t.data_space_id, t.party_id, t.id),
  index("p_9b631561b4c0fcb58f_ix").on(t.data_space_id, t.agreement_version_id, t.id).where(sql.raw("agreement_version_id IS NOT NULL")),
  index("p_65580599b5eafd1394_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_e1fd260cf4d96a3d3b_ck", sql.raw("reference_kind_key = 'integration.connections'")),
  check("p_34f9472b09dd1028e9_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_100ff027b95ca14d0d_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_e013ba278b12b9c19e_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_6541b9c4ca0b506e15_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_4c4a76cdf8b002a2eb_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_f95bc1d0881b095eb8_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_8e58e925a41daee43a_ck", sql.raw("\"connection_kind\" IS NULL OR btrim(\"connection_kind\") <> ''")),
  check("p_d8baf54957c653603b_ck", sql.raw("\"external_issuer\" IS NULL OR btrim(\"external_issuer\") <> ''")),
  check("p_ca1f4d8d38caf87398_ck", sql.raw("\"environment_label\" IS NULL OR btrim(\"environment_label\") <> ''")),
  check("p_0ffaaccede324b8b72_ck", sql.raw("\"secret_reference\" IS NULL OR btrim(\"secret_reference\") <> ''")),
  check("p_9b0ca4254ea1a3d1fe_ck", sql.raw("\"active_from\" IS NULL OR isfinite(\"active_from\")")),
  check("p_e5841b01a8cebc3be4_ck", sql.raw("\"active_until\" IS NULL OR isfinite(\"active_until\")")),
  check("p_0959d98284aa5c5094_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_39d435832fc9ed8977_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  check("p_4c1fbdb15562651200_ck", sql.raw("\"active_until\" IS NULL OR \"active_from\" IS NULL OR \"active_until\" > \"active_from\"")),
  ...foreignKeys(t, [{"name":"p_f30e0cb0e199d87e89_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_0f1e4b945acb4e9ea0_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_e686c4720dce21683f_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_8f5d5f51cb7b41f5b9_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_fe4dbee43afb407efb_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_ad3be2919420418191_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_7c8537c061ef6d6fa0_fk","columns":["data_space_id","party_id"],"target":"organisation.parties","targetColumns":["data_space_id","id"]},{"name":"p_6ef48298b7d82657c8_fk","columns":["data_space_id","agreement_version_id"],"target":"commercial.partner_agreement_versions","targetColumns":["data_space_id","id"]},{"name":"p_0377d93b4ceab0265e_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_323a79b37ee3c05ac1_fk","columns":["connection_kind_version_id","connection_kind"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]},{"name":"p_8723a24d57f76cdf04_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("integration.connections", connections);
