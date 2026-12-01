import { uuid, text, timestamp, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { fundingSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const authorisationClarifications = fundingSchema.table("authorisation_clarifications", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  requested_at: timestamp("requested_at", { withTimezone: true, precision: 6, mode: "string" }),
  source_query_reference: text("source_query_reference"),
  question_context: text("question_context").notNull(),
  responded_at: timestamp("responded_at", { withTimezone: true, precision: 6, mode: "string" }),
  response_context: text("response_context"),
  case_id: uuid("case_id").notNull(),
  work_item_id: uuid("work_item_id"),
  evidence_version_id: uuid("evidence_version_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_c890d38706a7fa6f92_ck", columns: [t.id] }),
  uniqueIndex("p_f3a9be3cfba851651a_ix").on(t.public_id),
  uniqueIndex("p_2176a71c9d5f2a44d9_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_0b4be9d9cda0277495_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_7ebba950c4c4480d1d_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_f5fc76ffa765a387f7_ix").on(t.record_reference_id),
  index("p_ef52bd815b93288f68_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_add6059e406dfb26d6_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_54ae74ce9a8ce679a0_ix").on(t.data_space_id, t.case_id, t.id),
  index("p_10274683343f23c177_ix").on(t.data_space_id, t.work_item_id, t.id).where(sql.raw("work_item_id IS NOT NULL")),
  index("p_c35e0cf9933ec61e4a_ix").on(t.data_space_id, t.evidence_version_id, t.id).where(sql.raw("evidence_version_id IS NOT NULL")),
  index("p_9ca3a1adfdf0aaa81b_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_a0a7bad4893833b8e6_ck", sql.raw("reference_kind_key = 'funding.authorisation_clarifications'")),
  check("p_b87ebbcbfacfc238a3_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_61104381571da1522c_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_5bfc80c4b2cca7711c_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_329ce11aad898aa89b_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_2cff141e6be0b799c7_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_a0d1fd3a7e6a3d02bf_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_474c91d1348a594917_ck", sql.raw("\"requested_at\" IS NULL OR isfinite(\"requested_at\")")),
  check("p_31997d3a943836708b_ck", sql.raw("\"source_query_reference\" IS NULL OR btrim(\"source_query_reference\") <> ''")),
  check("p_6d1d5606392be925df_ck", sql.raw("\"question_context\" IS NULL OR btrim(\"question_context\") <> ''")),
  check("p_1ae38b752c0d8bbcfb_ck", sql.raw("\"responded_at\" IS NULL OR isfinite(\"responded_at\")")),
  check("p_8ab985b1cffd6acc09_ck", sql.raw("\"response_context\" IS NULL OR btrim(\"response_context\") <> ''")),
  check("p_ad6aa53b57852f0d29_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_ac7cab64f7373cd5a7_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_5c81ce73a9b75a1a69_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_4c9794fd9334902a4a_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_8aaceb3681bcd6042d_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_2149a39198d4541bde_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_ac33cefb5625492c7d_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_828cc663d10106cb42_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_8906f3d0ccbdefff28_fk","columns":["data_space_id","case_id"],"target":"funding.authorisation_cases","targetColumns":["data_space_id","id"]},{"name":"p_f89865b5b93a088320_fk","columns":["data_space_id","work_item_id"],"target":"coordination.work_items","targetColumns":["data_space_id","id"]},{"name":"p_62881e530ff87acd38_fk","columns":["data_space_id","evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_27c9125714a62b3ca2_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_914a3d847d06f037b2_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("funding.authorisation_clarifications", authorisationClarifications);
