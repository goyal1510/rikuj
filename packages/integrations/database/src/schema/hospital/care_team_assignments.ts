import { uuid, text, timestamp, date, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { hospitalSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const careTeamAssignments = hospitalSchema.table("care_team_assignments", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  assignment_purpose: text("assignment_purpose").notNull(),
  accepted_at: timestamp("accepted_at", { withTimezone: true, precision: 6, mode: "string" }),
  effective_from: date("effective_from", { mode: "string" }),
  effective_until: date("effective_until", { mode: "string" }),
  stay_id: uuid("stay_id").notNull(),
  work_assignment_id: uuid("work_assignment_id").notNull(),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_73cf60af36a8abe917_ck", columns: [t.id] }),
  uniqueIndex("p_639fba900e5cc0062a_ix").on(t.public_id),
  uniqueIndex("p_b67426835502a31293_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_2850a55838b3993495_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_568e42ea868502bec2_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_4c823477256c22f6b1_ix").on(t.record_reference_id),
  index("p_71ff2d25bd5c73cbf8_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_0ff59e6c800db7ae63_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_2ef898d4ad34854658_ix").on(t.data_space_id, t.stay_id, t.id),
  index("p_447fcd162c0f334d01_ix").on(t.data_space_id, t.work_assignment_id, t.id),
  index("p_44d2211438a25407c5_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_e3ff54f7fec8b770f5_ck", sql.raw("reference_kind_key = 'hospital.care_team_assignments'")),
  check("p_b8beb22d47f392d7d3_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_a39bd4e5581e9150b8_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_165e3cbdc6ab8e966f_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_9ccb1182181829d931_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_b8044d236b09aadcc3_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_278150314cb6f06546_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_9a444b9bbd1a3f2c48_ck", sql.raw("\"assignment_purpose\" IS NULL OR btrim(\"assignment_purpose\") <> ''")),
  check("p_dc6fd2229451185064_ck", sql.raw("\"accepted_at\" IS NULL OR isfinite(\"accepted_at\")")),
  check("p_1d0893cc36b5fb4af4_ck", sql.raw("\"effective_from\" IS NULL OR isfinite(\"effective_from\")")),
  check("p_b95ec0379ee7c1fda1_ck", sql.raw("\"effective_until\" IS NULL OR isfinite(\"effective_until\")")),
  check("p_4a7a2d1db170e43624_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_b166308b8fb61539fe_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  check("p_d10f08c84b318349b4_ck", sql.raw("\"effective_until\" IS NULL OR \"effective_from\" IS NULL OR \"effective_until\" > \"effective_from\"")),
  ...foreignKeys(t, [{"name":"p_027296368282acc2cf_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_6966c7ff6d9dbf2716_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_1e45b19cfa6733732a_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_e0dcc94970b052953a_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_48e2d98d6ee230b53e_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_76f6deb39511859ab7_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_ccfb89828a00db2d7f_fk","columns":["data_space_id","stay_id"],"target":"clinical.inpatient_stays","targetColumns":["data_space_id","id"]},{"name":"p_e49dd9f0653d60edbc_fk","columns":["data_space_id","work_assignment_id"],"target":"organisation.work_assignments","targetColumns":["data_space_id","id"]},{"name":"p_7f9c95cae823dd314a_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_7cd5d4673d64a53eca_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("hospital.care_team_assignments", careTeamAssignments);
