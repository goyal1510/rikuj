import { uuid, text, timestamp, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { supplySchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const purchaseRequests = supplySchema.table("purchase_requests", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  requested_at: timestamp("requested_at", { withTimezone: true, precision: 6, mode: "string" }),
  needed_by: text("needed_by"),
  justification_text: text("justification_text"),
  requested_state: text("requested_state"),
  site_id: uuid("site_id").notNull(),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  requested_state_version_id: uuid("requested_state_version_id"),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_da28c1fa5025287185_ck", columns: [t.id] }),
  uniqueIndex("p_02890d90ee1ef2b1a6_ix").on(t.public_id),
  uniqueIndex("p_65fe63aae2b4b64ade_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_c904923dae2bc76ab3_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_6113d2d614a47a532f_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_d7250fcf6d254b7039_ix").on(t.record_reference_id),
  index("p_882e017bde3e525137_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_18d0788cb9198effaa_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_f4bdebb3ee7a7dfa17_ix").on(t.data_space_id, t.site_id, t.id),
  index("p_5f0d1024bd99006e68_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_fb8254f24b0e710234_ck", sql.raw("reference_kind_key = 'supply.purchase_requests'")),
  check("p_d69ec75530abd88705_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_ffd9709832418939ce_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_5a73e8ae79a221ebb3_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_bbd3e1b58015ed862c_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_377382c3222fc8c37c_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_9c41bb49d70e5c1bbc_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_fa1e04f9632358c5d0_ck", sql.raw("\"requested_at\" IS NULL OR isfinite(\"requested_at\")")),
  check("p_3b4b98843eca650422_ck", sql.raw("\"needed_by\" IS NULL OR btrim(\"needed_by\") <> ''")),
  check("p_67b1d687355efbf106_ck", sql.raw("\"justification_text\" IS NULL OR btrim(\"justification_text\") <> ''")),
  check("p_5abc84efc5495af738_ck", sql.raw("\"requested_state\" IS NULL OR btrim(\"requested_state\") <> ''")),
  check("p_57835b4434ae0efc71_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_17971cbb9938798e1a_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_8ad9f3398e9a9cfad3_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_d835fa390c5840e7ee_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_41cfd081d9165836fc_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_81cfe34e495f6efba0_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_74ee9d4c66d7c810d5_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_d12ca26c54b545b188_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_3c8c3b72106b6630b0_fk","columns":["data_space_id","site_id"],"target":"organisation.sites","targetColumns":["data_space_id","id"]},{"name":"p_46d19a859312494c29_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_c52db9984e3f661162_fk","columns":["requested_state_version_id","requested_state"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]},{"name":"p_6eb3c1205f94566d72_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("supply.purchase_requests", purchaseRequests);
