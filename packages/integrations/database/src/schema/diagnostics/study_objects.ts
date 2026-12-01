import { uuid, text, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { diagnosticsSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns, bytea } from "../common.ts";

export const studyObjects = diagnosticsSchema.table("study_objects", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  object_kind: text("object_kind").notNull(),
  source_series_uid: text("source_series_uid"),
  source_object_uid: text("source_object_uid"),
  media_type: text("media_type"),
  archive_locator: text("archive_locator"),
  source_integrity_hash: bytea("source_integrity_hash"),
  study_id: uuid("study_id").notNull(),
  evidence_version_id: uuid("evidence_version_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  object_kind_version_id: uuid("object_kind_version_id").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
}, t => [
  primaryKey({ name: "p_89b45cafb6bca0de4d_ck", columns: [t.id] }),
  uniqueIndex("p_c90b36d093e390525c_ix").on(t.public_id),
  uniqueIndex("p_3ab4940cf8c3b97497_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_74910febf289cdbb47_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_53c7a05af6a4d9cc87_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_dd9ea67b7aef89597a_ix").on(t.record_reference_id),
  index("p_6858d4fda1338490ac_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_0ad8458e61cabd7ca0_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_4c06b36dd0f5e498e1_ix").on(t.data_space_id, t.study_id, t.id),
  index("p_de7a40f801ec648561_ix").on(t.data_space_id, t.evidence_version_id, t.id).where(sql.raw("evidence_version_id IS NOT NULL")),
  index("p_397ef1538185a940f2_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_9885adb194fe59f519_ck", sql.raw("reference_kind_key = 'diagnostics.study_objects'")),
  check("p_9f5bda5d8d3321199d_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_3714661168dbadd7d6_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_f1aba32c3fccef0838_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_806b4536d336ca7c5e_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_6b0086e263305296e2_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_c321d41a0b7b0d9307_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_879e5192e46070a168_ck", sql.raw("\"object_kind\" IS NULL OR btrim(\"object_kind\") <> ''")),
  check("p_1e679d1e1cd2c1fdae_ck", sql.raw("\"source_series_uid\" IS NULL OR btrim(\"source_series_uid\") <> ''")),
  check("p_758bb7c69c0fb52f46_ck", sql.raw("\"source_object_uid\" IS NULL OR btrim(\"source_object_uid\") <> ''")),
  check("p_2f33eb9d0ac4ce69d1_ck", sql.raw("\"media_type\" IS NULL OR btrim(\"media_type\") <> ''")),
  check("p_92644894ece5c0f345_ck", sql.raw("\"archive_locator\" IS NULL OR btrim(\"archive_locator\") <> ''")),
  check("p_2397c3d450210433d2_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  ...foreignKeys(t, [{"name":"p_c4daecfeba06ffb7b6_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_8d31c9b3d3b83144d4_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_ea6b6574b6adcdff34_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_9d2490294a4157390e_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_0513f8c3efb77af0da_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_339afcb04f763926b5_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_271dd58b68cd3cbf2c_fk","columns":["data_space_id","study_id"],"target":"diagnostics.imaging_studies","targetColumns":["data_space_id","id"]},{"name":"p_7f465a1f5e3d4f0979_fk","columns":["data_space_id","evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_9d5ccfe2e742902b95_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_5a9085f7a1caeb3c61_fk","columns":["object_kind_version_id","object_kind"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]},{"name":"p_f7670f6d104aa30a34_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("diagnostics.study_objects", studyObjects);
