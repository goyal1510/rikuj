import { uuid, text, timestamp, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { communitySchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const careAssignments = communitySchema.table("care_assignments", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  assigned_from: timestamp("assigned_from", { withTimezone: true, precision: 6, mode: "string" }),
  assigned_until: timestamp("assigned_until", { withTimezone: true, precision: 6, mode: "string" }),
  accepted_at: timestamp("accepted_at", { withTimezone: true, precision: 6, mode: "string" }),
  cover_context: text("cover_context"),
  request_id: uuid("request_id").notNull(),
  work_assignment_id: uuid("work_assignment_id").notNull(),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_b02b872c950c7155a8_ck", columns: [t.id] }),
  uniqueIndex("p_b009288489198b9dc1_ix").on(t.public_id),
  uniqueIndex("p_93e90843bbf6e3a40b_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_0f6254014d158323bf_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_5bb6e48fdef6e53b03_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_4b717c263903679446_ix").on(t.record_reference_id),
  index("p_a6e61ebe321d6f53b2_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_29345eb91d78ecf7d1_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_cf0a1049e5524735ef_ix").on(t.data_space_id, t.request_id, t.id),
  index("p_0cb6e3123fd969a04f_ix").on(t.data_space_id, t.work_assignment_id, t.id),
  index("p_22df9dd02978171575_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_23284932f7e66f1e0c_ck", sql.raw("reference_kind_key = 'community.care_assignments'")),
  check("p_830f43638e94700b3f_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_eaee26c83596c08e66_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_c383e6f187e42d965a_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_a4e8ab3db9b2fafb25_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_64e176d340c81f3c35_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_b9e3414f4eb976b967_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_08efb2a77ff690e56d_ck", sql.raw("\"assigned_from\" IS NULL OR isfinite(\"assigned_from\")")),
  check("p_07ac71cf902a2681a9_ck", sql.raw("\"assigned_until\" IS NULL OR isfinite(\"assigned_until\")")),
  check("p_c8b81db000973ddae0_ck", sql.raw("\"accepted_at\" IS NULL OR isfinite(\"accepted_at\")")),
  check("p_15cd2c8212c93fb890_ck", sql.raw("\"cover_context\" IS NULL OR btrim(\"cover_context\") <> ''")),
  check("p_be1f9a874b170542ab_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_1981a6d6bedf73a7e5_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_d477868498bde35bb5_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_361c4176093c987551_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_e4c523fdd4d2dba1b4_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_317d4d7d595f402caf_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_cf5d49aa480124af3d_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_e7dfd2200d8a7a6d44_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_efcf7537d282fee3ff_fk","columns":["data_space_id","request_id"],"target":"community.service_requests","targetColumns":["data_space_id","id"]},{"name":"p_96f1167f86f6bec512_fk","columns":["data_space_id","work_assignment_id"],"target":"organisation.work_assignments","targetColumns":["data_space_id","id"]},{"name":"p_d7a8778eaaeb7ab42c_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_c214bacdbff5004d4b_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("community.care_assignments", careAssignments);
