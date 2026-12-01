import { uuid, text, timestamp, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { hospitalSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const admissionRequests = hospitalSchema.table("admission_requests", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  requested_at: timestamp("requested_at", { withTimezone: true, precision: 6, mode: "string" }),
  route_context: text("route_context"),
  recommended_service: text("recommended_service"),
  requested_start: text("requested_start"),
  source_reference: text("source_reference"),
  patient_record_id: uuid("patient_record_id").notNull(),
  contact_id: uuid("contact_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_31a5322282503f8cd5_ck", columns: [t.id] }),
  uniqueIndex("p_ede7fb6d1f2655a5a8_ix").on(t.public_id),
  uniqueIndex("p_a1a32463e84e0c09d6_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_c29be10c78bd6028e7_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_123b8c66bdc167ecab_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_dc35c312c34b39aac9_ix").on(t.record_reference_id),
  index("p_2d78ce7681fda7da0f_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_f6643a3e4acaf08759_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_950a4b80a41bbee66d_ix").on(t.data_space_id, t.contact_id, t.id).where(sql.raw("contact_id IS NOT NULL")),
  index("p_3d95e688da4bf0d109_ix").on(t.data_space_id, t.created_at, t.id),
  index("p_c8c851b809ca9bd33f_ix").on(t.data_space_id, t.patient_record_id, t.created_at, t.id),
  check("p_49094728b19d705e27_ck", sql.raw("reference_kind_key = 'hospital.admission_requests'")),
  check("p_766e2d8f759fce32ae_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_fe17f2f2c157cec810_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_a0d34613bbf8d3518a_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_9706a90860f3b4200c_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_eaaccf04a9ed75cbb8_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_092398b12585221d80_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_35a6d45ef9b6b8e2bd_ck", sql.raw("\"requested_at\" IS NULL OR isfinite(\"requested_at\")")),
  check("p_4fb06bd00ca4a42b95_ck", sql.raw("\"route_context\" IS NULL OR btrim(\"route_context\") <> ''")),
  check("p_fe515ec36dc43e17ef_ck", sql.raw("\"recommended_service\" IS NULL OR btrim(\"recommended_service\") <> ''")),
  check("p_b3a50081fd1dfc1483_ck", sql.raw("\"requested_start\" IS NULL OR btrim(\"requested_start\") <> ''")),
  check("p_2fdc861a26fdbdecc8_ck", sql.raw("\"source_reference\" IS NULL OR btrim(\"source_reference\") <> ''")),
  check("p_affc3fb0e436e8466a_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_8d34c19f7f0c562648_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_057060568807f1dba8_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_5d0e452895e2f4c886_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_65515de588e778f117_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_1da8f25e22faa0fd31_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_b332120a0746f822ed_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_f5a4d81d186016e867_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_81c0174de7dc7115f1_fk","columns":["data_space_id","patient_record_id"],"target":"patient.patient_records","targetColumns":["data_space_id","id"]},{"name":"p_9a0686a7c95960ea0a_fk","columns":["data_space_id","contact_id"],"target":"clinical.clinical_contacts","targetColumns":["data_space_id","id"]},{"name":"p_f21da4763f27234963_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_967d936d33ec964bbf_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("hospital.admission_requests", admissionRequests);
