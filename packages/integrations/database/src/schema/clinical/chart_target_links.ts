import { uuid, text, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { clinicalSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const chartTargetLinks = clinicalSchema.table("chart_target_links", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  source_target_label: text("source_target_label"),
  finding_context: text("finding_context"),
  chart_id: uuid("chart_id").notNull(),
  target_id: uuid("target_id").notNull(),
  finding_id: uuid("finding_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
}, t => [
  primaryKey({ name: "p_8509021043479a9181_ck", columns: [t.id] }),
  uniqueIndex("p_bd2c83049cd90a3700_ix").on(t.public_id),
  uniqueIndex("p_2f2a97733b791a85bc_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_6840b11dd8980b93ca_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_60437e87ef3098b033_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_2091fd0ff67a50589e_ix").on(t.record_reference_id),
  index("p_37c5f56b6451467c36_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_0d49d117c9f7b2853a_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_15c502bccabbb976da_ix").on(t.data_space_id, t.target_id, t.id),
  index("p_ae27ef6a93e2b218ee_ix").on(t.data_space_id, t.finding_id, t.id).where(sql.raw("finding_id IS NOT NULL")),
  index("p_71d84d04b31554e479_ix").on(t.data_space_id, t.created_at, t.id),
  uniqueIndex("p_f73ba16e2e4c8177ec_ix").on(t.data_space_id, t.chart_id, t.target_id),
  check("p_86c9203e46cbb9037f_ck", sql.raw("reference_kind_key = 'clinical.chart_target_links'")),
  check("p_e387717910274c27c9_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_5524b3213488683b93_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_dae00984adf014a9a5_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_97a8968b3c1c662a69_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_7193008b0e2c3b58c2_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_6745ca815e15a7c28b_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_81574c6fda3c10c3cf_ck", sql.raw("\"source_target_label\" IS NULL OR btrim(\"source_target_label\") <> ''")),
  check("p_eb002d9d82860c3edb_ck", sql.raw("\"finding_context\" IS NULL OR btrim(\"finding_context\") <> ''")),
  check("p_b07bbe04affa9674b1_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  ...foreignKeys(t, [{"name":"p_d2e1f33bb28b2c32bf_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_c35c3153cbc364b8b8_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_31ed475aef684693ef_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_5c9c1fb007b2c41900_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_4ed3480868e36b42b9_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_eec5b17ad68252ad74_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_3137aa5513259165b4_fk","columns":["data_space_id","chart_id"],"target":"clinical.anatomical_charts","targetColumns":["data_space_id","id"]},{"name":"p_cf905ca2130562bf73_fk","columns":["data_space_id","target_id"],"target":"clinical.anatomical_targets","targetColumns":["data_space_id","id"]},{"name":"p_a792d966e90f12b27e_fk","columns":["data_space_id","finding_id"],"target":"clinical.findings","targetColumns":["data_space_id","id"]},{"name":"p_cda9ee3e3a3d3132be_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_a637979dccdb9f4c70_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("clinical.chart_target_links", chartTargetLinks);
