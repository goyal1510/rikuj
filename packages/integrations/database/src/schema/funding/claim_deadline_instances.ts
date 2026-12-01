import { uuid, text, timestamp, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { fundingSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const claimDeadlineInstances = fundingSchema.table("claim_deadline_instances", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  deadline_kind: text("deadline_kind").notNull(),
  basis_event_at: timestamp("basis_event_at", { withTimezone: true, precision: 6, mode: "string" }),
  due_at: timestamp("due_at", { withTimezone: true, precision: 6, mode: "string" }).notNull(),
  time_zone: text("time_zone").notNull(),
  computation_context: text("computation_context").notNull(),
  disputed_basis: text("disputed_basis"),
  case_id: uuid("case_id").notNull(),
  requirement_id: uuid("requirement_id").notNull(),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  deadline_kind_version_id: uuid("deadline_kind_version_id").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_19a48db35d87740c7e_ck", columns: [t.id] }),
  uniqueIndex("p_ab18ee01e9e5fee520_ix").on(t.public_id),
  uniqueIndex("p_f17e704291846741af_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_3132b0483334202ef7_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_4a62333e402b4054e4_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_84e74dddc51e4004c7_ix").on(t.record_reference_id),
  index("p_006d33d3f8a401e48a_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_09d92377fb560c6d85_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_404507d2b310e90231_ix").on(t.data_space_id, t.case_id, t.id),
  index("p_6897ee35e333441b45_ix").on(t.data_space_id, t.requirement_id, t.id),
  index("p_bdfd55a0d9362a85aa_ix").on(t.data_space_id, t.created_at, t.id),
  index("p_b9364d5c5be09a7c5c_ix").on(t.data_space_id, t.due_at, t.id),
  check("p_e41524e6cbe6210c7c_ck", sql.raw("reference_kind_key = 'funding.claim_deadline_instances'")),
  check("p_d37db4d3e8ad91ea85_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_d8c1263ba24b3c6e24_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_327d4193a5ffbc5b9d_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_6a43890a1d7d34a425_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_03c034fd5c2f67d329_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_771c01a69382cc06f8_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_fb5f9b61705a10d55e_ck", sql.raw("\"deadline_kind\" IS NULL OR btrim(\"deadline_kind\") <> ''")),
  check("p_0a289d47a4e0d468aa_ck", sql.raw("\"basis_event_at\" IS NULL OR isfinite(\"basis_event_at\")")),
  check("p_89cbb4ceaeb3ed3f01_ck", sql.raw("\"due_at\" IS NULL OR isfinite(\"due_at\")")),
  check("p_cc9c42d24dc92d02b8_ck", sql.raw("\"time_zone\" IS NULL OR btrim(\"time_zone\") <> ''")),
  check("p_ab1be7464183f3ab0a_ck", sql.raw("\"computation_context\" IS NULL OR btrim(\"computation_context\") <> ''")),
  check("p_4efc7069ca25bcfaad_ck", sql.raw("\"disputed_basis\" IS NULL OR btrim(\"disputed_basis\") <> ''")),
  check("p_73e1980bf80e1f719a_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_1114c5c85e7bd50b0c_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_3029455d3775ec13e3_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_b44dab1f72e6037dc0_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_0a4522a81bf10e6d24_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_10110cae9d207019ca_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_3554bdec1d73fa02d3_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_0db1adca814076862a_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_397a76626670bcbcb5_fk","columns":["data_space_id","case_id"],"target":"funding.claim_cases","targetColumns":["data_space_id","id"]},{"name":"p_02cacf97c0d15acd00_fk","columns":["data_space_id","requirement_id"],"target":"funding.route_requirements","targetColumns":["data_space_id","id"]},{"name":"p_508fb0e821342fbc34_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_b7b7494ccdf673f247_fk","columns":["deadline_kind_version_id","deadline_kind"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]},{"name":"p_d3e40c2f6f93062fc4_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("funding.claim_deadline_instances", claimDeadlineInstances);
