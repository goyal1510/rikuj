import { uuid, text, timestamp, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { analyticsSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const insightReviews = analyticsSchema.table("insight_reviews", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  hypothesis_text: text("hypothesis_text").notNull(),
  reviewed_at: timestamp("reviewed_at", { withTimezone: true, precision: 6, mode: "string" }),
  confidence_context: text("confidence_context"),
  decision_context: text("decision_context").notNull(),
  followup_measurement_basis: text("followup_measurement_basis"),
  report_run_id: uuid("report_run_id").notNull(),
  work_item_id: uuid("work_item_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_3edd50d430e32a947c_ck", columns: [t.id] }),
  uniqueIndex("p_621b593113c22d225d_ix").on(t.public_id),
  uniqueIndex("p_8de648e9b37a19164c_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_8ed88cd0bc83d3ab9b_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_6ea70906d904eba635_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_0c1937a28f1c86b707_ix").on(t.record_reference_id),
  index("p_95f2b37f6b93a80896_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_a43e4fc8abfc103d98_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_3dd1f34fa40d713038_ix").on(t.data_space_id, t.report_run_id, t.id),
  index("p_6ca9c89e31709f4912_ix").on(t.data_space_id, t.work_item_id, t.id).where(sql.raw("work_item_id IS NOT NULL")),
  index("p_526c856a9cb748a867_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_06c7096f4e7aead9fa_ck", sql.raw("reference_kind_key = 'analytics.insight_reviews'")),
  check("p_415c80d26951d75e63_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_af6a7d3383bdf7572a_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_648c3b5daf9c6b922c_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_a67e08debf3ae1ff40_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_29de4720a19817cf64_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_ef0587d42ce54fa197_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_406808976a08e0dd04_ck", sql.raw("\"hypothesis_text\" IS NULL OR btrim(\"hypothesis_text\") <> ''")),
  check("p_b5df2e9bea8294f597_ck", sql.raw("\"reviewed_at\" IS NULL OR isfinite(\"reviewed_at\")")),
  check("p_6d2322e584246a5400_ck", sql.raw("\"confidence_context\" IS NULL OR btrim(\"confidence_context\") <> ''")),
  check("p_a9109ecb811867fc45_ck", sql.raw("\"decision_context\" IS NULL OR btrim(\"decision_context\") <> ''")),
  check("p_964e9d9df2b50cc14e_ck", sql.raw("\"followup_measurement_basis\" IS NULL OR btrim(\"followup_measurement_basis\") <> ''")),
  check("p_9539364ea8fbd0c3ae_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_375f440dcf15d813d3_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_f286581ae3b6d64519_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_108b4c874d3dea832c_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_e86d58fccde40b7bd0_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_162e26b7b01d43ddfe_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_becb60b1c5655521f4_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_f1c13d3a8337176bd2_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_e23562de1ef27f240b_fk","columns":["data_space_id","report_run_id"],"target":"analytics.report_runs","targetColumns":["data_space_id","id"]},{"name":"p_99b12e6d7492c2bb56_fk","columns":["data_space_id","work_item_id"],"target":"coordination.work_items","targetColumns":["data_space_id","id"]},{"name":"p_88058d51bca950e633_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_8bdf3f0f9904fda3cb_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("analytics.insight_reviews", insightReviews);
