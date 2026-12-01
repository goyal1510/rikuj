import { uuid, text, timestamp, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { applicationsSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const publicEnquiries = applicationsSchema.table("public_enquiries", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  received_at: timestamp("received_at", { withTimezone: true, precision: 6, mode: "string" }),
  enquiry_purpose: text("enquiry_purpose").notNull(),
  sender_context: text("sender_context").notNull(),
  contact_preference: text("contact_preference"),
  response_context: text("response_context"),
  facility_id: uuid("facility_id").notNull(),
  conversation_id: uuid("conversation_id"),
  appointment_request_id: uuid("appointment_request_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_96c2d679499e78f1c3_ck", columns: [t.id] }),
  uniqueIndex("p_6f385161963b2866f4_ix").on(t.public_id),
  uniqueIndex("p_c17e8c8f1f60a26eed_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_435aab221afbdf0462_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_8ca84827753309a550_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_462608aa28b99996b6_ix").on(t.record_reference_id),
  index("p_83971f3e3e502a0e15_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_bd8eb0c156a9c52049_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_ab1aa0e2c28ae672f9_ix").on(t.data_space_id, t.facility_id, t.id),
  index("p_29fddba8d9bb063845_ix").on(t.data_space_id, t.conversation_id, t.id).where(sql.raw("conversation_id IS NOT NULL")),
  index("p_af36157d0ccc9ab90b_ix").on(t.data_space_id, t.appointment_request_id, t.id).where(sql.raw("appointment_request_id IS NOT NULL")),
  index("p_5ae129d6ca3c9914af_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_7a9a2f35b04c5a6fa7_ck", sql.raw("reference_kind_key = 'applications.public_enquiries'")),
  check("p_75518bf1567d0af81d_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_fcf1b91cf8feae7376_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_423e69abef1e5a98b3_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_6015e46cafc9791ae9_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_2f218df9b6617f5c3a_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_f9c7a86def765f9827_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_16fe2750858a335301_ck", sql.raw("\"received_at\" IS NULL OR isfinite(\"received_at\")")),
  check("p_c067215d5f148fdb39_ck", sql.raw("\"enquiry_purpose\" IS NULL OR btrim(\"enquiry_purpose\") <> ''")),
  check("p_7abc049ba44a2e53f4_ck", sql.raw("\"sender_context\" IS NULL OR btrim(\"sender_context\") <> ''")),
  check("p_52ce7663e00bec989c_ck", sql.raw("\"contact_preference\" IS NULL OR btrim(\"contact_preference\") <> ''")),
  check("p_f86c82a2d47227701f_ck", sql.raw("\"response_context\" IS NULL OR btrim(\"response_context\") <> ''")),
  check("p_a45e94de1d9caaeedf_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_4b94cea9db55eeab31_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_26a21efa8c78b1e055_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_eba1565b4dd3986d3c_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_42819b0401840d0fe8_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_8e55eff607ba1fe0ef_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_5a91aaf8a3db59f77b_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_c7e0e445907cb04ff6_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_33810da0e334be1b72_fk","columns":["data_space_id","facility_id"],"target":"organisation.facilities","targetColumns":["data_space_id","id"]},{"name":"p_a104828742167f0572_fk","columns":["data_space_id","conversation_id"],"target":"coordination.conversations","targetColumns":["data_space_id","id"]},{"name":"p_cf0cd86ea7df4782ab_fk","columns":["data_space_id","appointment_request_id"],"target":"scheduling.appointment_requests","targetColumns":["data_space_id","id"]},{"name":"p_3944d195479d3f1407_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_542b18aad39ab7d89a_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("applications.public_enquiries", publicEnquiries);
