import { uuid, text, timestamp, numeric, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { hospitalSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const capacityObservations = hospitalSchema.table("capacity_observations", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  capacity_kind: text("capacity_kind").notNull(),
  observed_at: timestamp("observed_at", { withTimezone: true, precision: 6, mode: "string" }),
  quantity: numeric("quantity", { precision: 24, scale: 8 }).notNull(),
  unit_basis: text("unit_basis").notNull(),
  unavailable_reason: text("unavailable_reason"),
  site_id: uuid("site_id").notNull(),
  location_id: uuid("location_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  capacity_kind_version_id: uuid("capacity_kind_version_id").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_636f66dbd196aa7c03_ck", columns: [t.id] }),
  uniqueIndex("p_57472aa5698f4a076b_ix").on(t.public_id),
  uniqueIndex("p_6e4549cfe51952712c_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_1ff3f9313bd1048e37_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_570ce587a37f37334d_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_de94966f79a69e0a8f_ix").on(t.record_reference_id),
  index("p_add51752f64e340481_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_df7f4ac8f96af2543a_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_a574899218a26a6351_ix").on(t.data_space_id, t.site_id, t.id),
  index("p_f2dfe4c6bcd813c830_ix").on(t.data_space_id, t.location_id, t.id).where(sql.raw("location_id IS NOT NULL")),
  index("p_29b9621f0b5a8cea33_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_9fdee55fc9d06dc248_ck", sql.raw("reference_kind_key = 'hospital.capacity_observations'")),
  check("p_a4039f91457fe57512_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_c223f7b3949bae3e1e_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_e7aa361c6d17b8d314_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_4210fc0285062c6aae_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_b156280e0abd0c6004_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_3669c99673676162cb_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_7fd21dc2758413f780_ck", sql.raw("\"capacity_kind\" IS NULL OR btrim(\"capacity_kind\") <> ''")),
  check("p_086e387384eb24799c_ck", sql.raw("\"observed_at\" IS NULL OR isfinite(\"observed_at\")")),
  check("p_42600192aa0ed15d75_ck", sql.raw("\"quantity\" IS NULL OR \"quantity\" NOT IN ('NaN'::numeric, 'Infinity'::numeric, '-Infinity'::numeric)")),
  check("p_d790f03cf8400bc2e8_ck", sql.raw("\"unit_basis\" IS NULL OR btrim(\"unit_basis\") <> ''")),
  check("p_f7a0e5a26ab7138085_ck", sql.raw("\"unavailable_reason\" IS NULL OR btrim(\"unavailable_reason\") <> ''")),
  check("p_d5805b9138d2e355ea_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_0bdb3f3206fcd6cfca_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_18e51cc4f6320b7f13_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_8107ad7ca4cc7b6b92_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_3863b2b2c0b12b67bb_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_ad94d18ed16ed278d9_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_5054ffce906b0e0f96_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_13c2b29bec2e47d113_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_e128c16e4405ee8f4a_fk","columns":["data_space_id","site_id"],"target":"organisation.sites","targetColumns":["data_space_id","id"]},{"name":"p_a48bef339bfa3b32de_fk","columns":["data_space_id","location_id"],"target":"organisation.locations","targetColumns":["data_space_id","id"]},{"name":"p_4dd4f6213134800a2e_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_f854741b5608e69f1a_fk","columns":["capacity_kind_version_id","capacity_kind"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]},{"name":"p_3d1d8e809dfe931a00_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("hospital.capacity_observations", capacityObservations);
