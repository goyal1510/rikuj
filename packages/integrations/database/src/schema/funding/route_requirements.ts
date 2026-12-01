import { uuid, text, date, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { fundingSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const routeRequirements = fundingSchema.table("route_requirements", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  requirement_kind: text("requirement_kind").notNull(),
  effective_from: date("effective_from", { mode: "string" }),
  effective_until: date("effective_until", { mode: "string" }),
  timing_basis: text("timing_basis").notNull(),
  source_deadline_text: text("source_deadline_text"),
  applicability_scope: text("applicability_scope").notNull(),
  plan_version_id: uuid("plan_version_id").notNull(),
  evidence_version_id: uuid("evidence_version_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  requirement_kind_version_id: uuid("requirement_kind_version_id").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_6da6b3d51c3a0bf37a_ck", columns: [t.id] }),
  uniqueIndex("p_d533a14440babe621d_ix").on(t.public_id),
  uniqueIndex("p_d62b5ec9cdd9969869_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_274a09c3d7adbba8d0_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_07ed6c782287419e51_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_32697bd577f91212a0_ix").on(t.record_reference_id),
  index("p_7397fda135b572985b_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_3277216a330c478908_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_7b2165b505498c6f1e_ix").on(t.data_space_id, t.plan_version_id, t.id),
  index("p_90bdaa91940602fa09_ix").on(t.data_space_id, t.evidence_version_id, t.id).where(sql.raw("evidence_version_id IS NOT NULL")),
  index("p_a8f64dcb639fc24a45_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_748c73e7cf49fd53a8_ck", sql.raw("reference_kind_key = 'funding.route_requirements'")),
  check("p_b96f6e18ce0402869e_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_f88a754ad080380820_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_fd748b4a803bc39182_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_c41373c9cd3f3ec09d_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_06d80d6767b3a63661_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_bc7312027e5197e2b9_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_a5d2431321cd9764db_ck", sql.raw("\"requirement_kind\" IS NULL OR btrim(\"requirement_kind\") <> ''")),
  check("p_ac70c3271093cfc8ea_ck", sql.raw("\"effective_from\" IS NULL OR isfinite(\"effective_from\")")),
  check("p_a6f2cffd70d075dcbc_ck", sql.raw("\"effective_until\" IS NULL OR isfinite(\"effective_until\")")),
  check("p_14d09f097da08d8a29_ck", sql.raw("\"timing_basis\" IS NULL OR btrim(\"timing_basis\") <> ''")),
  check("p_02b3bb50a93bccc307_ck", sql.raw("\"source_deadline_text\" IS NULL OR btrim(\"source_deadline_text\") <> ''")),
  check("p_1956553d2f31da3831_ck", sql.raw("\"applicability_scope\" IS NULL OR btrim(\"applicability_scope\") <> ''")),
  check("p_f1fb76994a198c75b1_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_b7a9f29cc8c771e5ad_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  check("p_d3cb84dd2933681116_ck", sql.raw("\"effective_until\" IS NULL OR \"effective_from\" IS NULL OR \"effective_until\" > \"effective_from\"")),
  ...foreignKeys(t, [{"name":"p_7bd7974f75cdca5a2d_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_e3b149d47fc5674a63_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_332d63170f0ea7cdb8_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_2cb9b5599eb896a4b3_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_9b58db1a2b80be7117_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_7f0927fbb09d58e061_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_f2075323c8b1acd93e_fk","columns":["data_space_id","plan_version_id"],"target":"funding.plan_versions","targetColumns":["data_space_id","id"]},{"name":"p_129daf1174f365a6e8_fk","columns":["data_space_id","evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_c7deec8963b31d130b_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_cd5f32c5e325579777_fk","columns":["requirement_kind_version_id","requirement_kind"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]},{"name":"p_16db6fcd52900acaf1_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("funding.route_requirements", routeRequirements);
