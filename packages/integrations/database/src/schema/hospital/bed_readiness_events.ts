import { uuid, text, timestamp, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { hospitalSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const bedReadinessEvents = hospitalSchema.table("bed_readiness_events", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  event_kind: text("event_kind").notNull(),
  occurred_at: timestamp("occurred_at", { withTimezone: true, precision: 6, mode: "string" }),
  check_result: text("check_result"),
  limiting_resource_context: text("limiting_resource_context"),
  bed_position_id: uuid("bed_position_id").notNull(),
  support_request_id: uuid("support_request_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  event_kind_version_id: uuid("event_kind_version_id").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_945a722cf08155536f_ck", columns: [t.id] }),
  uniqueIndex("p_98bcc3c99a2907026d_ix").on(t.public_id),
  uniqueIndex("p_917553f3d3d1732f49_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_48724fbd5da98cf3c7_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_56ecce3c3bc2815a7b_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_edebc867b91e179320_ix").on(t.record_reference_id),
  index("p_3d804e0a3064339c48_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_01289e5924caf987f2_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_8bd6daf2c9577e7f0f_ix").on(t.data_space_id, t.bed_position_id, t.id),
  index("p_9930ba4733dbddc1d6_ix").on(t.data_space_id, t.support_request_id, t.id).where(sql.raw("support_request_id IS NOT NULL")),
  index("p_69f2704fb4e1ef5876_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_4b99338d252f2393a0_ck", sql.raw("reference_kind_key = 'hospital.bed_readiness_events'")),
  check("p_3bd41e00d105b463a6_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_4e63b9f68900dd0af5_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_fc557f343b249aa561_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_643483a0d1f148a04e_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_0dff78ce807d32ec99_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_50de5bd98411a66564_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_95e3c0179882a85e6d_ck", sql.raw("\"event_kind\" IS NULL OR btrim(\"event_kind\") <> ''")),
  check("p_d1c6a8b2ac486336ea_ck", sql.raw("\"occurred_at\" IS NULL OR isfinite(\"occurred_at\")")),
  check("p_f3fbed104ba7f9175e_ck", sql.raw("\"check_result\" IS NULL OR btrim(\"check_result\") <> ''")),
  check("p_2769d8cd3272e632fe_ck", sql.raw("\"limiting_resource_context\" IS NULL OR btrim(\"limiting_resource_context\") <> ''")),
  check("p_97d400e7cbb8824f99_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_aeb54bfb249429f90f_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_94dd62d9d6acbb36ae_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_f5f681af4075a8676c_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_1ae7f9193ca1e1c570_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_01b08d222a2efaaeed_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_d24601779bf4a6e008_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_64558454ca2b52a372_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_b14a82136a19e5f0a9_fk","columns":["data_space_id","bed_position_id"],"target":"hospital.bed_positions","targetColumns":["data_space_id","id"]},{"name":"p_3d3177a6ff48a0836e_fk","columns":["data_space_id","support_request_id"],"target":"support.service_requests","targetColumns":["data_space_id","id"]},{"name":"p_ab682928f50be31411_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_c4670f26df47752cb7_fk","columns":["event_kind_version_id","event_kind"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]},{"name":"p_0b9795618566d3d53f_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("hospital.bed_readiness_events", bedReadinessEvents);
