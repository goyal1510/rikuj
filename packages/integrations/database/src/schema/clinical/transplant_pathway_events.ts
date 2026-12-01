import { uuid, text, timestamp, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { clinicalSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const transplantPathwayEvents = clinicalSchema.table("transplant_pathway_events", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  event_kind_code: text("event_kind_code").notNull(),
  occurred_at: timestamp("occurred_at", { withTimezone: true, precision: 6, mode: "string" }),
  source_listing_reference: text("source_listing_reference"),
  recorded_decision_context: text("recorded_decision_context").notNull(),
  patient_context_link_id: uuid("patient_context_link_id").notNull(),
  material_id: uuid("material_id"),
  decision_id: uuid("decision_id"),
  evidence_version_id: uuid("evidence_version_id").notNull(),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  event_kind_code_version_id: uuid("event_kind_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_3251de089cdcc66f6e_ck", columns: [t.id] }),
  uniqueIndex("p_3db1dd0e2c94a03d7a_ix").on(t.public_id),
  uniqueIndex("p_45918dbcf2954d8d86_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_ed01144b34cbaaa994_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_c45f4c3f21996e71fd_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_ef9e5d5e1640ff1a89_ix").on(t.record_reference_id),
  index("p_3f4c282ac7161ed486_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_32d5adc84a701005fd_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_32bc115598a8ef21d7_ix").on(t.data_space_id, t.patient_context_link_id, t.id),
  index("p_a8e1e450fddfd31e27_ix").on(t.data_space_id, t.material_id, t.id).where(sql.raw("material_id IS NOT NULL")),
  index("p_fabb884fa4700b0ebf_ix").on(t.data_space_id, t.decision_id, t.id).where(sql.raw("decision_id IS NOT NULL")),
  index("p_69b85678a14075e8c5_ix").on(t.data_space_id, t.evidence_version_id, t.id),
  index("p_ee08434bfc1a9cd1df_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_ddfb5cc3bc8b96ae95_ck", sql.raw("reference_kind_key = 'clinical.transplant_pathway_events'")),
  check("p_6b8461f89ce5ca094e_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_0a23a39dea75f88252_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_6bd297de11390209bb_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_8e3cbbf802307d254f_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_f6ff741655d1b4f13a_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_5a5b537a4202d293ad_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_94629ff6e2e3637715_ck", sql.raw("\"event_kind_code\" IS NULL OR btrim(\"event_kind_code\") <> ''")),
  check("p_67398ed002db082680_ck", sql.raw("\"occurred_at\" IS NULL OR isfinite(\"occurred_at\")")),
  check("p_3b9e8d1ba243387ccc_ck", sql.raw("\"source_listing_reference\" IS NULL OR btrim(\"source_listing_reference\") <> ''")),
  check("p_f7a7e0a516c0267edd_ck", sql.raw("\"recorded_decision_context\" IS NULL OR btrim(\"recorded_decision_context\") <> ''")),
  check("p_8583d86feb25709435_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_f6b7bb968b83e1d85d_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_d651ac63eac15c1b2c_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_c9ae4fbb3a04d78b4d_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_9a69ae30156fd4fb6d_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_c92368a1b0402297a9_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_1b43ba93dec81fe413_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_22b8395d70ab1ca1ed_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_f381644ac4f597b904_fk","columns":["data_space_id","patient_context_link_id"],"target":"clinical.patient_context_links","targetColumns":["data_space_id","id"]},{"name":"p_6096f9c0a9ced056c6_fk","columns":["data_space_id","material_id"],"target":"diagnostics.specimens","targetColumns":["data_space_id","id"]},{"name":"p_1b2d8b7125927ce6a1_fk","columns":["data_space_id","decision_id"],"target":"clinical.scoped_care_decisions","targetColumns":["data_space_id","id"]},{"name":"p_7bd4a369398b799ecd_fk","columns":["data_space_id","evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_9302b7169b8303bc53_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_b3933a24779261deca_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]},{"name":"p_58172546a44e5dadfb_fk","columns":["event_kind_code_version_id","event_kind_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("clinical.transplant_pathway_events", transplantPathwayEvents);
