import { uuid, text, timestamp, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { hospitalSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const dischargeSummaryVersions = hospitalSchema.table("discharge_summary_versions", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  authored_at: timestamp("authored_at", { withTimezone: true, precision: 6, mode: "string" }),
  signed_at: timestamp("signed_at", { withTimezone: true, precision: 6, mode: "string" }),
  summary_kind: text("summary_kind").notNull(),
  revision_reason: text("revision_reason"),
  stay_id: uuid("stay_id").notNull(),
  evidence_version_id: uuid("evidence_version_id").notNull(),
  previous_summary_id: uuid("previous_summary_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  summary_kind_version_id: uuid("summary_kind_version_id").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_124349312269385f5f_ck", columns: [t.id] }),
  uniqueIndex("p_681b513c58a531fe6e_ix").on(t.public_id),
  uniqueIndex("p_92fa135930098da307_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_7e698f0cff686f07bf_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_e7039c4ae47018526f_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_eb3a5573767bdd9b1d_ix").on(t.record_reference_id),
  index("p_96cdf5f1f70eb21b06_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_2fcba2441812b7f330_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_ff74827681dcad3785_ix").on(t.data_space_id, t.stay_id, t.id),
  index("p_123dfc1bba80dc4aae_ix").on(t.data_space_id, t.evidence_version_id, t.id),
  index("p_a89a135755b5595c6c_ix").on(t.data_space_id, t.previous_summary_id, t.id).where(sql.raw("previous_summary_id IS NOT NULL")),
  index("p_f13f5226ad4fe72816_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_16deee958261edc530_ck", sql.raw("reference_kind_key = 'hospital.discharge_summary_versions'")),
  check("p_bd80d65dd64ec19934_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_96dd178de89ff0e281_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_5d8a34325f47d7bfb9_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_47169daee4cbd13c38_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_51b4085a93618e10da_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_8287284b8133b7014a_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_088b4bdc967f03c755_ck", sql.raw("\"authored_at\" IS NULL OR isfinite(\"authored_at\")")),
  check("p_8400b95f95438316ff_ck", sql.raw("\"signed_at\" IS NULL OR isfinite(\"signed_at\")")),
  check("p_754625c3af8b2c40f6_ck", sql.raw("\"summary_kind\" IS NULL OR btrim(\"summary_kind\") <> ''")),
  check("p_c52cfbd96d0dba00cd_ck", sql.raw("\"revision_reason\" IS NULL OR btrim(\"revision_reason\") <> ''")),
  check("p_fb1119ea98faaec200_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_12694823811778a979_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_2cf9314355b7554699_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_7a8f60072b4efc7258_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_9214baa851fd8f9296_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_3935aa10c991c94f3b_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_1d2a30628e393c64d5_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_9dc35cfd6c15333363_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_282d5a074862cd8bd1_fk","columns":["data_space_id","stay_id"],"target":"clinical.inpatient_stays","targetColumns":["data_space_id","id"]},{"name":"p_e353c2f066d8278c1e_fk","columns":["data_space_id","evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_81fbe9512622321c02_fk","columns":["data_space_id","previous_summary_id"],"target":"hospital.discharge_summary_versions","targetColumns":["data_space_id","id"]},{"name":"p_c81fefc1db6890aa3d_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_7840aa50e7193ee4a8_fk","columns":["summary_kind_version_id","summary_kind"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]},{"name":"p_81f018465357170a75_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("hospital.discharge_summary_versions", dischargeSummaryVersions);
