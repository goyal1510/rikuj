import { uuid, text, timestamp, numeric, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { applicationsSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const softwareAdoptionRecords = applicationsSchema.table("software_adoption_records", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  record_kind: text("record_kind").notNull(),
  observed_at: timestamp("observed_at", { withTimezone: true, precision: 6, mode: "string" }),
  scope_context: text("scope_context").notNull(),
  expected_control_total: numeric("expected_control_total", { precision: 24, scale: 8 }),
  actual_control_total: numeric("actual_control_total", { precision: 24, scale: 8 }),
  unresolved_context: text("unresolved_context"),
  account_id: uuid("account_id").notNull(),
  evidence_version_id: uuid("evidence_version_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_kind_version_id: uuid("record_kind_version_id").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_68894d4fb48f4dfae0_ck", columns: [t.id] }),
  uniqueIndex("p_6870eeb6a13a4d8de0_ix").on(t.public_id),
  uniqueIndex("p_55d82ba719cba4da84_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_4d6a765b9eda316baf_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_a43672175e9e959cce_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_3d363e42b9e44bc588_ix").on(t.record_reference_id),
  index("p_c1e10b5a9bd88ec660_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_b68eba5e19ea69602c_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_404f09b382f5888730_ix").on(t.data_space_id, t.account_id, t.id),
  index("p_efbb285af0bd218060_ix").on(t.data_space_id, t.evidence_version_id, t.id).where(sql.raw("evidence_version_id IS NOT NULL")),
  index("p_9616342fb141db2f99_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_f16f54837721b21e0e_ck", sql.raw("reference_kind_key = 'applications.software_adoption_records'")),
  check("p_389853d94d94191b49_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_f1a4a9dff9c6690d52_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_005b0c8b160e1747e5_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_f404f80b763ea71dcc_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_e66387a0a241194b14_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_fefa9e821712e7e6fe_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_8c036db363a7ebc92e_ck", sql.raw("\"record_kind\" IS NULL OR btrim(\"record_kind\") <> ''")),
  check("p_e4c655c48d5ae86c89_ck", sql.raw("\"observed_at\" IS NULL OR isfinite(\"observed_at\")")),
  check("p_ebc7a810c620a2a6b4_ck", sql.raw("\"scope_context\" IS NULL OR btrim(\"scope_context\") <> ''")),
  check("p_89145417c0024e4acc_ck", sql.raw("\"expected_control_total\" IS NULL OR \"expected_control_total\" NOT IN ('NaN'::numeric, 'Infinity'::numeric, '-Infinity'::numeric)")),
  check("p_f7fa465877245bdfae_ck", sql.raw("\"actual_control_total\" IS NULL OR \"actual_control_total\" NOT IN ('NaN'::numeric, 'Infinity'::numeric, '-Infinity'::numeric)")),
  check("p_918c8f8338a584168c_ck", sql.raw("\"unresolved_context\" IS NULL OR btrim(\"unresolved_context\") <> ''")),
  check("p_5b54caf815ec2edfed_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_29823dcb80c7aeb7bd_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_85edda5a825d8d804a_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_77b139ebea43de132c_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_1ca6a3a5275db3cc86_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_dfc23c27d5ca276bf1_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_0774f1b550a1a96898_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_b027b0fa8412006c58_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_abb3753edb22fbeddb_fk","columns":["data_space_id","account_id"],"target":"commercial.customer_accounts","targetColumns":["data_space_id","id"]},{"name":"p_e8e21afa5ad161d53a_fk","columns":["data_space_id","evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_db111a72da6b327930_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_bd1ab09f41ed7f2be3_fk","columns":["record_kind_version_id","record_kind"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]},{"name":"p_b9ceb0c928a31a5d35_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("applications.software_adoption_records", softwareAdoptionRecords);
