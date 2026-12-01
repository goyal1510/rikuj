import { uuid, text, timestamp, numeric, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { diagnosticsSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const specimenDerivationLinks = diagnosticsSchema.table("specimen_derivation_links", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  source_issuer_party_id: uuid("source_issuer_party_id"),
  source_author_label: text("source_author_label"),
  derived_specimen_id: uuid("derived_specimen_id").notNull(),
  source_specimen_id: uuid("source_specimen_id").notNull(),
  association_basis: text("association_basis").notNull(),
  process_description: text("process_description").notNull(),
  processed_at: timestamp("processed_at", { withTimezone: true, precision: 6, mode: "string" }),
  source_quantity: numeric("source_quantity", { precision: 24, scale: 6 }),
  quantity_unit: text("quantity_unit"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_01f0df9e44e6ea7517_ck", columns: [t.id] }),
  uniqueIndex("p_8943113fc1fb2cf713_ix").on(t.public_id),
  uniqueIndex("p_c9ca39a53c4a4170ca_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_d896e094819d5aa770_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_89106eacb865e1965c_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_2dfc0d092ab2dec2c7_ix").on(t.record_reference_id),
  index("p_b5d1afe6e21f0fa0b4_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_437ddcd5d112e5204e_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_122f94cef18e6c683f_ix").on(t.data_space_id, t.source_issuer_party_id, t.id).where(sql.raw("source_issuer_party_id IS NOT NULL")),
  index("p_af067d41dd63fd5314_ix").on(t.data_space_id, t.derived_specimen_id, t.id),
  index("p_bdca348bf62c736f26_ix").on(t.data_space_id, t.source_specimen_id, t.id),
  index("p_1aa139c2ac77d72f91_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_2e944f9a89f1c21535_ck", sql.raw("reference_kind_key = 'diagnostics.specimen_derivation_links'")),
  check("p_25482cf17c752ffe69_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_df4d1b91388d61cbf0_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_9939e96f44bde3fe37_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_090d96a8a0c3ad0403_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_4579fe2616bb97e663_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_85b9b713fbfc0c9ffc_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_1b958df7529011f42d_ck", sql.raw("\"source_author_label\" IS NULL OR btrim(\"source_author_label\") <> ''")),
  check("p_71929a7f64cf1917b1_ck", sql.raw("\"association_basis\" IS NULL OR btrim(\"association_basis\") <> ''")),
  check("p_a10965c425cd6c1d7e_ck", sql.raw("\"process_description\" IS NULL OR btrim(\"process_description\") <> ''")),
  check("p_26db2e2a16cb2b628d_ck", sql.raw("\"processed_at\" IS NULL OR isfinite(\"processed_at\")")),
  check("p_20ce9266845007481d_ck", sql.raw("\"source_quantity\" IS NULL OR \"source_quantity\" NOT IN ('NaN'::numeric, 'Infinity'::numeric, '-Infinity'::numeric)")),
  check("p_9092c2e9f2f5f1bfc3_ck", sql.raw("\"quantity_unit\" IS NULL OR btrim(\"quantity_unit\") <> ''")),
  check("p_7ec6d778bff5ab8f35_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_2a0fa8189196a591a5_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_e159d6ee7bdb522fe5_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_fceb6eb8fd410b8199_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_dd41d40658edca08f8_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_68e51759f70e748647_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_bd22d054e21a28994c_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_5d93203f0d63d9fdc5_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_4da638e3212aefa6a0_fk","columns":["data_space_id","source_issuer_party_id"],"target":"organisation.parties","targetColumns":["data_space_id","id"]},{"name":"p_30d393493bf0c8d1e1_fk","columns":["data_space_id","derived_specimen_id"],"target":"diagnostics.specimens","targetColumns":["data_space_id","id"]},{"name":"p_ba5ca4d53f20cb4dd4_fk","columns":["data_space_id","source_specimen_id"],"target":"diagnostics.specimens","targetColumns":["data_space_id","id"]},{"name":"p_68dae5075ae9a6ecc5_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_991eee22d637711847_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("diagnostics.specimen_derivation_links", specimenDerivationLinks);
