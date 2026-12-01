import { uuid, text, timestamp, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { hospitalSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const nursingAssignments = hospitalSchema.table("nursing_assignments", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  shift_label: text("shift_label"),
  assigned_from: timestamp("assigned_from", { withTimezone: true, precision: 6, mode: "string" }),
  assigned_until: timestamp("assigned_until", { withTimezone: true, precision: 6, mode: "string" }),
  accepted_at: timestamp("accepted_at", { withTimezone: true, precision: 6, mode: "string" }),
  cover_context: text("cover_context"),
  stay_id: uuid("stay_id").notNull(),
  assignment_id: uuid("assignment_id").notNull(),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_17d274f9e0471281f7_ck", columns: [t.id] }),
  uniqueIndex("p_c1bf1a72cd6b9a8b5c_ix").on(t.public_id),
  uniqueIndex("p_18cce2ef20b201e3af_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_73c95a4b093d581cce_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_1585db9c0720299d28_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_55f0e65beb96e58434_ix").on(t.record_reference_id),
  index("p_30f6297802dcaec0e6_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_5aa4aec7dc03b5e096_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_accb794459f48bacc7_ix").on(t.data_space_id, t.stay_id, t.id),
  index("p_e2112cbdae66db0786_ix").on(t.data_space_id, t.assignment_id, t.id),
  index("p_43de76aab0beaf92e7_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_1761a4e135ca9f2370_ck", sql.raw("reference_kind_key = 'hospital.nursing_assignments'")),
  check("p_8a33ac37f11735a3b0_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_7931bea58ab30c7420_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_452025e9d7a8707616_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_d9b7cd6b39bb51c091_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_206f6de23137e34249_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_e334f39084a8c08da6_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_8938facdedd45242c7_ck", sql.raw("\"shift_label\" IS NULL OR btrim(\"shift_label\") <> ''")),
  check("p_b611d499b5794adf6a_ck", sql.raw("\"assigned_from\" IS NULL OR isfinite(\"assigned_from\")")),
  check("p_ef8ca0a611ffbb9337_ck", sql.raw("\"assigned_until\" IS NULL OR isfinite(\"assigned_until\")")),
  check("p_93b7d9595c327297ca_ck", sql.raw("\"accepted_at\" IS NULL OR isfinite(\"accepted_at\")")),
  check("p_75bc139598274725b7_ck", sql.raw("\"cover_context\" IS NULL OR btrim(\"cover_context\") <> ''")),
  check("p_7a825715de0b1cacd7_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_0e88b1674a0fb93d5d_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_ecf119bd682d354fff_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_1fee0cee7241db4a9a_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_dad7b07ad78633f24a_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_603256fd11b84e52ad_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_606a75631b2dadc664_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_1567a48517b9bf83f5_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_9f555c27937408317f_fk","columns":["data_space_id","stay_id"],"target":"clinical.inpatient_stays","targetColumns":["data_space_id","id"]},{"name":"p_ceee2887a32a2779a4_fk","columns":["data_space_id","assignment_id"],"target":"organisation.work_assignments","targetColumns":["data_space_id","id"]},{"name":"p_df93a420c287959325_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_4284404d9244de4c65_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("hospital.nursing_assignments", nursingAssignments);
