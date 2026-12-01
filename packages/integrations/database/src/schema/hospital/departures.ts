import { uuid, text, timestamp, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { hospitalSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const departures = hospitalSchema.table("departures", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  departed_at: timestamp("departed_at", { withTimezone: true, precision: 6, mode: "string" }),
  source_time_context: text("source_time_context"),
  departure_kind: text("departure_kind").notNull(),
  unresolved_work_note: text("unresolved_work_note"),
  stay_id: uuid("stay_id").notNull(),
  decision_id: uuid("decision_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  departure_kind_version_id: uuid("departure_kind_version_id").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_7742bfeb3e02a4f73d_ck", columns: [t.id] }),
  uniqueIndex("p_0e41f15927ee97cd7c_ix").on(t.public_id),
  uniqueIndex("p_78c6ff15757aba3f46_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_ea1bba71c77ae0d35a_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_10758d19bd87afc2a1_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_2a91ad758674955e33_ix").on(t.record_reference_id),
  index("p_c3c2679f5c7481b7d9_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_cf7552e0459186899c_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_2f056eee5fb55c425d_ix").on(t.data_space_id, t.stay_id, t.id),
  index("p_00d6f22de5450a94ba_ix").on(t.data_space_id, t.decision_id, t.id).where(sql.raw("decision_id IS NOT NULL")),
  index("p_3d2f8cf21526f733bc_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_7c7e887d5eaf6f3510_ck", sql.raw("reference_kind_key = 'hospital.departures'")),
  check("p_0ceba3bbdc18201403_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_246cefa07ab6e7621a_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_034997022bf94939de_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_506284339a8671e21c_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_f289b6bf437e6b5ebf_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_21748b82efb1746ca0_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_ec07116085d379a80d_ck", sql.raw("\"departed_at\" IS NULL OR isfinite(\"departed_at\")")),
  check("p_fd993a9fb5614a5553_ck", sql.raw("\"source_time_context\" IS NULL OR btrim(\"source_time_context\") <> ''")),
  check("p_d1ae5efd7c6ff56bd4_ck", sql.raw("\"departure_kind\" IS NULL OR btrim(\"departure_kind\") <> ''")),
  check("p_0469a1483329ba8497_ck", sql.raw("\"unresolved_work_note\" IS NULL OR btrim(\"unresolved_work_note\") <> ''")),
  check("p_a801a08802e7485883_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_2ccdc0d765c90fa416_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_bd5b8ed7de7f49ecad_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_eebe149f582bcb16a5_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_75e9f276c71b413945_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_d20daad499e97990a5_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_00219c68fd8e9bcf7a_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_607aee38806aced166_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_5219a8b4be6e3016d2_fk","columns":["data_space_id","stay_id"],"target":"clinical.inpatient_stays","targetColumns":["data_space_id","id"]},{"name":"p_0a5557059bd39474c7_fk","columns":["data_space_id","decision_id"],"target":"hospital.discharge_decisions","targetColumns":["data_space_id","id"]},{"name":"p_1bca3dc48fec7c32cd_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_7e46decd7ffef35c98_fk","columns":["departure_kind_version_id","departure_kind"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]},{"name":"p_6d786d748f4c1bf972_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("hospital.departures", departures);
