import { uuid, text, date, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { clinicalSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const planIntentReplacementLinks = clinicalSchema.table("plan_intent_replacement_links", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  source_issuer_party_id: uuid("source_issuer_party_id"),
  source_author_label: text("source_author_label"),
  new_intent_id: uuid("new_intent_id").notNull(),
  prior_intent_id: uuid("prior_intent_id").notNull(),
  association_basis: text("association_basis").notNull(),
  decision_evidence_version_id: uuid("decision_evidence_version_id"),
  replacement_scope: text("replacement_scope").notNull(),
  decision_on: date("decision_on", { mode: "string" }),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_3e1b83f2dce9af3b93_ck", columns: [t.id] }),
  uniqueIndex("p_50fd9307fba0bcef87_ix").on(t.public_id),
  uniqueIndex("p_4cbe04512144509b6c_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_5a212c4d71230e899a_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_857f9a55f14e889c52_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_c427c7bb29edf90919_ix").on(t.record_reference_id),
  index("p_b1cc92684919ead2e3_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_0a4d01d68b1ca47684_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_3bda9b6c7d9be541b9_ix").on(t.data_space_id, t.source_issuer_party_id, t.id).where(sql.raw("source_issuer_party_id IS NOT NULL")),
  index("p_64af1f7cf4f8f30f23_ix").on(t.data_space_id, t.new_intent_id, t.id),
  index("p_5c152f04ced70feaf9_ix").on(t.data_space_id, t.prior_intent_id, t.id),
  index("p_3223358a5dded2ca90_ix").on(t.data_space_id, t.decision_evidence_version_id, t.id).where(sql.raw("decision_evidence_version_id IS NOT NULL")),
  index("p_236f8134db64b616e9_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_db5494d10a41e9390f_ck", sql.raw("reference_kind_key = 'clinical.plan_intent_replacement_links'")),
  check("p_f6cb1059748fec5a56_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_415b9839940551535a_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_fc7dd7231fdf5be3b5_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_bee436235eba7f8016_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_26ce169cda25991361_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_6ac3dd6b454cd8f066_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_061eee044587bbb9d5_ck", sql.raw("\"source_author_label\" IS NULL OR btrim(\"source_author_label\") <> ''")),
  check("p_2d00a623115dee80a0_ck", sql.raw("\"association_basis\" IS NULL OR btrim(\"association_basis\") <> ''")),
  check("p_dce0da3b32e449f61e_ck", sql.raw("\"replacement_scope\" IS NULL OR btrim(\"replacement_scope\") <> ''")),
  check("p_1dc2d12d0b01ad7db6_ck", sql.raw("\"decision_on\" IS NULL OR isfinite(\"decision_on\")")),
  check("p_1d2be4e5cb8960ae11_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_afd1627dfd092692c1_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_902aa3a4619748f60d_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_e01404beed68606260_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_63d2f2cc444eae466b_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_4dd85c01db205c814d_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_7d9f6b3b234e267038_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_7873564f5250f0366a_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_1572eeb2b3b63d3d00_fk","columns":["data_space_id","source_issuer_party_id"],"target":"organisation.parties","targetColumns":["data_space_id","id"]},{"name":"p_57e54b10ce564c8019_fk","columns":["data_space_id","new_intent_id"],"target":"clinical.plan_item_intents","targetColumns":["data_space_id","id"]},{"name":"p_22539219c4e1495b45_fk","columns":["data_space_id","prior_intent_id"],"target":"clinical.plan_item_intents","targetColumns":["data_space_id","id"]},{"name":"p_afb26dd9b069942427_fk","columns":["data_space_id","decision_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_b820c439b5164753b8_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_ec03da7660b5fe1159_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("clinical.plan_intent_replacement_links", planIntentReplacementLinks);
