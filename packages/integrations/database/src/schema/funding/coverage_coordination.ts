import { uuid, text, date, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { fundingSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const coverageCoordination = fundingSchema.table("coverage_coordination", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  coordination_basis: text("coordination_basis").notNull(),
  effective_from: date("effective_from", { mode: "string" }),
  effective_until: date("effective_until", { mode: "string" }),
  source_priority_text: text("source_priority_text"),
  coverage_id: uuid("coverage_id").notNull(),
  other_coverage_id: uuid("other_coverage_id").notNull(),
  evidence_version_id: uuid("evidence_version_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_cf107bc66078203c67_ck", columns: [t.id] }),
  uniqueIndex("p_e8c002013242423d6f_ix").on(t.public_id),
  uniqueIndex("p_8e13a0603043d79e4a_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_7e5e6ccd7c634780d8_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_644c49d8131038003a_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_f243c281b0ce103757_ix").on(t.record_reference_id),
  index("p_2929808fb47fac3ee3_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_5772b5fef8df2d8660_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_3ceb8715ba5249d30d_ix").on(t.data_space_id, t.coverage_id, t.id),
  index("p_0f4e4ebd78dd9dd707_ix").on(t.data_space_id, t.other_coverage_id, t.id),
  index("p_db80695c034dff1c05_ix").on(t.data_space_id, t.evidence_version_id, t.id).where(sql.raw("evidence_version_id IS NOT NULL")),
  index("p_68827a2e779a6543a8_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_700bd55c113b2e171a_ck", sql.raw("reference_kind_key = 'funding.coverage_coordination'")),
  check("p_349f2a51c0efd01aec_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_d763ab49f44723dd22_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_557088550b4de56584_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_50dd5b235c614a0de2_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_c8c44e36ee1b5b658d_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_9e86f56f0b0cc2dd2a_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_fdbcff1d043552cfd6_ck", sql.raw("\"coordination_basis\" IS NULL OR btrim(\"coordination_basis\") <> ''")),
  check("p_2e79d63c349ef5993a_ck", sql.raw("\"effective_from\" IS NULL OR isfinite(\"effective_from\")")),
  check("p_a06d94cf6767719d75_ck", sql.raw("\"effective_until\" IS NULL OR isfinite(\"effective_until\")")),
  check("p_f77002a3ca71dbaaf3_ck", sql.raw("\"source_priority_text\" IS NULL OR btrim(\"source_priority_text\") <> ''")),
  check("p_4db140d12373d6edfc_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_cfd631f5e9b76d68f9_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  check("p_53b4452b340f8ec31f_ck", sql.raw("\"effective_until\" IS NULL OR \"effective_from\" IS NULL OR \"effective_until\" > \"effective_from\"")),
  ...foreignKeys(t, [{"name":"p_cab13932dccf309268_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_a4e8d57bde5fec05a2_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_4622a98f53d041deab_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_48d09426410a023bbe_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_ba17ba797c3e089b79_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_721a04d8204d617b7d_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_362a7e7ea104658762_fk","columns":["data_space_id","coverage_id"],"target":"funding.coverages","targetColumns":["data_space_id","id"]},{"name":"p_c51ff0380fb41e6da8_fk","columns":["data_space_id","other_coverage_id"],"target":"funding.coverages","targetColumns":["data_space_id","id"]},{"name":"p_fe79f163f3e77975c4_fk","columns":["data_space_id","evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_ff70048198ddbaa4bf_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_5b6543abbf966206d0_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("funding.coverage_coordination", coverageCoordination);
