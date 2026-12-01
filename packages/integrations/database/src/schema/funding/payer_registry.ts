import { uuid, text, date, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { fundingSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const payerRegistry = fundingSchema.table("payer_registry", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  registry_reference: text("registry_reference"),
  payer_role: text("payer_role").notNull(),
  source_network_reference: text("source_network_reference"),
  active_from: date("active_from", { mode: "string" }),
  active_until: date("active_until", { mode: "string" }),
  party_id: uuid("party_id").notNull(),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_e1e330ccf659008242_ck", columns: [t.id] }),
  uniqueIndex("p_42bfa94bb6445a16bc_ix").on(t.public_id),
  uniqueIndex("p_83a24093ecda94e05e_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_be366fda3a2654a3c2_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_39a87777c5ee777e93_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_0a1462d1df203fd450_ix").on(t.record_reference_id),
  index("p_e2a20a91073d7ae3c3_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_6aa0d0235bfe2554b6_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_71b3e5f70914579f83_ix").on(t.data_space_id, t.party_id, t.id),
  index("p_747e02484a9f798518_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_335742f37794b184e0_ck", sql.raw("reference_kind_key = 'funding.payer_registry'")),
  check("p_820ca0ba51db149cd3_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_0b6451a96f3769ee79_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_8008582040e70cf55f_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_8a866f2f03b2840b83_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_398ae8e783473d6466_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_e370bdb26230eacb43_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_fbbc9cccfe6a6d2ef7_ck", sql.raw("\"registry_reference\" IS NULL OR btrim(\"registry_reference\") <> ''")),
  check("p_72ec037fcc3a3f4234_ck", sql.raw("\"payer_role\" IS NULL OR btrim(\"payer_role\") <> ''")),
  check("p_a08d6d874235cfe08f_ck", sql.raw("\"source_network_reference\" IS NULL OR btrim(\"source_network_reference\") <> ''")),
  check("p_7347484cfa5458e9cc_ck", sql.raw("\"active_from\" IS NULL OR isfinite(\"active_from\")")),
  check("p_52212558b6af37d981_ck", sql.raw("\"active_until\" IS NULL OR isfinite(\"active_until\")")),
  check("p_cae01e13585d88e3ff_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_63763fa8a6c47f1edd_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  check("p_f5020d33883e0ace05_ck", sql.raw("\"active_until\" IS NULL OR \"active_from\" IS NULL OR \"active_until\" > \"active_from\"")),
  ...foreignKeys(t, [{"name":"p_b41c127f4a11f9eabc_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_3d98193d1d8d735065_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_1e9d228c3858cbb594_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_2b00c8392bb936269b_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_908123f3dbba6d8d30_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_bacae48ac863c7f6b9_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_bbb48b1e85d0d465b7_fk","columns":["data_space_id","party_id"],"target":"organisation.parties","targetColumns":["data_space_id","id"]},{"name":"p_d9556734deac24c2d1_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_92e48eb238e6404879_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("funding.payer_registry", payerRegistry);
