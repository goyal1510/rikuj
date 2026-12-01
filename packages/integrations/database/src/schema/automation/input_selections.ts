import { uuid, text, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { automationSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns, bytea } from "../common.ts";

export const inputSelections = automationSchema.table("input_selections", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  selected_portion: text("selected_portion").notNull(),
  purpose_basis: text("purpose_basis").notNull(),
  input_digest: bytea("input_digest").notNull(),
  run_id: uuid("run_id").notNull(),
  evidence_version_id: uuid("evidence_version_id"),
  knowledge_version_id: uuid("knowledge_version_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
}, t => [
  primaryKey({ name: "p_ab6e3bdd1e3a4560b2_ck", columns: [t.id] }),
  uniqueIndex("p_5fcf7c434df1fc8456_ix").on(t.public_id),
  uniqueIndex("p_f96670207b273fc4ed_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_ee800a4b6d044bf077_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_47221c4188dc401971_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_668001804b83bc8089_ix").on(t.record_reference_id),
  index("p_0ec05ca53ca9243690_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_dd239d0c3af50ed90c_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_0e7b09e0b6858f6e85_ix").on(t.data_space_id, t.run_id, t.id),
  index("p_e2316ae2e0d8c79016_ix").on(t.data_space_id, t.evidence_version_id, t.id).where(sql.raw("evidence_version_id IS NOT NULL")),
  index("p_1d3319e0f8e4b12b25_ix").on(t.data_space_id, t.knowledge_version_id, t.id).where(sql.raw("knowledge_version_id IS NOT NULL")),
  index("p_9231d2b0e959fd17c5_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_26d9a72b9988e66988_ck", sql.raw("reference_kind_key = 'automation.input_selections'")),
  check("p_ceec29c6a52bff4048_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_41ae5fbbcb286b5fd1_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_3aee733d105f1340c0_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_2b8f908b626a754955_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_b217f4901a89365001_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_13b0ec059672e09184_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_257d826f8beec81e38_ck", sql.raw("\"selected_portion\" IS NULL OR btrim(\"selected_portion\") <> ''")),
  check("p_da44460e107bf88fbf_ck", sql.raw("\"purpose_basis\" IS NULL OR btrim(\"purpose_basis\") <> ''")),
  check("p_baf80f15bcd43686e9_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  ...foreignKeys(t, [{"name":"p_86cee7ee9030b71681_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_f80d2b4e37e957ba13_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_0fce1feebc3197b0ff_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_57b512fe3784823710_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_8b6bfb2fb22062a94c_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_71570abf6c0dd157eb_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_910f3699154fe2a7ef_fk","columns":["data_space_id","run_id"],"target":"automation.runs","targetColumns":["data_space_id","id"]},{"name":"p_7ce572df85d1883d84_fk","columns":["data_space_id","evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_b68700d799092c4701_fk","columns":["data_space_id","knowledge_version_id"],"target":"automation.knowledge_versions","targetColumns":["data_space_id","id"]},{"name":"p_74f866593b132ceb8a_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_07a436a718de83ccc8_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("automation.input_selections", inputSelections);
