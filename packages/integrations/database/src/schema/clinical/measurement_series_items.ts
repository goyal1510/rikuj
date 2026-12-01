import { uuid, text, timestamp, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { clinicalSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const measurementSeriesItems = clinicalSchema.table("measurement_series_items", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  sequence_label: text("sequence_label"),
  measured_at: timestamp("measured_at", { withTimezone: true, precision: 6, mode: "string" }),
  source_timing_context: text("source_timing_context"),
  series_id: uuid("series_id").notNull(),
  finding_id: uuid("finding_id").notNull(),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_dc6636a83710e72a4d_ck", columns: [t.id] }),
  uniqueIndex("p_6e0c21a9e4aa3b23fd_ix").on(t.public_id),
  uniqueIndex("p_2baa31a72d553a8fa6_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_b36ec7bac95e33b450_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_6ff80ab7b794ccfb9c_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_f18993dad083f287b8_ix").on(t.record_reference_id),
  index("p_942365912523f465e9_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_f1d5f761629ec749fc_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_06aca647871fd98d85_ix").on(t.data_space_id, t.series_id, t.id),
  index("p_e9cebf6f9d6fa14b0e_ix").on(t.data_space_id, t.finding_id, t.id),
  index("p_34d776c94808d26a00_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_1ec89777926e554bc3_ck", sql.raw("reference_kind_key = 'clinical.measurement_series_items'")),
  check("p_a29040efeba7dcfb66_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_7c3116381ae6492ba3_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_5780165198efb1119c_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_d41a6a1c42eb4869ca_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_c6b0cf530c341044fd_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_bbcfb6f628917fe0a8_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_aa94cd06ec28df28af_ck", sql.raw("\"sequence_label\" IS NULL OR btrim(\"sequence_label\") <> ''")),
  check("p_392ce3c95f9b8f3a83_ck", sql.raw("\"measured_at\" IS NULL OR isfinite(\"measured_at\")")),
  check("p_ea64c2b5cc43caa355_ck", sql.raw("\"source_timing_context\" IS NULL OR btrim(\"source_timing_context\") <> ''")),
  check("p_1bcdd4a1f8de1a7a6a_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_b104fa66dd0c259cfa_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_9403d5f22d321df926_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_ed0275337a4cb25adc_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_ba5bc4df4ae0e165db_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_cdc510c2f0ea9ffba0_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_c2783b7cbdc49fb6e0_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_e4891bba43364fd2a0_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_3531d1493f792352f4_fk","columns":["data_space_id","series_id"],"target":"clinical.measurement_series","targetColumns":["data_space_id","id"]},{"name":"p_219a2f02aa10070eab_fk","columns":["data_space_id","finding_id"],"target":"clinical.findings","targetColumns":["data_space_id","id"]},{"name":"p_3a09842abc0698e3e9_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_f0320f4cefcfe5f826_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("clinical.measurement_series_items", measurementSeriesItems);
