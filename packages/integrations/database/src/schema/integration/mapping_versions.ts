import { uuid, text, date, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { integrationSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const mappingVersions = integrationSchema.table("mapping_versions", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  source_format: text("source_format").notNull(),
  source_version: text("source_version").notNull(),
  effective_from: date("effective_from", { mode: "string" }),
  effective_until: date("effective_until", { mode: "string" }),
  mapping_purpose: text("mapping_purpose").notNull(),
  connection_id: uuid("connection_id").notNull(),
  evidence_version_id: uuid("evidence_version_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_74fa66cb15e950c9bf_ck", columns: [t.id] }),
  uniqueIndex("p_dcef7e372f3e17da62_ix").on(t.public_id),
  uniqueIndex("p_398e27eb9357ec040f_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_5b6075a13b05642e2a_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_40e2a93f7343373201_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_0ad975b6b48401ae4f_ix").on(t.record_reference_id),
  index("p_1cc3b8017fbb88aa88_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_012275c1bce71927ff_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_6cf8c44381fa488252_ix").on(t.data_space_id, t.connection_id, t.id),
  index("p_0bfcb2d3054877ada2_ix").on(t.data_space_id, t.evidence_version_id, t.id).where(sql.raw("evidence_version_id IS NOT NULL")),
  index("p_def3e6feee25887453_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_39be2d5827b47a71e2_ck", sql.raw("reference_kind_key = 'integration.mapping_versions'")),
  check("p_3f3a61882ac8ad2ed3_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_eb29536547abfc0268_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_51ad2a9149565ebe60_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_ad9ce3a9ccc1895358_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_cbd19bd62d01b5b1f8_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_9017d66460ed8fc779_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_0b330ac0621e0f0eb2_ck", sql.raw("\"source_format\" IS NULL OR btrim(\"source_format\") <> ''")),
  check("p_f3f9e06a62882f887c_ck", sql.raw("\"source_version\" IS NULL OR btrim(\"source_version\") <> ''")),
  check("p_a1da559b6ecc226960_ck", sql.raw("\"effective_from\" IS NULL OR isfinite(\"effective_from\")")),
  check("p_8eb110d56612b5e4f1_ck", sql.raw("\"effective_until\" IS NULL OR isfinite(\"effective_until\")")),
  check("p_b0e6de4dcb22c39817_ck", sql.raw("\"mapping_purpose\" IS NULL OR btrim(\"mapping_purpose\") <> ''")),
  check("p_ce07ea99b6f72819b0_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_bd35e6837c94db212d_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  check("p_0c3866f5aad3098c15_ck", sql.raw("\"effective_until\" IS NULL OR \"effective_from\" IS NULL OR \"effective_until\" > \"effective_from\"")),
  ...foreignKeys(t, [{"name":"p_f2225c241278a85133_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_5bc356cecd44b32a17_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_d08dc225ead7facb92_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_6284f61693ecd3b2a9_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_4fb4d65294fd39bbeb_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_1832dda3fb04457d73_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_a4c77211f40487c52e_fk","columns":["data_space_id","connection_id"],"target":"integration.connections","targetColumns":["data_space_id","id"]},{"name":"p_e8cc59c16c5915109b_fk","columns":["data_space_id","evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_74d430e556e3eb23d8_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_1ba89a5eadba5c8825_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("integration.mapping_versions", mappingVersions);
