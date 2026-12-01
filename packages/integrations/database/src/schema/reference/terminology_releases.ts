import { uuid, text, date, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { referenceSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns, bytea } from "../common.ts";

export const terminologyReleases = referenceSchema.table("terminology_releases", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  system_uri: text("system_uri").notNull(),
  publisher: text("publisher").notNull(),
  release_label: text("release_label").notNull(),
  released_on: date("released_on", { mode: "string" }),
  effective_from: date("effective_from", { mode: "string" }),
  effective_until: date("effective_until", { mode: "string" }),
  licence_basis: text("licence_basis").notNull(),
  import_digest: bytea("import_digest").notNull(),
  evidence_version_id: uuid("evidence_version_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_02ffece792d031be43_ck", columns: [t.id] }),
  uniqueIndex("p_88bded67fc824d6130_ix").on(t.public_id),
  uniqueIndex("p_d4f3a2763894004c7c_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_828d8e8f46aaa28e0d_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_adcc304ba6107f7b58_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_803e632af1edf12d0e_ix").on(t.record_reference_id),
  index("p_652a9a53690dddc5c3_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_4782b6bf78b907e3e4_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_ef9721ba3d3bc66eae_ix").on(t.data_space_id, t.evidence_version_id, t.id).where(sql.raw("evidence_version_id IS NOT NULL")),
  index("p_5a0202663c0713b021_ix").on(t.data_space_id, t.created_at, t.id),
  uniqueIndex("p_c235745bf2c3041396_ix").on(t.data_space_id, t.system_uri, t.release_label),
  check("p_0caa7063536270d3df_ck", sql.raw("reference_kind_key = 'reference.terminology_releases'")),
  check("p_22b311113c0f1e6601_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_460bb390dd48720efd_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_562b2ec77d08aa3679_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_a9f66b304ae6af98ce_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_1e004ff33bc94ba57c_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_2967b595947c322807_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_385954d83c60c327d5_ck", sql.raw("\"system_uri\" IS NULL OR btrim(\"system_uri\") <> ''")),
  check("p_141614b778b9ecd25d_ck", sql.raw("\"publisher\" IS NULL OR btrim(\"publisher\") <> ''")),
  check("p_7af79c74d3d370f7d6_ck", sql.raw("\"release_label\" IS NULL OR btrim(\"release_label\") <> ''")),
  check("p_b4da311980cf437b97_ck", sql.raw("\"released_on\" IS NULL OR isfinite(\"released_on\")")),
  check("p_a174f5187cc867627d_ck", sql.raw("\"effective_from\" IS NULL OR isfinite(\"effective_from\")")),
  check("p_ebbddef3473e81d1b5_ck", sql.raw("\"effective_until\" IS NULL OR isfinite(\"effective_until\")")),
  check("p_2d82e53294dab612a8_ck", sql.raw("\"licence_basis\" IS NULL OR btrim(\"licence_basis\") <> ''")),
  check("p_a8fa4a5c53551eb954_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_ddb67f5a24cdc781a7_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  check("p_1d2811fd11357b17e6_ck", sql.raw("\"effective_until\" IS NULL OR \"effective_from\" IS NULL OR \"effective_until\" > \"effective_from\"")),
  ...foreignKeys(t, [{"name":"p_caa38eca1b5062679c_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_3c999966fd38e63700_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_e0b91fe9a69c7c0539_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_7dbd1bea6171abc654_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_ceb3467f4d4cecb256_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_53962cd88a61a0faad_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_dfb74779088125c44d_fk","columns":["data_space_id","evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_e5e594418c05305107_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_a877b56d75c73ce08a_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("reference.terminology_releases", terminologyReleases);
