import { uuid, text, timestamp, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { patientSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns, bigintString } from "../common.ts";

export const particularChangeRequests = patientSchema.table("particular_change_requests", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  change_purpose: text("change_purpose").notNull(),
  supplied_value_summary: text("supplied_value_summary"),
  previous_revision: bigintString("previous_revision"),
  requested_at: timestamp("requested_at", { withTimezone: true, precision: 6, mode: "string" }),
  decision_note: text("decision_note"),
  patient_record_id: uuid("patient_record_id").notNull(),
  evidence_version_id: uuid("evidence_version_id"),
  authority_request_id: uuid("authority_request_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_f66d95dfa9f634776c_ck", columns: [t.id] }),
  uniqueIndex("p_6589c29932c15dd85c_ix").on(t.public_id),
  uniqueIndex("p_d739c275ab976423a1_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_dcc63b3d8917e67f78_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_075ec4c8bdf60a93f9_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_7d882388173c21c051_ix").on(t.record_reference_id),
  index("p_5828c16b253be9f83c_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_1afa3810986bbb1e34_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_a117743a1bbb23dfe3_ix").on(t.data_space_id, t.evidence_version_id, t.id).where(sql.raw("evidence_version_id IS NOT NULL")),
  index("p_00d333656d3587796e_ix").on(t.data_space_id, t.authority_request_id, t.id).where(sql.raw("authority_request_id IS NOT NULL")),
  index("p_9d70d2c72701c70000_ix").on(t.data_space_id, t.created_at, t.id),
  index("p_29d8f1e24bcd2a7735_ix").on(t.data_space_id, t.patient_record_id, t.created_at, t.id),
  check("p_923ae2d7905ef7ec1c_ck", sql.raw("reference_kind_key = 'patient.particular_change_requests'")),
  check("p_2f9b69276036eae456_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_c1511522649364d3d4_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_d86918d9499ad551db_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_f3d95fbf6e5ee34347_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_a7cf3ccd676f9184fd_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_0ac6a8298c9c15faf2_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_78e128d0e4d11c46ba_ck", sql.raw("\"change_purpose\" IS NULL OR btrim(\"change_purpose\") <> ''")),
  check("p_81d76b9cc49369eb50_ck", sql.raw("\"supplied_value_summary\" IS NULL OR btrim(\"supplied_value_summary\") <> ''")),
  check("p_333acaae4428ce90ed_ck", sql.raw("\"requested_at\" IS NULL OR isfinite(\"requested_at\")")),
  check("p_5822e5be32f39585f0_ck", sql.raw("\"decision_note\" IS NULL OR btrim(\"decision_note\") <> ''")),
  check("p_5070ae4fd6aa1db703_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_2b53b577c7fe4f174a_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_f88d210fec309516d6_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_b7661f08caa85eab34_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_a441c3d017d6b3f51b_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_738a0c0785a5ca7456_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_35232d5af4edc0ed74_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_bb9958fc2315a3cfa0_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_c037a46ccabd514de7_fk","columns":["data_space_id","patient_record_id"],"target":"patient.patient_records","targetColumns":["data_space_id","id"]},{"name":"p_031c94ff09d494e1cf_fk","columns":["data_space_id","evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_61f6de6869de946121_fk","columns":["data_space_id","authority_request_id"],"target":"iam.authority_requests","targetColumns":["data_space_id","id"]},{"name":"p_16fd553ee47ab15fc8_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_404896b23d50472b7b_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("patient.particular_change_requests", particularChangeRequests);
