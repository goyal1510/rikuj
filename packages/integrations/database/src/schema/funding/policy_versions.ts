import { uuid, text, date, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { fundingSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const policyVersions = fundingSchema.table("policy_versions", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  policy_number: text("policy_number").notNull(),
  policyholder_context: text("policyholder_context"),
  effective_from: date("effective_from", { mode: "string" }),
  effective_until: date("effective_until", { mode: "string" }),
  issuer_context: text("issuer_context").notNull(),
  revision_reason: text("revision_reason"),
  plan_version_id: uuid("plan_version_id").notNull(),
  policyholder_party_id: uuid("policyholder_party_id"),
  evidence_version_id: uuid("evidence_version_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_ec60a5364954bd4bcd_ck", columns: [t.id] }),
  uniqueIndex("p_434598c4ed24e440cc_ix").on(t.public_id),
  uniqueIndex("p_4adae060ce2bba0410_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_86c980ddf12b77fb65_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_bde8aa8478a3362787_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_a073ae0d9628c342d6_ix").on(t.record_reference_id),
  index("p_9745faae894a885ccf_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_a37312b9b4342c25ae_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_a5bccbdee6f78c5206_ix").on(t.data_space_id, t.plan_version_id, t.id),
  index("p_0ff82e06c13f31e8b7_ix").on(t.data_space_id, t.policyholder_party_id, t.id).where(sql.raw("policyholder_party_id IS NOT NULL")),
  index("p_bd07eccf96c7a15265_ix").on(t.data_space_id, t.evidence_version_id, t.id).where(sql.raw("evidence_version_id IS NOT NULL")),
  index("p_dae018014293a77099_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_0cece5e3a4d143d3cf_ck", sql.raw("reference_kind_key = 'funding.policy_versions'")),
  check("p_cefac1c85c67d64aaa_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_45c5dea41210a952a6_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_4c36350187d07c5456_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_1118fc99269a9dd4f4_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_41c975be34599ef0b6_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_30db9743168c318108_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_602d9349cf329773ca_ck", sql.raw("\"policy_number\" IS NULL OR btrim(\"policy_number\") <> ''")),
  check("p_640fe4a98a1adc17ce_ck", sql.raw("\"policyholder_context\" IS NULL OR btrim(\"policyholder_context\") <> ''")),
  check("p_08e7fd69ff7dad04c8_ck", sql.raw("\"effective_from\" IS NULL OR isfinite(\"effective_from\")")),
  check("p_aef2a7682191a54cdf_ck", sql.raw("\"effective_until\" IS NULL OR isfinite(\"effective_until\")")),
  check("p_54b67769efbd9071c7_ck", sql.raw("\"issuer_context\" IS NULL OR btrim(\"issuer_context\") <> ''")),
  check("p_c4d94997fb7701fac3_ck", sql.raw("\"revision_reason\" IS NULL OR btrim(\"revision_reason\") <> ''")),
  check("p_4df09521237614b381_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_7466f1453373577ae5_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  check("p_ef59ef33afd20caf10_ck", sql.raw("\"effective_until\" IS NULL OR \"effective_from\" IS NULL OR \"effective_until\" > \"effective_from\"")),
  ...foreignKeys(t, [{"name":"p_9b7cbabb86fbf44a96_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_1926f3063eb8f7cf3f_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_e03e487caf9bfb2186_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_d23b4982fa4fe035ae_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_024eb8f3036ffe6ed6_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_2a0547a322e0868664_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_ed5d2c771de694000f_fk","columns":["data_space_id","plan_version_id"],"target":"funding.plan_versions","targetColumns":["data_space_id","id"]},{"name":"p_02372b0c5c0efaa79e_fk","columns":["data_space_id","policyholder_party_id"],"target":"organisation.parties","targetColumns":["data_space_id","id"]},{"name":"p_fe38bee04bc21ce541_fk","columns":["data_space_id","evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_21522419d2f469238e_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_a8e089db7fc12618b8_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("funding.policy_versions", policyVersions);
