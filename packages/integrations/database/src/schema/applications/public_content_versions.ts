import { uuid, text, timestamp, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { applicationsSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const publicContentVersions = applicationsSchema.table("public_content_versions", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  content_kind: text("content_kind").notNull(),
  title: text("title").notNull(),
  body_text: text("body_text"),
  language_tag: text("language_tag").notNull(),
  published_at: timestamp("published_at", { withTimezone: true, precision: 6, mode: "string" }),
  withdrawn_at: timestamp("withdrawn_at", { withTimezone: true, precision: 6, mode: "string" }),
  facility_id: uuid("facility_id").notNull(),
  previous_version_id: uuid("previous_version_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  content_kind_version_id: uuid("content_kind_version_id").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_58b1696e9afc92529c_ck", columns: [t.id] }),
  uniqueIndex("p_d2f5959d1ac8935b08_ix").on(t.public_id),
  uniqueIndex("p_a961cbd915cab12a7b_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_c0ddea14dd831707a0_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_7e0b4326f939950839_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_8d5e668cbbaa232441_ix").on(t.record_reference_id),
  index("p_75cca59b431bb2c982_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_cdf812e19a12913f9a_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_76ce15ea04b1156770_ix").on(t.data_space_id, t.facility_id, t.id),
  index("p_012006d401bb0a652c_ix").on(t.data_space_id, t.previous_version_id, t.id).where(sql.raw("previous_version_id IS NOT NULL")),
  index("p_c310feab6703b79a4a_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_c0787a34b9c5606045_ck", sql.raw("reference_kind_key = 'applications.public_content_versions'")),
  check("p_a1b03da86f90794a3d_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_eae9588f4551f5dc3a_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_6c5b710910b4ef1563_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_7e6eecc5dc8f85ccf5_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_05a0c2ca2f52f093ff_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_a30530248750ebc31f_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_dee83caec6324b8bdb_ck", sql.raw("\"content_kind\" IS NULL OR btrim(\"content_kind\") <> ''")),
  check("p_2fd31de0ede94ad755_ck", sql.raw("\"title\" IS NULL OR btrim(\"title\") <> ''")),
  check("p_ac31b588ffdfe8a16f_ck", sql.raw("\"body_text\" IS NULL OR btrim(\"body_text\") <> ''")),
  check("p_6c4483a2c2f6a82278_ck", sql.raw("\"language_tag\" IS NULL OR btrim(\"language_tag\") <> ''")),
  check("p_d9696143b5ffc879cb_ck", sql.raw("\"published_at\" IS NULL OR isfinite(\"published_at\")")),
  check("p_c03a51418ea5060bc5_ck", sql.raw("\"withdrawn_at\" IS NULL OR isfinite(\"withdrawn_at\")")),
  check("p_5cb2fd37e93188534f_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_e39e37768bf276afba_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_e4b9d53f53513ef1fb_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_45006d756ac5031240_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_a14778813d6b4ef3d3_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_f28aba9ce8b2190648_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_b293d3da06bad5b589_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_7ae65602bcedd965b5_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_2a1da14561fc6ff597_fk","columns":["data_space_id","facility_id"],"target":"organisation.facilities","targetColumns":["data_space_id","id"]},{"name":"p_80a4253c58b605cb06_fk","columns":["data_space_id","previous_version_id"],"target":"applications.public_content_versions","targetColumns":["data_space_id","id"]},{"name":"p_8581da4d77bd0b7e24_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_b136aa9d2dd169c2ef_fk","columns":["content_kind_version_id","content_kind"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]},{"name":"p_5975282b6741628d69_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("applications.public_content_versions", publicContentVersions);
