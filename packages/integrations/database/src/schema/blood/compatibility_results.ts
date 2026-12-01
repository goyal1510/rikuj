import { uuid, text, timestamp, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { bloodSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const compatibilityResults = bloodSchema.table("compatibility_results", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  tested_at: timestamp("tested_at", { withTimezone: true, precision: 6, mode: "string" }),
  recorded_result: text("recorded_result"),
  method_context: text("method_context"),
  request_id: uuid("request_id").notNull(),
  component_id: uuid("component_id").notNull(),
  evidence_version_id: uuid("evidence_version_id").notNull(),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_cab2701e0611450c04_ck", columns: [t.id] }),
  uniqueIndex("p_8a0aa35546c4a153e1_ix").on(t.public_id),
  uniqueIndex("p_7ce7bca2f23d9fcb2d_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_1a3d899b57df4baa70_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_13033c7e15c7275f66_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_f30668ee1baaf90f8a_ix").on(t.record_reference_id),
  index("p_be5579d2225141cda5_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_d5a76a3a5d798d3a8c_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_a0e9fd0450d5f6e307_ix").on(t.data_space_id, t.request_id, t.id),
  index("p_f698373cbeb628587d_ix").on(t.data_space_id, t.component_id, t.id),
  index("p_b7f532653cde866c6a_ix").on(t.data_space_id, t.evidence_version_id, t.id),
  index("p_17d20167f2c5e231c5_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_6715c7ef8c659b3236_ck", sql.raw("reference_kind_key = 'blood.compatibility_results'")),
  check("p_a94ad212f0f9c89143_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_b7eefd31504b726c90_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_29f6c9251a428e5e76_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_b3b023c83e377bed0c_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_594ef79729b5fdb907_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_38debab1ee0d40c46d_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_84c3b3bb76925c9c95_ck", sql.raw("\"tested_at\" IS NULL OR isfinite(\"tested_at\")")),
  check("p_b3a7db4266b829a1c1_ck", sql.raw("\"recorded_result\" IS NULL OR btrim(\"recorded_result\") <> ''")),
  check("p_91c7bce35f99965c97_ck", sql.raw("\"method_context\" IS NULL OR btrim(\"method_context\") <> ''")),
  check("p_a9409ce6632d41760b_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_7b86bb85753ecde0f8_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_d9661ddbba23d9a8c2_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_fc258cd8eb9f16a523_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_05ab158d48972381bb_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_51957db0267cb17b9d_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_b3b57c9ce726c9b28c_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_c60d3ddffe4be7141d_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_d88859f982311ef286_fk","columns":["data_space_id","request_id"],"target":"blood.compatibility_requests","targetColumns":["data_space_id","id"]},{"name":"p_1bd702842e5763bbf4_fk","columns":["data_space_id","component_id"],"target":"blood.components","targetColumns":["data_space_id","id"]},{"name":"p_d49631bcb2d30a214f_fk","columns":["data_space_id","evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_635699c4b42aee6fce_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_46d46114777c760856_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("blood.compatibility_results", compatibilityResults);
