import { uuid, text, jsonb, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { applicationsSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const savedViews = applicationsSchema.table("saved_views", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  view_name: text("view_name").notNull(),
  page_key: text("page_key").notNull(),
  filter_definition: jsonb("filter_definition").$type<unknown>().notNull(),
  owner_kind: text("owner_kind").notNull(),
  sharing_scope: text("sharing_scope").notNull(),
  version_label: text("version_label"),
  actor_id: uuid("actor_id").notNull(),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  owner_kind_version_id: uuid("owner_kind_version_id").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
}, t => [
  primaryKey({ name: "p_de5fa0540849c6f7ec_ck", columns: [t.id] }),
  uniqueIndex("p_02140f6d626ae22c1b_ix").on(t.public_id),
  uniqueIndex("p_d6c108433b3692c084_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_ee7cf997e141094950_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_bc5810ce64528acabd_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_7e4c4fee685ccfac7d_ix").on(t.record_reference_id),
  index("p_b6475ca2315760ab2d_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_a1cca3db4994734bf7_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_1ac6b42b05a4078b4f_ix").on(t.data_space_id, t.actor_id, t.id),
  index("p_4fad5c974ceaaa0328_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_3b8258f4f265884f56_ck", sql.raw("reference_kind_key = 'applications.saved_views'")),
  check("p_c3aa9d94e858f82500_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_dca20e2f2e5bd8c1a2_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_ad52d8bb770fbfc28d_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_55eb73f7dce61493bf_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_35a7911d4e16d77ab0_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_a594ea21a0121bb330_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_de9d186ffa28c4c1b0_ck", sql.raw("\"view_name\" IS NULL OR btrim(\"view_name\") <> ''")),
  check("p_dbb78567642d713d2c_ck", sql.raw("\"page_key\" IS NULL OR btrim(\"page_key\") <> ''")),
  check("p_56ffa55505b0b3bc96_ck", sql.raw("\"owner_kind\" IS NULL OR btrim(\"owner_kind\") <> ''")),
  check("p_dc2e2702fe07993056_ck", sql.raw("\"sharing_scope\" IS NULL OR btrim(\"sharing_scope\") <> ''")),
  check("p_0627d70890decdbdef_ck", sql.raw("\"version_label\" IS NULL OR btrim(\"version_label\") <> ''")),
  check("p_ff47aa36170ecea91d_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  ...foreignKeys(t, [{"name":"p_f6d45a95dfc0d304d4_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_a24edc316f5c08cc15_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_ba497a4770fc7854c6_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_c2f41477a688d91759_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_ebfa872a9909dc9551_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_500d4c8ebb5b3cad0b_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_fb770544ed577d692f_fk","columns":["actor_id"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_bac3f048fa9513579d_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_71c2d95a26b0cf2ba4_fk","columns":["owner_kind_version_id","owner_kind"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]},{"name":"p_3fb589be75a5976c82_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("applications.saved_views", savedViews);
