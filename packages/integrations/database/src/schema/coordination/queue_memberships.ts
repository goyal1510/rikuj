import { uuid, text, timestamp, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { coordinationSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const queueMemberships = coordinationSchema.table("queue_memberships", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  effective_from_at: timestamp("effective_from_at", { withTimezone: true, precision: 6, mode: "string" }).notNull(),
  effective_until_at: timestamp("effective_until_at", { withTimezone: true, precision: 6, mode: "string" }),
  membership_purpose: text("membership_purpose").notNull(),
  queue_id: uuid("queue_id").notNull(),
  actor_id: uuid("actor_id").notNull(),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_73848da259a3b3ba3f_ck", columns: [t.id] }),
  uniqueIndex("p_519f7f47c7bc9311f4_ix").on(t.public_id),
  uniqueIndex("p_980d23ac0c3f57abe9_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_0657a303ebdb62d384_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_942dd29cf092e0ca0e_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_8999cd6007176d9da1_ix").on(t.record_reference_id),
  index("p_2113217da27afac643_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_0a47e1dc2e8069923d_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_631218266ecbe27c4b_ix").on(t.data_space_id, t.queue_id, t.id),
  index("p_12a1bec747905c70e1_ix").on(t.data_space_id, t.actor_id, t.id),
  index("p_36ff2261a5be70c9ed_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_61464827e605655270_ck", sql.raw("reference_kind_key = 'coordination.queue_memberships'")),
  check("p_fb770bed104f97c29d_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_e08a6497f326dbf648_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_5c56c756f5e5ced1f2_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_7ca81b2e54c2b07312_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_291cb74397863cab45_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_60583898665df53a42_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_3cef374c7002d2fa47_ck", sql.raw("\"effective_from_at\" IS NULL OR isfinite(\"effective_from_at\")")),
  check("p_34f715fee65bad1e8c_ck", sql.raw("\"effective_until_at\" IS NULL OR isfinite(\"effective_until_at\")")),
  check("p_9007cb436b9b0cc847_ck", sql.raw("\"membership_purpose\" IS NULL OR btrim(\"membership_purpose\") <> ''")),
  check("p_5c0c43c9abf496e70a_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_3d725a0fb8454901bc_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_6a5fc340c9b53c9e7d_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_12767822face17672c_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_4627bf9ec35b11502f_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_856978b76af61412e4_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_3f76cb0575494a658d_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_e9eea1df6ed39b3bef_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_989d44800c1accb6af_fk","columns":["data_space_id","queue_id"],"target":"coordination.work_queues","targetColumns":["data_space_id","id"]},{"name":"p_8fd9a44dc7f3df21fd_fk","columns":["actor_id"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_30ee733c6809c2e8f9_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_8fbf145274cacacafc_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("coordination.queue_memberships", queueMemberships);
