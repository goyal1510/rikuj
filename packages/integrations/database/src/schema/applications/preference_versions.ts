import { uuid, text, jsonb, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { applicationsSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns, bigintString } from "../common.ts";

export const preferenceVersions = applicationsSchema.table("preference_versions", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  page_key: text("page_key").notNull(),
  preference_kind: text("preference_kind").notNull(),
  page_size: bigintString("page_size").notNull(),
  sort_context: jsonb("sort_context").$type<unknown>(),
  column_visibility: jsonb("column_visibility").$type<unknown>(),
  grouping_context: jsonb("grouping_context").$type<unknown>(),
  filter_context: jsonb("filter_context").$type<unknown>(),
  updated_context: text("updated_context"),
  actor_id: uuid("actor_id").notNull(),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  preference_kind_version_id: uuid("preference_kind_version_id").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
}, t => [
  primaryKey({ name: "p_a362564207b94cef7c_ck", columns: [t.id] }),
  uniqueIndex("p_2e1c5ccfb5adf82e31_ix").on(t.public_id),
  uniqueIndex("p_128e96888040170c29_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_656ff11c2643b05e48_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_a32c8985c76b07311b_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_5946c1627adfd3e8f5_ix").on(t.record_reference_id),
  index("p_e66361c21647ad6aa3_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_5f7b0eea2c4dd3d6c4_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_de3023b565f6e89c7c_ix").on(t.data_space_id, t.actor_id, t.id),
  index("p_5de3e7a5421510cd03_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_ec5480dc77a8d3f7ab_ck", sql.raw("reference_kind_key = 'applications.preference_versions'")),
  check("p_6f8f9bfccf521b93a8_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_9fbbdd532e770ec01e_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_ff566c314a6396a882_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_24fb9854badf47367c_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_a34fd370096d3bc070_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_5c756ee5fc08d83d26_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_16dda585f300c0ad4b_ck", sql.raw("\"page_key\" IS NULL OR btrim(\"page_key\") <> ''")),
  check("p_94d6299ad4182c4516_ck", sql.raw("\"preference_kind\" IS NULL OR btrim(\"preference_kind\") <> ''")),
  check("p_b6193b14d7ca345ebb_ck", sql.raw("\"updated_context\" IS NULL OR btrim(\"updated_context\") <> ''")),
  check("p_6b1a3c9deebf15e3b2_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  ...foreignKeys(t, [{"name":"p_f985a9e97dee73496b_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_7d91b1add7991af267_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_29dedd331f7a450173_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_660c1f646ec97ddcaa_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_233fa293978fbb706e_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_c4a4473f29024ab43e_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_d3150d98e9660a22d5_fk","columns":["actor_id"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_bb08ffbf771e244cff_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_40d00cca9bcfe6efb0_fk","columns":["preference_kind_version_id","preference_kind"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]},{"name":"p_acf31757c7859c91cc_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("applications.preference_versions", preferenceVersions);
