import { uuid, text, timestamp, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { workforceSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const applications = workforceSchema.table("applications", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  received_at: timestamp("received_at", { withTimezone: true, precision: 6, mode: "string" }),
  recruitment_channel: text("recruitment_channel"),
  candidate_context: text("candidate_context"),
  recorded_stage: text("recorded_stage"),
  position_id: uuid("position_id").notNull(),
  person_id: uuid("person_id").notNull(),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_b2f64e5240700f0ab3_ck", columns: [t.id] }),
  uniqueIndex("p_db2370b9076bde93fb_ix").on(t.public_id),
  uniqueIndex("p_1cd1be60f4981238cd_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_03106229ea171713e7_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_aa7e9557340da1d911_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_8dcfc176f9fc8f497d_ix").on(t.record_reference_id),
  index("p_de35a322bf3581e594_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_f6290c855c3aa5a3a7_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_7410b71b3cb973c0bb_ix").on(t.data_space_id, t.position_id, t.id),
  index("p_54c5be1b32dd87bea4_ix").on(t.data_space_id, t.person_id, t.id),
  index("p_b06e71951c203ea1e5_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_275a2466a8b3b403c9_ck", sql.raw("reference_kind_key = 'workforce.applications'")),
  check("p_23a8d3c8adc62ccd1e_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_56a04cfd679980c6e3_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_9ed9bfd28b4ed800c9_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_70533cdee89eb805c5_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_2aa3028a634dc2a8e0_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_b5b7e44fa39e87d29d_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_d6b9d7016ec1738a5d_ck", sql.raw("\"received_at\" IS NULL OR isfinite(\"received_at\")")),
  check("p_9766f27014615c8cd2_ck", sql.raw("\"recruitment_channel\" IS NULL OR btrim(\"recruitment_channel\") <> ''")),
  check("p_879ccb723957628c84_ck", sql.raw("\"candidate_context\" IS NULL OR btrim(\"candidate_context\") <> ''")),
  check("p_1dd30ec2097bc1d7d1_ck", sql.raw("\"recorded_stage\" IS NULL OR btrim(\"recorded_stage\") <> ''")),
  check("p_bc889536b246c9e821_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_2b6e0ed7a75d38473c_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_6fcc95852ff9bbb4f2_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_9afbdbedc3a9e62203_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_bcb927991d21d0e3a7_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_369535ffe1aa0b4a1a_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_6122c76dc3dfa53eff_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_bb3a8547ff6e9a8859_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_0ec76bf3fbd4ef8495_fk","columns":["data_space_id","position_id"],"target":"workforce.positions","targetColumns":["data_space_id","id"]},{"name":"p_7f8d87a607ba9c99d8_fk","columns":["data_space_id","person_id"],"target":"identity.persons","targetColumns":["data_space_id","id"]},{"name":"p_824082559b730d9a17_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_7e5c02cdfd9066e800_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("workforce.applications", applications);
