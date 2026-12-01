import { uuid, text, timestamp, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { supplySchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const sterileSetCycles = supplySchema.table("sterile_set_cycles", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  received_at: timestamp("received_at", { withTimezone: true, precision: 6, mode: "string" }),
  released_at: timestamp("released_at", { withTimezone: true, precision: 6, mode: "string" }),
  exception_context: text("exception_context"),
  set_id: uuid("set_id").notNull(),
  cycle_id: uuid("cycle_id").notNull(),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_ec1803c351918a5ad7_ck", columns: [t.id] }),
  uniqueIndex("p_b02f7ca33281976ae2_ix").on(t.public_id),
  uniqueIndex("p_7a82eceeb51adf1b0f_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_3f26b15dfe7ee15497_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_240712a1a9c35531b5_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_d91d7b5ea83df1088e_ix").on(t.record_reference_id),
  index("p_b3ece36364efd429e2_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_d036405e52f158495d_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_a56f69cadb82b09aaa_ix").on(t.data_space_id, t.set_id, t.id),
  index("p_a9a499c951c9cdf1f5_ix").on(t.data_space_id, t.cycle_id, t.id),
  index("p_e5a03892dacfbf3dc1_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_068583881d44c1eada_ck", sql.raw("reference_kind_key = 'supply.sterile_set_cycles'")),
  check("p_a6b50f6b59d1a3a454_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_6851ec32743321dbd3_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_877a709ea3371cff25_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_66a06db6f147aad718_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_dbeac23fa64abc4aaa_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_d0e6296b90e551c9a5_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_a5e5122d4703e80486_ck", sql.raw("\"received_at\" IS NULL OR isfinite(\"received_at\")")),
  check("p_78f0fff0667ec75787_ck", sql.raw("\"released_at\" IS NULL OR isfinite(\"released_at\")")),
  check("p_4edb6586e720f09c0f_ck", sql.raw("\"exception_context\" IS NULL OR btrim(\"exception_context\") <> ''")),
  check("p_a6db5ad92ad289a2d5_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_058e93926aa20429b6_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_03490e739e3b7d045c_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_1d1339fc0e4000a9be_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_a1988ee17119287b29_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_5d3f0fd184170fc014_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_aab8f2e8e8cdc8476c_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_c39da59e760b20d183_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_a39c4f8a2b6392b341_fk","columns":["data_space_id","set_id"],"target":"supply.sterile_sets","targetColumns":["data_space_id","id"]},{"name":"p_5e89dec62d6538b5c5_fk","columns":["data_space_id","cycle_id"],"target":"supply.sterilisation_cycles","targetColumns":["data_space_id","id"]},{"name":"p_bdd8bca219266c2ed0_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_34c59c6cffc854ec1c_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("supply.sterile_set_cycles", sterileSetCycles);
