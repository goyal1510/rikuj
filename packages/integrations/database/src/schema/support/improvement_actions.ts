import { uuid, text, timestamp, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { supportSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const improvementActions = supportSchema.table("improvement_actions", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  action_purpose: text("action_purpose").notNull(),
  accepted_at: timestamp("accepted_at", { withTimezone: true, precision: 6, mode: "string" }),
  due_at: timestamp("due_at", { withTimezone: true, precision: 6, mode: "string" }),
  completed_at: timestamp("completed_at", { withTimezone: true, precision: 6, mode: "string" }),
  effectiveness_reviewed_at: timestamp("effectiveness_reviewed_at", { withTimezone: true, precision: 6, mode: "string" }),
  outcome_context: text("outcome_context"),
  investigation_id: uuid("investigation_id").notNull(),
  work_item_id: uuid("work_item_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_ccbd30723ca60e9a9e_ck", columns: [t.id] }),
  uniqueIndex("p_84eb1050fde2743875_ix").on(t.public_id),
  uniqueIndex("p_3302633a6ee7c9dc1c_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_055b349e03fc5b4614_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_f4c771039a3b454f0c_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_561b1187ddbeb0b616_ix").on(t.record_reference_id),
  index("p_6374a6e818d0f80169_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_7f0711e8fb77d7941f_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_65076dc5d7b77b5105_ix").on(t.data_space_id, t.investigation_id, t.id),
  index("p_609bff7f873e8f5741_ix").on(t.data_space_id, t.work_item_id, t.id).where(sql.raw("work_item_id IS NOT NULL")),
  index("p_118f1d66c554d9a76d_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_facf9e16340f6b89a0_ck", sql.raw("reference_kind_key = 'support.improvement_actions'")),
  check("p_13b2c71bbc09b91deb_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_aca7e2c5f56d852fa8_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_81f649d87fbe6240ba_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_901a2951d3ef2e40b9_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_4d61780c87d5f0b326_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_4d729b95b82490d463_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_eb17ea561847a1ce7e_ck", sql.raw("\"action_purpose\" IS NULL OR btrim(\"action_purpose\") <> ''")),
  check("p_18372b695f90f1a1b9_ck", sql.raw("\"accepted_at\" IS NULL OR isfinite(\"accepted_at\")")),
  check("p_7d98547e1452ed554d_ck", sql.raw("\"due_at\" IS NULL OR isfinite(\"due_at\")")),
  check("p_b5698626d88b408e85_ck", sql.raw("\"completed_at\" IS NULL OR isfinite(\"completed_at\")")),
  check("p_fdf47a7f01781cbd75_ck", sql.raw("\"effectiveness_reviewed_at\" IS NULL OR isfinite(\"effectiveness_reviewed_at\")")),
  check("p_a688647d11feefa127_ck", sql.raw("\"outcome_context\" IS NULL OR btrim(\"outcome_context\") <> ''")),
  check("p_5957847ee338b86be5_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_53288101c481aeaf24_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_19d76d3c13e0ee17e3_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_58895ac11dcea7940b_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_c0e08a567508962d11_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_91010abaf5ccf9e5dc_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_6f208ee004d19f13d2_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_6c426b764b9b5d885c_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_8f997e6a758f1da8d1_fk","columns":["data_space_id","investigation_id"],"target":"support.investigations","targetColumns":["data_space_id","id"]},{"name":"p_2a5a9e18d12baec1c4_fk","columns":["data_space_id","work_item_id"],"target":"coordination.work_items","targetColumns":["data_space_id","id"]},{"name":"p_f162bda24ccdcfcda8_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_82c65dd737a3072230_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("support.improvement_actions", improvementActions);
