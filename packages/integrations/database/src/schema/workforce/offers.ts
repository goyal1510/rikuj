import { uuid, text, timestamp, date, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { workforceSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const offers = workforceSchema.table("offers", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  offered_at: timestamp("offered_at", { withTimezone: true, precision: 6, mode: "string" }),
  accepted_at: timestamp("accepted_at", { withTimezone: true, precision: 6, mode: "string" }),
  intended_joining_on: date("intended_joining_on", { mode: "string" }),
  terms_context: text("terms_context").notNull(),
  application_id: uuid("application_id").notNull(),
  evidence_version_id: uuid("evidence_version_id"),
  engagement_id: uuid("engagement_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_2c56ce2e4c8290b937_ck", columns: [t.id] }),
  uniqueIndex("p_dca7962be8c677c7f1_ix").on(t.public_id),
  uniqueIndex("p_f4082a7562564962f6_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_7187d890495bfa7220_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_aac11f777105f3395c_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_43b2be1341440c1715_ix").on(t.record_reference_id),
  index("p_97e996feb5eeb1bac3_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_2afaaddc41641b71e6_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_5346ca7d2fb60e4eae_ix").on(t.data_space_id, t.application_id, t.id),
  index("p_8c929930e8fdd87772_ix").on(t.data_space_id, t.evidence_version_id, t.id).where(sql.raw("evidence_version_id IS NOT NULL")),
  index("p_e6bc7333bd4ceda0f3_ix").on(t.data_space_id, t.engagement_id, t.id).where(sql.raw("engagement_id IS NOT NULL")),
  index("p_8c605302e36b8f1222_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_6680e13c6688d2050a_ck", sql.raw("reference_kind_key = 'workforce.offers'")),
  check("p_f5f96c9a420b4b3ed4_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_9a7c60f80ee5b771ab_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_431b6e3ddbae32d41d_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_b8bd1fbcd2cba8fdfa_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_3f46674594f6d669fd_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_f3a466bac53ca21786_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_f047a5c16628ceed4b_ck", sql.raw("\"offered_at\" IS NULL OR isfinite(\"offered_at\")")),
  check("p_57f14496273e7c95ad_ck", sql.raw("\"accepted_at\" IS NULL OR isfinite(\"accepted_at\")")),
  check("p_dfeab7a37ec42ddef3_ck", sql.raw("\"intended_joining_on\" IS NULL OR isfinite(\"intended_joining_on\")")),
  check("p_f2369c2d695a206640_ck", sql.raw("\"terms_context\" IS NULL OR btrim(\"terms_context\") <> ''")),
  check("p_e11fc1501352b6c37b_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_3776081775583b280c_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_d4e4ede65f9c16cf5a_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_3d48c2d108818d4af9_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_00304ba6ac6c08c23e_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_fad220bf5113e7cda0_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_c5a570604ea7fbfed8_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_cb5c7ea53311040ccb_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_2a060fff7be7f07783_fk","columns":["data_space_id","application_id"],"target":"workforce.applications","targetColumns":["data_space_id","id"]},{"name":"p_fa0574f6dc9f9cd253_fk","columns":["data_space_id","evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_4d1f0393bbe4423456_fk","columns":["data_space_id","engagement_id"],"target":"organisation.work_engagements","targetColumns":["data_space_id","id"]},{"name":"p_3fba1183f34e91ed8e_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_85bd02f5074941c3de_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("workforce.offers", offers);
