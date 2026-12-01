import { uuid, text, date, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { fundingSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const payerAliases = fundingSchema.table("payer_aliases", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  source_system: text("source_system").notNull(),
  source_name: text("source_name").notNull(),
  source_code: text("source_code"),
  effective_from: date("effective_from", { mode: "string" }),
  effective_until: date("effective_until", { mode: "string" }),
  mapping_basis: text("mapping_basis").notNull(),
  payer_id: uuid("payer_id").notNull(),
  account_id: uuid("account_id").notNull(),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_c594da01733357e7dc_ck", columns: [t.id] }),
  uniqueIndex("p_0025c75f46f6a239b2_ix").on(t.public_id),
  uniqueIndex("p_54374298fbb4710fbd_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_78ebded05b27d4a841_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_6f8639aa0102c74948_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_939dd082574b55edc9_ix").on(t.record_reference_id),
  index("p_f05313c579f1c0c531_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_10dd4f60002879377b_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_00f44f23bd4e256e8b_ix").on(t.data_space_id, t.payer_id, t.id),
  index("p_8cb66b65967877bf91_ix").on(t.data_space_id, t.account_id, t.id),
  index("p_bd5f2d6ed38a5dfd2e_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_2edd58222387ccd677_ck", sql.raw("reference_kind_key = 'funding.payer_aliases'")),
  check("p_4ef99541ef44df1e3e_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_aad73504d814f7fc1b_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_bc88e5050a41d5f877_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_05f9d05cfc8d7f7d78_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_eab3f66506bbc6d867_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_ae962a1659b64af489_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_d0d2dca704906eeaf2_ck", sql.raw("\"source_system\" IS NULL OR btrim(\"source_system\") <> ''")),
  check("p_1d72fba4b9352273d5_ck", sql.raw("\"source_name\" IS NULL OR btrim(\"source_name\") <> ''")),
  check("p_08349cbda3faf72126_ck", sql.raw("\"source_code\" IS NULL OR btrim(\"source_code\") <> ''")),
  check("p_396701d4174cdfb2cd_ck", sql.raw("\"effective_from\" IS NULL OR isfinite(\"effective_from\")")),
  check("p_c011b23bbb13d7be45_ck", sql.raw("\"effective_until\" IS NULL OR isfinite(\"effective_until\")")),
  check("p_ae3bf9358fcb47ca21_ck", sql.raw("\"mapping_basis\" IS NULL OR btrim(\"mapping_basis\") <> ''")),
  check("p_84171ed9a99868a7d4_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_965fa5eb426653bf26_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  check("p_b9119026d95d35e2e8_ck", sql.raw("\"effective_until\" IS NULL OR \"effective_from\" IS NULL OR \"effective_until\" > \"effective_from\"")),
  ...foreignKeys(t, [{"name":"p_e3f9d24abaa1c9bbcd_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_267681033d23e5c7c7_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_d6ff0b724d43e281c9_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_74c652bb464edf6592_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_deeeb2b6b907ae42ff_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_d71240e39c21793093_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_3c1670182839aedbf6_fk","columns":["data_space_id","payer_id"],"target":"funding.payer_registry","targetColumns":["data_space_id","id"]},{"name":"p_00f8e3d3c42d8d8ed6_fk","columns":["data_space_id","account_id"],"target":"commercial.customer_accounts","targetColumns":["data_space_id","id"]},{"name":"p_e5b5208319ca1c2dd8_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_ef1c82e78e1a668cff_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("funding.payer_aliases", payerAliases);
