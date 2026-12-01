import { uuid, text, timestamp, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { diagnosticsSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const runTestItems = diagnosticsSchema.table("run_test_items", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  processed_at: timestamp("processed_at", { withTimezone: true, precision: 6, mode: "string" }),
  exception_context: text("exception_context"),
  repeat_reason: text("repeat_reason"),
  run_id: uuid("run_id").notNull(),
  test_item_id: uuid("test_item_id").notNull(),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_bf43a51ff4b0702c3d_ck", columns: [t.id] }),
  uniqueIndex("p_2d67ee6fdfd86e3a21_ix").on(t.public_id),
  uniqueIndex("p_ef3bdd4a02adf3caf9_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_364bf74aae2e6f34d5_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_3a50580dc34d993c1c_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_35e87e881598b08470_ix").on(t.record_reference_id),
  index("p_3a3a8e6d14a766126c_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_bf9615792a7fb8ac6d_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_c784de4069c67a680c_ix").on(t.data_space_id, t.run_id, t.id),
  index("p_aae0f29d75defd10c7_ix").on(t.data_space_id, t.test_item_id, t.id),
  index("p_11d2bd5f04db093866_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_b00c7838f6f94f897b_ck", sql.raw("reference_kind_key = 'diagnostics.run_test_items'")),
  check("p_e871de96ba94b6164e_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_e7d0f926b3886af34e_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_11448804828c645e9b_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_6d65868f8feaedb0ac_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_fc139a441ec5c2fbf9_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_0d16829bbf447bdb03_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_3350daebdca6d43a7e_ck", sql.raw("\"processed_at\" IS NULL OR isfinite(\"processed_at\")")),
  check("p_273da6cc86ecaea80d_ck", sql.raw("\"exception_context\" IS NULL OR btrim(\"exception_context\") <> ''")),
  check("p_214b7f2901f675cc94_ck", sql.raw("\"repeat_reason\" IS NULL OR btrim(\"repeat_reason\") <> ''")),
  check("p_db6f907a4c9cae584e_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_020b9e9ca94bad3016_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_71a1953435aa6c48f1_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_887ed6efd5d9bc5cc5_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_d0ff9b87af16a13947_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_835208ebd0479e0e71_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_d27d6a65cbf85278fa_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_9013cdb0cd4430267e_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_289167dd382150b373_fk","columns":["data_space_id","run_id"],"target":"diagnostics.analysis_runs","targetColumns":["data_space_id","id"]},{"name":"p_3fd8ae0f3c15fab40b_fk","columns":["data_space_id","test_item_id"],"target":"diagnostics.lab_test_items","targetColumns":["data_space_id","id"]},{"name":"p_bdd915bf86c7db07d5_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_0ecb5f4fcba2abac7c_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("diagnostics.run_test_items", runTestItems);
