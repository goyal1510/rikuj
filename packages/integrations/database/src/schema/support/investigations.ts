import { uuid, text, timestamp, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { supportSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const investigations = supportSchema.table("investigations", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  opened_at: timestamp("opened_at", { withTimezone: true, precision: 6, mode: "string" }),
  review_scope: text("review_scope").notNull(),
  recorded_findings: text("recorded_findings"),
  completed_at: timestamp("completed_at", { withTimezone: true, precision: 6, mode: "string" }),
  incident_id: uuid("incident_id"),
  grievance_id: uuid("grievance_id"),
  evidence_version_id: uuid("evidence_version_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_0ad2620980a3c46567_ck", columns: [t.id] }),
  uniqueIndex("p_d47739f40260821f4d_ix").on(t.public_id),
  uniqueIndex("p_0963c2cc6e786d6bb6_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_3555d30b4c4b42be37_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_56352d456ea6ae5b59_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_411c309b4abad16be1_ix").on(t.record_reference_id),
  index("p_875d679cee1ec5647a_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_79f37f64861327a467_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_b1e511f2cac000b2d8_ix").on(t.data_space_id, t.incident_id, t.id).where(sql.raw("incident_id IS NOT NULL")),
  index("p_44ff6cd1deb693fccb_ix").on(t.data_space_id, t.grievance_id, t.id).where(sql.raw("grievance_id IS NOT NULL")),
  index("p_7a622da4e87d026ea9_ix").on(t.data_space_id, t.evidence_version_id, t.id).where(sql.raw("evidence_version_id IS NOT NULL")),
  index("p_650919cccf37014494_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_ce5a1a2b3bd5da1d8d_ck", sql.raw("reference_kind_key = 'support.investigations'")),
  check("p_bad13a4db0844478fa_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_616460cd8aa687d04e_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_b5231b8c8554417ca6_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_823a052963839d42d7_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_556e36d35e11e779c7_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_2ab2a91c8ade613567_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_e25b314aa96fc4719d_ck", sql.raw("\"opened_at\" IS NULL OR isfinite(\"opened_at\")")),
  check("p_2141d58bfe33c0aaaa_ck", sql.raw("\"review_scope\" IS NULL OR btrim(\"review_scope\") <> ''")),
  check("p_fba7708544d63d9955_ck", sql.raw("\"recorded_findings\" IS NULL OR btrim(\"recorded_findings\") <> ''")),
  check("p_9eeee58a8adddaa57a_ck", sql.raw("\"completed_at\" IS NULL OR isfinite(\"completed_at\")")),
  check("p_56fc89509a313296d1_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_1e722f8b5250d60463_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_e3d1057effb646cb36_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_2c8b85d65c00d79b37_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_863d71039ff1c263a4_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_c18d38c0737b1d0d80_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_3d9c3b8081ee68afd6_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_1297b3efe5a373200d_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_85443201bed7578841_fk","columns":["data_space_id","incident_id"],"target":"support.incidents","targetColumns":["data_space_id","id"]},{"name":"p_fcd9efc5128e7d5dbf_fk","columns":["data_space_id","grievance_id"],"target":"support.grievances","targetColumns":["data_space_id","id"]},{"name":"p_10acbea5449038e834_fk","columns":["data_space_id","evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_6785a7197c80d8f054_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_d797861574e4bb1859_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("support.investigations", investigations);
