import { uuid, text, date, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { patientSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const identifierAssociations = patientSchema.table("identifier_associations", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  association_purpose: text("association_purpose").notNull(),
  issuer_context: text("issuer_context"),
  confidence_context: text("confidence_context"),
  effective_from: date("effective_from", { mode: "string" }),
  effective_until: date("effective_until", { mode: "string" }),
  patient_record_id: uuid("patient_record_id").notNull(),
  issuer_identifier_id: uuid("issuer_identifier_id").notNull(),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_b4f6e179b29797b020_ck", columns: [t.id] }),
  uniqueIndex("p_eb0257ebbab9b85851_ix").on(t.public_id),
  uniqueIndex("p_1a389276f4eb4d28d0_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_524a9e02230db59f58_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_3c025014f10e6889ce_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_a43b67cc44be056e8f_ix").on(t.record_reference_id),
  index("p_3e88e3adb8a0f595b1_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_a7de9e59b6ad9acc2a_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_77d0ef0961ded94046_ix").on(t.data_space_id, t.issuer_identifier_id, t.id),
  index("p_f1213f9c0a77be13e4_ix").on(t.data_space_id, t.created_at, t.id),
  index("p_8a1e10d33ab1e0784f_ix").on(t.data_space_id, t.patient_record_id, t.created_at, t.id),
  check("p_652d6f74dbfeba1660_ck", sql.raw("reference_kind_key = 'patient.identifier_associations'")),
  check("p_f37f196ba2a1df04f9_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_f334920b318c011aff_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_fde842818e460279a2_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_7e4d0cb39c37c006ad_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_2d0027172604a53a46_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_1b639759a47b89fa13_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_41efe000b0738b5d6e_ck", sql.raw("\"association_purpose\" IS NULL OR btrim(\"association_purpose\") <> ''")),
  check("p_752c9a64dba1c0db7d_ck", sql.raw("\"issuer_context\" IS NULL OR btrim(\"issuer_context\") <> ''")),
  check("p_9fae2512ff87f3a8e8_ck", sql.raw("\"confidence_context\" IS NULL OR btrim(\"confidence_context\") <> ''")),
  check("p_1ac79d1282e0a10f43_ck", sql.raw("\"effective_from\" IS NULL OR isfinite(\"effective_from\")")),
  check("p_83da5fbabfc38ef616_ck", sql.raw("\"effective_until\" IS NULL OR isfinite(\"effective_until\")")),
  check("p_9cdca984af3562cb21_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_d699e983cb1ced2840_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  check("p_52367032c3b69fd3a7_ck", sql.raw("\"effective_until\" IS NULL OR \"effective_from\" IS NULL OR \"effective_until\" > \"effective_from\"")),
  ...foreignKeys(t, [{"name":"p_84d4cb422bcc36e645_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_902eab14bdb977d532_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_6cc43e0165bc70e0f8_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_382429cb40e6efdfea_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_151ab7024d49da4abe_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_2df846d8dd724207c8_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_311d89a5192aeb5651_fk","columns":["data_space_id","patient_record_id"],"target":"patient.patient_records","targetColumns":["data_space_id","id"]},{"name":"p_531d8e0977276d795b_fk","columns":["data_space_id","issuer_identifier_id"],"target":"identity.issuer_identifiers","targetColumns":["data_space_id","id"]},{"name":"p_8e0531c745e509ad9f_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_42bee966c33b50ae26_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("patient.identifier_associations", identifierAssociations);
