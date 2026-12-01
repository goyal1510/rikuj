import { uuid, text, timestamp, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { hospitalSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const bodyCustodyEvents = hospitalSchema.table("body_custody_events", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  event_kind: text("event_kind").notNull(),
  occurred_at: timestamp("occurred_at", { withTimezone: true, precision: 6, mode: "string" }),
  from_custodian: text("from_custodian"),
  to_custodian: text("to_custodian"),
  authority_basis: text("authority_basis"),
  death_record_id: uuid("death_record_id").notNull(),
  evidence_version_id: uuid("evidence_version_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  event_kind_version_id: uuid("event_kind_version_id").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_a99d259b5f0fb3520b_ck", columns: [t.id] }),
  uniqueIndex("p_69edfeeef7f59a3504_ix").on(t.public_id),
  uniqueIndex("p_9bf1ded4479159cb76_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_1948bf745e16160171_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_ae1240f676aab26688_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_450b162d8f55a45250_ix").on(t.record_reference_id),
  index("p_4dd99c1c6d126fe7b2_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_a9399d88c2203bdf43_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_eb731ed394417a0833_ix").on(t.data_space_id, t.death_record_id, t.id),
  index("p_24ade5d8f52e15e448_ix").on(t.data_space_id, t.evidence_version_id, t.id).where(sql.raw("evidence_version_id IS NOT NULL")),
  index("p_628ebfa5d07ba92bc1_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_eeb81a5e51f7354fd9_ck", sql.raw("reference_kind_key = 'hospital.body_custody_events'")),
  check("p_86aaf550c8ab18b483_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_5b7dd3090cf00b7dc7_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_54ab130152762c3170_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_47ac7d7fd73850836f_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_0f4593924244bad8b8_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_4d61c6facb034837e8_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_6013c41997aafd076a_ck", sql.raw("\"event_kind\" IS NULL OR btrim(\"event_kind\") <> ''")),
  check("p_6aed2701f85f3d4c17_ck", sql.raw("\"occurred_at\" IS NULL OR isfinite(\"occurred_at\")")),
  check("p_6c34770768078a6b20_ck", sql.raw("\"from_custodian\" IS NULL OR btrim(\"from_custodian\") <> ''")),
  check("p_250d6d50812a8fa8a0_ck", sql.raw("\"to_custodian\" IS NULL OR btrim(\"to_custodian\") <> ''")),
  check("p_7224a669aaa74d44fd_ck", sql.raw("\"authority_basis\" IS NULL OR btrim(\"authority_basis\") <> ''")),
  check("p_f46c4664505c0abe97_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_173115228d0f8d2958_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_369691f585fd2a01ff_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_796bc39c33f367d7ac_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_c796f46e30ff5d443f_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_aff847d3e4bc0b3ac9_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_9d56d76a62da4ea9d0_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_344718aa0fe8bc57e1_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_62304f26681122c8fa_fk","columns":["data_space_id","death_record_id"],"target":"hospital.death_records","targetColumns":["data_space_id","id"]},{"name":"p_ccc27733a54f516623_fk","columns":["data_space_id","evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_54f3694a4fa2a3e3cc_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_558829ba501020138e_fk","columns":["event_kind_version_id","event_kind"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]},{"name":"p_3512507350732c90dd_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("hospital.body_custody_events", bodyCustodyEvents);
