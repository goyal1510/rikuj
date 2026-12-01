import { uuid, text, timestamp, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { recordsSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const recordHolds = recordsSchema.table("record_holds", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  hold_purpose: text("hold_purpose").notNull(),
  imposed_at: timestamp("imposed_at", { withTimezone: true, precision: 6, mode: "string" }).notNull(),
  released_at: timestamp("released_at", { withTimezone: true, precision: 6, mode: "string" }),
  basis_context: text("basis_context"),
  context_reference_id: uuid("context_reference_id").notNull(),
  evidence_version_id: uuid("evidence_version_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_0e170a577a42f155a9_ck", columns: [t.id] }),
  uniqueIndex("p_cfa3d40c3939b59c0d_ix").on(t.public_id),
  uniqueIndex("p_bf7efa83e13beacdcd_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_821c85eaa963b031c7_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_ab5ca0edfd6d154abb_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_d0fe252120e634b4df_ix").on(t.record_reference_id),
  index("p_1730b94c9151bf78af_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_1d5c6191d19a5f5ece_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_88ec8b0b11e525fbf9_ix").on(t.data_space_id, t.context_reference_id, t.id),
  index("p_037ab36033225c269c_ix").on(t.data_space_id, t.evidence_version_id, t.id).where(sql.raw("evidence_version_id IS NOT NULL")),
  index("p_51c9277dd9c5f58051_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_3c0e81a1ae34119ee4_ck", sql.raw("reference_kind_key = 'records.record_holds'")),
  check("p_813e7f64cd09af3473_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_f1a17c7ca04f7772b7_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_0dfc5f1174e13c39c3_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_a50c9e4541ce375fdf_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_0b49d17c7c2a563962_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_0a8a3638e2e9a04491_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_48864e6681983b7c68_ck", sql.raw("\"hold_purpose\" IS NULL OR btrim(\"hold_purpose\") <> ''")),
  check("p_004d2a9a37244ef4a3_ck", sql.raw("\"imposed_at\" IS NULL OR isfinite(\"imposed_at\")")),
  check("p_7b4bda8d88feca2fb3_ck", sql.raw("\"released_at\" IS NULL OR isfinite(\"released_at\")")),
  check("p_fa9bfd08495bdc7890_ck", sql.raw("\"basis_context\" IS NULL OR btrim(\"basis_context\") <> ''")),
  check("p_a8ddff62831955fec5_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_ffd2a678199acc0b74_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_6d66f02cf1f5fb286e_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_55b00a6bdfc7ce0cad_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_32034e2698322cb807_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_3ddcd7bce00aa9d551_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_7c5e98da25594c4df5_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_463cda5236a62e6bc7_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_44f313ca90b5a76a51_fk","columns":["context_reference_id"],"target":"platform.record_references","targetColumns":["id"]},{"name":"p_ff71b37ed424601787_fk","columns":["data_space_id","evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_43bd35a2c80b270919_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_ecae0e30249455c6b3_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("records.record_holds", recordHolds);
