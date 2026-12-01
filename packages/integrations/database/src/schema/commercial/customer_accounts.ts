import { uuid, text, date, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { commercialSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const customerAccounts = commercialSchema.table("customer_accounts", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  account_name: text("account_name").notNull(),
  commercial_state: text("commercial_state").notNull(),
  opened_on: date("opened_on", { mode: "string" }),
  closed_on: date("closed_on", { mode: "string" }),
  contracting_party_id: uuid("contracting_party_id").notNull(),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  commercial_state_version_id: uuid("commercial_state_version_id").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_a97672b17f08cb45db_ck", columns: [t.id] }),
  uniqueIndex("p_345a3ea8d7226a95e3_ix").on(t.public_id),
  uniqueIndex("p_538cff24e7de66dd7d_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_3389e6d0cb80a69103_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_9bfef67e415666be62_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_dd65263b984299cad9_ix").on(t.record_reference_id),
  index("p_3042ced7fdb4317345_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_af93cf55b39b748693_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_2652eb8366af2d72e9_ix").on(t.data_space_id, t.contracting_party_id, t.id),
  index("p_0513ad6424bf6226eb_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_07f6b8ae79ecd9a12c_ck", sql.raw("reference_kind_key = 'commercial.customer_accounts'")),
  check("p_041050830e1e364634_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_7711271f0ae94e87fa_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_6cc969c49b77996f86_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_1e620702066b3cc176_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_402d72096318628052_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_7c8f8899c1b90c2567_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_683be426b5fba5e6c7_ck", sql.raw("\"account_name\" IS NULL OR btrim(\"account_name\") <> ''")),
  check("p_6b2df371dee7ff556f_ck", sql.raw("\"commercial_state\" IS NULL OR btrim(\"commercial_state\") <> ''")),
  check("p_3a374f85f992d4b7eb_ck", sql.raw("\"opened_on\" IS NULL OR isfinite(\"opened_on\")")),
  check("p_0336296aeb0d9efafa_ck", sql.raw("\"closed_on\" IS NULL OR isfinite(\"closed_on\")")),
  check("p_db3dcc651437dd8c5b_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_cb5242b63e50dd2f7c_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_f22891410bba13ba35_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_2774a7f54d64f3b825_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_d58d266adaa78e0a9a_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_d2f31700f45964ae04_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_e3e3639c634d7a9aa9_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_7f61d4a9de27a6548d_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_01690985b4e93bc06b_fk","columns":["data_space_id","contracting_party_id"],"target":"organisation.parties","targetColumns":["data_space_id","id"]},{"name":"p_a4789ca4a33204b314_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_8d6def8d6668520a05_fk","columns":["commercial_state_version_id","commercial_state"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]},{"name":"p_f89a08b4cb72f44b4f_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("commercial.customer_accounts", customerAccounts);
