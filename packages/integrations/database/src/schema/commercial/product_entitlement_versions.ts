import { uuid, text, date, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { commercialSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const productEntitlementVersions = commercialSchema.table("product_entitlement_versions", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  product_key: text("product_key").notNull(),
  feature_scope: text("feature_scope"),
  effective_from: date("effective_from", { mode: "string" }),
  effective_until: date("effective_until", { mode: "string" }),
  entitlement_basis: text("entitlement_basis"),
  agreement_version_id: uuid("agreement_version_id").notNull(),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_921739fabc113938b6_ck", columns: [t.id] }),
  uniqueIndex("p_dad01f6e236ed74b77_ix").on(t.public_id),
  uniqueIndex("p_6c5be8176e7516828b_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_d594192b095570ccd0_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_e750c2d61f2f717200_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_935beb3c3b68600eec_ix").on(t.record_reference_id),
  index("p_e660a0cf74a879da13_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_8bc4cdf280faf3ff6d_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_b402f29c8ac820fcbf_ix").on(t.data_space_id, t.agreement_version_id, t.id),
  index("p_a5fd0270578a736090_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_c3eef32fe67debeb7e_ck", sql.raw("reference_kind_key = 'commercial.product_entitlement_versions'")),
  check("p_650976d14137cc431b_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_d4e3d2412d91782671_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_42ee8112b1128621d4_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_ff026648fd08900696_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_0ac2ea96af04bb75ac_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_cc9136f47bf66e6050_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_3374d4f84271a0f667_ck", sql.raw("\"product_key\" IS NULL OR btrim(\"product_key\") <> ''")),
  check("p_0e5ac854addc9b1323_ck", sql.raw("\"feature_scope\" IS NULL OR btrim(\"feature_scope\") <> ''")),
  check("p_9705ca7c2103b2e76b_ck", sql.raw("\"effective_from\" IS NULL OR isfinite(\"effective_from\")")),
  check("p_e9b91827f69a1aa9c7_ck", sql.raw("\"effective_until\" IS NULL OR isfinite(\"effective_until\")")),
  check("p_f9397992d3c2a58150_ck", sql.raw("\"entitlement_basis\" IS NULL OR btrim(\"entitlement_basis\") <> ''")),
  check("p_921440e2568e92cabc_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_bc07fe3b0e00681025_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  check("p_db50a54b4db1b70cdf_ck", sql.raw("\"effective_until\" IS NULL OR \"effective_from\" IS NULL OR \"effective_until\" > \"effective_from\"")),
  ...foreignKeys(t, [{"name":"p_3b6f0a2bf391cebd40_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_a26d2e4fd8cfe3af6f_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_ab4cab640b8d418abb_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_a61613bc480cde48bc_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_3a75a4641685566dca_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_157c7b7842526e40cc_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_95384b5fed15ac0764_fk","columns":["data_space_id","agreement_version_id"],"target":"commercial.agreement_versions","targetColumns":["data_space_id","id"]},{"name":"p_763e575e5e4c9a4ffe_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_d1eebad7008fa7a19c_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("commercial.product_entitlement_versions", productEntitlementVersions);
