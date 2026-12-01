import { uuid, text, date, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { commercialSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const agreementServices = commercialSchema.table("agreement_services", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  service_scope: text("service_scope").notNull(),
  effective_from: date("effective_from", { mode: "string" }),
  effective_until: date("effective_until", { mode: "string" }),
  handling_responsibility: text("handling_responsibility"),
  source_of_truth_note: text("source_of_truth_note"),
  agreement_version_id: uuid("agreement_version_id").notNull(),
  facility_id: uuid("facility_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_9e62f8a7848b066f99_ck", columns: [t.id] }),
  uniqueIndex("p_a22554f00f62cbdf2c_ix").on(t.public_id),
  uniqueIndex("p_88cacd3d22f98d4d61_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_401f8eb34339df8fc8_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_982a51cbafb7448f30_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_dd8b9d387f3b038a74_ix").on(t.record_reference_id),
  index("p_979f5f7d46392f6408_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_4b2e5a785594db7cf1_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_e0af2ead4f5c598daa_ix").on(t.data_space_id, t.agreement_version_id, t.id),
  index("p_c37daba148810f5365_ix").on(t.data_space_id, t.facility_id, t.id).where(sql.raw("facility_id IS NOT NULL")),
  index("p_47fbd337f8c25b8cff_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_445b3512ae69fbf4c5_ck", sql.raw("reference_kind_key = 'commercial.agreement_services'")),
  check("p_6647ee44c144c7137b_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_39471ca2b66ae10554_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_11c535cc0d3084bc18_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_af224da58d3dc4b013_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_7a87b032d5bae69904_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_6bf881f13d18514ee5_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_fdc055144432fe1c31_ck", sql.raw("\"service_scope\" IS NULL OR btrim(\"service_scope\") <> ''")),
  check("p_07011c2c45b8e72b43_ck", sql.raw("\"effective_from\" IS NULL OR isfinite(\"effective_from\")")),
  check("p_1d294e85c9cdd34b14_ck", sql.raw("\"effective_until\" IS NULL OR isfinite(\"effective_until\")")),
  check("p_aa52aabb8748d860d3_ck", sql.raw("\"handling_responsibility\" IS NULL OR btrim(\"handling_responsibility\") <> ''")),
  check("p_4793719393fb2990ca_ck", sql.raw("\"source_of_truth_note\" IS NULL OR btrim(\"source_of_truth_note\") <> ''")),
  check("p_23b3cc635951e593d6_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_f1be4e178978589d6a_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  check("p_748b9573f771ccb658_ck", sql.raw("\"effective_until\" IS NULL OR \"effective_from\" IS NULL OR \"effective_until\" > \"effective_from\"")),
  ...foreignKeys(t, [{"name":"p_a243f3979141716f87_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_ef35d03651bd217cd9_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_069ead3ea7409ffd30_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_bbe3bf8c38d438dda1_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_b21eedaaf125059f0f_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_d3201bc683277c9717_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_49b2df89d235657839_fk","columns":["data_space_id","agreement_version_id"],"target":"commercial.agreement_versions","targetColumns":["data_space_id","id"]},{"name":"p_8d0c99e6332fa9b400_fk","columns":["data_space_id","facility_id"],"target":"organisation.facilities","targetColumns":["data_space_id","id"]},{"name":"p_eabcf4f444c25ce4ff_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_f561cebd19af9e2178_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("commercial.agreement_services", agreementServices);
