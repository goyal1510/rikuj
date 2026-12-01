import { uuid, text, timestamp, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { coordinationSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const transferPackets = coordinationSchema.table("transfer_packets", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  packet_purpose: text("packet_purpose").notNull(),
  prepared_at: timestamp("prepared_at", { withTimezone: true, precision: 6, mode: "string" }),
  recipient_context: text("recipient_context").notNull(),
  sharing_basis: text("sharing_basis").notNull(),
  referral_id: uuid("referral_id").notNull(),
  disclosure_request_id: uuid("disclosure_request_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_d1d089d6dfc9c606c7_ck", columns: [t.id] }),
  uniqueIndex("p_9c5b50b20f5e7370dd_ix").on(t.public_id),
  uniqueIndex("p_53443465753b6807ff_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_1e15b03c0dd8164e11_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_9f66daf3abf0a50106_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_e0e1245234558fdb3c_ix").on(t.record_reference_id),
  index("p_a81f846f487e631c10_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_99aebc05b4e9e35365_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_bdf13d2aa1c1a5100c_ix").on(t.data_space_id, t.referral_id, t.id),
  index("p_0ff557b6100a694333_ix").on(t.data_space_id, t.disclosure_request_id, t.id).where(sql.raw("disclosure_request_id IS NOT NULL")),
  index("p_4fcbe5b4ad618226e1_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_eb1a447bdba9165663_ck", sql.raw("reference_kind_key = 'coordination.transfer_packets'")),
  check("p_e773088476e613e47e_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_d3cd3a8bf6f1b3ea10_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_9538807b833199bb95_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_317e0235f393869555_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_74e93201f9f0d0175a_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_a9e7aafc4182cd0a2f_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_18de5b19dd7fd1b9de_ck", sql.raw("\"packet_purpose\" IS NULL OR btrim(\"packet_purpose\") <> ''")),
  check("p_98344b802ffd86a493_ck", sql.raw("\"prepared_at\" IS NULL OR isfinite(\"prepared_at\")")),
  check("p_d78b778b4690b63c0d_ck", sql.raw("\"recipient_context\" IS NULL OR btrim(\"recipient_context\") <> ''")),
  check("p_1c4ac0e369440f01bb_ck", sql.raw("\"sharing_basis\" IS NULL OR btrim(\"sharing_basis\") <> ''")),
  check("p_97891672d6b603a5ed_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_7ec591002839aa4612_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_b42b34c9f5ee0a90f8_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_02fb3327bc9cb02df6_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_59945775dd2ba0116e_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_c2b0c4160ceb0ebc71_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_790733b82801f05b9e_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_69ac09b91c1d195557_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_1488ed432f99979ac1_fk","columns":["data_space_id","referral_id"],"target":"coordination.referral_requests","targetColumns":["data_space_id","id"]},{"name":"p_62f3c976e7d1c65069_fk","columns":["data_space_id","disclosure_request_id"],"target":"records.disclosure_requests","targetColumns":["data_space_id","id"]},{"name":"p_8bd0ad967def903aae_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_eeeed742a73dd11fc1_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("coordination.transfer_packets", transferPackets);
