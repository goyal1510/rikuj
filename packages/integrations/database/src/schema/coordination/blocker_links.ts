import { uuid, text, timestamp, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { coordinationSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const blockerLinks = coordinationSchema.table("blocker_links", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  blocker_kind: text("blocker_kind").notNull(),
  raised_at: timestamp("raised_at", { withTimezone: true, precision: 6, mode: "string" }),
  cleared_at: timestamp("cleared_at", { withTimezone: true, precision: 6, mode: "string" }),
  clearance_basis: text("clearance_basis"),
  work_item_id: uuid("work_item_id").notNull(),
  evidence_version_id: uuid("evidence_version_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  blocker_kind_version_id: uuid("blocker_kind_version_id").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_ba0df57a55e20ffe19_ck", columns: [t.id] }),
  uniqueIndex("p_224c46fad5f12b2f5b_ix").on(t.public_id),
  uniqueIndex("p_d412bfb214feaf9f79_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_3a7a7095a9cb3b9b4f_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_785eb7e91ca3c3ba8a_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_a4b931ca1f2043423a_ix").on(t.record_reference_id),
  index("p_068a904af70fd9b875_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_e805b651d6925b32c2_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_a452617845c95e62da_ix").on(t.data_space_id, t.work_item_id, t.id),
  index("p_928bad694afe92ccc0_ix").on(t.data_space_id, t.evidence_version_id, t.id).where(sql.raw("evidence_version_id IS NOT NULL")),
  index("p_6c0f7220f908e9ba6e_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_37d84d6f436d97a2e8_ck", sql.raw("reference_kind_key = 'coordination.blocker_links'")),
  check("p_f7bb6f81d5731c2345_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_6b2118cf305bd8492f_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_29d527b909246fdf66_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_8a347884507d89d349_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_bdbadc049ddd2305c8_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_5ed2882ac4249d1d67_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_36ff6b2da9d765f8c4_ck", sql.raw("\"blocker_kind\" IS NULL OR btrim(\"blocker_kind\") <> ''")),
  check("p_a9ed959f6b77335c34_ck", sql.raw("\"raised_at\" IS NULL OR isfinite(\"raised_at\")")),
  check("p_7342bbf93de307552b_ck", sql.raw("\"cleared_at\" IS NULL OR isfinite(\"cleared_at\")")),
  check("p_9bd20511644deb36e3_ck", sql.raw("\"clearance_basis\" IS NULL OR btrim(\"clearance_basis\") <> ''")),
  check("p_a2f9c34193fbfa5ca6_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_d6f0a63ad246086626_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_421fc3cc6345c3c55a_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_67a5eb746bd75b07b0_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_b058f13309919cecd5_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_590c192c63ca104cf0_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_1189ba609efc29e3e9_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_131100fabf794e63dd_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_16445d64acbdf04f41_fk","columns":["data_space_id","work_item_id"],"target":"coordination.work_items","targetColumns":["data_space_id","id"]},{"name":"p_d671de88f28a30017f_fk","columns":["data_space_id","evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_e6ce2cb9cb9995c744_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_a19cc8f008eaecd5fb_fk","columns":["blocker_kind_version_id","blocker_kind"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]},{"name":"p_d216e30d0914521296_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("coordination.blocker_links", blockerLinks);
