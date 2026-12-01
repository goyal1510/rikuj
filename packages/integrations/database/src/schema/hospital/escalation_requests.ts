import { uuid, text, timestamp, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { hospitalSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const escalationRequests = hospitalSchema.table("escalation_requests", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  requested_at: timestamp("requested_at", { withTimezone: true, precision: 6, mode: "string" }),
  requested_destination: text("requested_destination").notNull(),
  response_at: timestamp("response_at", { withTimezone: true, precision: 6, mode: "string" }),
  response_context: text("response_context"),
  contact_id: uuid("contact_id"),
  stay_id: uuid("stay_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_4f1b8dfac22e40230a_ck", columns: [t.id] }),
  uniqueIndex("p_9dc0498dda0825bb35_ix").on(t.public_id),
  uniqueIndex("p_dea709df6544e53654_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_34d9479d63c79d5d8a_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_5a367dcf5052558eac_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_7095c627657e140ead_ix").on(t.record_reference_id),
  index("p_0fc92f117c83d25a3d_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_69b1b7b2cfc4976e8b_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_484aa4765d0ccccf09_ix").on(t.data_space_id, t.contact_id, t.id).where(sql.raw("contact_id IS NOT NULL")),
  index("p_9319dbc1f7d80fdf60_ix").on(t.data_space_id, t.stay_id, t.id).where(sql.raw("stay_id IS NOT NULL")),
  index("p_9bb7e284b346d515c4_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_ec3115515fe7962181_ck", sql.raw("reference_kind_key = 'hospital.escalation_requests'")),
  check("p_1c4237e4ff21d76e85_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_1fb480c4ecc6c4f73e_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_ed4c751d9ddb8c6879_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_25b75aec7b963b796c_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_97f8cfbef463d322f9_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_1740b5aad820cb3855_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_c464c7664c5e5d9500_ck", sql.raw("\"requested_at\" IS NULL OR isfinite(\"requested_at\")")),
  check("p_9642af9c0ee21b476b_ck", sql.raw("\"requested_destination\" IS NULL OR btrim(\"requested_destination\") <> ''")),
  check("p_fa9dd32a370e96aeac_ck", sql.raw("\"response_at\" IS NULL OR isfinite(\"response_at\")")),
  check("p_b511a453789228bfe6_ck", sql.raw("\"response_context\" IS NULL OR btrim(\"response_context\") <> ''")),
  check("p_e1a5aec9a5e456068e_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_4d97c0acb0532819f8_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_dfba01ea8a2b7f90d3_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_6850dc351bebbdd1ba_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_ea4714d447f0107fd0_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_c5ee58a378bf31be8d_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_de63238e72b71f2a3f_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_e32e3ed477624d786f_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_311cd8899a57389946_fk","columns":["data_space_id","contact_id"],"target":"clinical.clinical_contacts","targetColumns":["data_space_id","id"]},{"name":"p_f5e268cad7aed12c6f_fk","columns":["data_space_id","stay_id"],"target":"clinical.inpatient_stays","targetColumns":["data_space_id","id"]},{"name":"p_60c311b6cf528746a8_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_1a8a74dc0223dec56e_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("hospital.escalation_requests", escalationRequests);
