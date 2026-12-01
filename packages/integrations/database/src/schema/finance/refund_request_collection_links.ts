import { uuid, text, numeric, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { financeSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const refundRequestCollectionLinks = financeSchema.table("refund_request_collection_links", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  source_issuer_party_id: uuid("source_issuer_party_id"),
  source_author_label: text("source_author_label"),
  refund_request_id: uuid("refund_request_id").notNull(),
  collection_id: uuid("collection_id").notNull(),
  association_basis: text("association_basis").notNull(),
  requested_return_amount: numeric("requested_return_amount", { precision: 24, scale: 6 }),
  currency_code: text("currency_code"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
}, t => [
  primaryKey({ name: "p_f6f8195e53a311992f_ck", columns: [t.id] }),
  uniqueIndex("p_0af7d2331c2e63817a_ix").on(t.public_id),
  uniqueIndex("p_45c5ca050d161a6a65_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_f7a6aedc98e1c11981_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_da203735881c69d01f_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_2d98e4e242278072f9_ix").on(t.record_reference_id),
  index("p_ce8a3624ba966c2e57_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_70c0ffc8d8e7cf3978_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_8ce5de5175a1853776_ix").on(t.data_space_id, t.source_issuer_party_id, t.id).where(sql.raw("source_issuer_party_id IS NOT NULL")),
  index("p_3093c277984fd0689b_ix").on(t.data_space_id, t.refund_request_id, t.id),
  index("p_3b6d13b7eb5ec16536_ix").on(t.data_space_id, t.collection_id, t.id),
  index("p_b7463778a5ced55abd_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_0e6984135fabadb03c_ck", sql.raw("reference_kind_key = 'finance.refund_request_collection_links'")),
  check("p_41b79f92ac61a408f7_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_2816b3476987b6c492_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_9245f9d69aa88fcf0b_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_32f07b381abd4fe5dd_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_f9cd27d3ae55371a0c_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_caa43a2a29851b7eed_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_fdf0a00e45a1d30d12_ck", sql.raw("\"source_author_label\" IS NULL OR btrim(\"source_author_label\") <> ''")),
  check("p_c8c94383dcc31c5d73_ck", sql.raw("\"association_basis\" IS NULL OR btrim(\"association_basis\") <> ''")),
  check("p_fbfaef8c618748f41e_ck", sql.raw("\"requested_return_amount\" IS NULL OR \"requested_return_amount\" NOT IN ('NaN'::numeric, 'Infinity'::numeric, '-Infinity'::numeric)")),
  check("p_f40fab8f635f56c69e_ck", sql.raw("\"currency_code\" IS NULL OR btrim(\"currency_code\") <> ''")),
  check("p_5fe8adfa5fbbe8f5dc_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  ...foreignKeys(t, [{"name":"p_f5d5f8255635b47d2f_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_65d1830f51dd0b4639_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_0832d3b68465329ca1_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_b4f4adb6e43cc1b18e_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_0a8e4313bfc4569d2b_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_af79b5657dd9decfb7_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_b8a4c6371830f8d5e7_fk","columns":["data_space_id","source_issuer_party_id"],"target":"organisation.parties","targetColumns":["data_space_id","id"]},{"name":"p_a45b01314c84403f18_fk","columns":["data_space_id","refund_request_id"],"target":"finance.refund_requests","targetColumns":["data_space_id","id"]},{"name":"p_219b5b270199157190_fk","columns":["data_space_id","collection_id"],"target":"finance.collections","targetColumns":["data_space_id","id"]},{"name":"p_5a18e10d5787d109eb_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_68128ca41157af1cbb_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("finance.refund_request_collection_links", refundRequestCollectionLinks);
