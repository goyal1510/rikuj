import { uuid, text, timestamp, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { fundingSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const claimQueries = fundingSchema.table("claim_queries", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  received_at: timestamp("received_at", { withTimezone: true, precision: 6, mode: "string" }),
  source_query_reference: text("source_query_reference"),
  query_text: text("query_text").notNull(),
  response_due_at: timestamp("response_due_at", { withTimezone: true, precision: 6, mode: "string" }),
  responded_at: timestamp("responded_at", { withTimezone: true, precision: 6, mode: "string" }),
  case_id: uuid("case_id").notNull(),
  evidence_version_id: uuid("evidence_version_id"),
  work_item_id: uuid("work_item_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_7c95fca69a7142a75a_ck", columns: [t.id] }),
  uniqueIndex("p_1022e9d20b6f0448b4_ix").on(t.public_id),
  uniqueIndex("p_8067c2b5ed95f627b0_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_d94d7318184491a314_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_c06ca517e25d649d4c_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_5cb41e75be17c9387b_ix").on(t.record_reference_id),
  index("p_b954cbca41c8ca464d_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_2332310b38a155de6b_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_0c9aa0a755b3fa5594_ix").on(t.data_space_id, t.case_id, t.id),
  index("p_6cbb5291bffe2b541b_ix").on(t.data_space_id, t.evidence_version_id, t.id).where(sql.raw("evidence_version_id IS NOT NULL")),
  index("p_aa95595208888f2f46_ix").on(t.data_space_id, t.work_item_id, t.id).where(sql.raw("work_item_id IS NOT NULL")),
  index("p_4a6da8388630dd0b86_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_9e5807b93d726c8d1c_ck", sql.raw("reference_kind_key = 'funding.claim_queries'")),
  check("p_395bf70f331eb0ec7d_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_923a63c10ad3a61599_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_5ee0787e21b4bcdea8_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_6706f5df2436528dd0_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_9430270b0faec7055b_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_9d96be15ff6d258fbb_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_67a4a684f0842c5b41_ck", sql.raw("\"received_at\" IS NULL OR isfinite(\"received_at\")")),
  check("p_1704a40de76e183105_ck", sql.raw("\"source_query_reference\" IS NULL OR btrim(\"source_query_reference\") <> ''")),
  check("p_fc477710d85007861a_ck", sql.raw("\"query_text\" IS NULL OR btrim(\"query_text\") <> ''")),
  check("p_7f7cc2e99b0332fe4a_ck", sql.raw("\"response_due_at\" IS NULL OR isfinite(\"response_due_at\")")),
  check("p_fea9232029d07e8241_ck", sql.raw("\"responded_at\" IS NULL OR isfinite(\"responded_at\")")),
  check("p_074df785785abaed63_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_5b668a867d9f268247_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_38aa0efc7bd4e8fccd_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_f722fba27429f442ea_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_19a59c18125495aaac_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_6e1df49cbb1ed15ba5_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_64e2fca0fce93e2b83_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_9af71c7f2e3bdef67b_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_8fdcdc13de4638cee3_fk","columns":["data_space_id","case_id"],"target":"funding.claim_cases","targetColumns":["data_space_id","id"]},{"name":"p_9bf406fd339ddda8d9_fk","columns":["data_space_id","evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_8649dd23c1e6f9626b_fk","columns":["data_space_id","work_item_id"],"target":"coordination.work_items","targetColumns":["data_space_id","id"]},{"name":"p_de4c1b2e1a828fe5b2_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_10e2c97443eb47bb40_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("funding.claim_queries", claimQueries);
