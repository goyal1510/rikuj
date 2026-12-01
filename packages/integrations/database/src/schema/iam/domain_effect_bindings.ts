import { uuid, text, timestamp, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { iamSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns, bigintString, bytea } from "../common.ts";

export const domainEffectBindings = iamSchema.table("domain_effect_bindings", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  effect_kind: text("effect_kind").notNull(),
  expected_revision: bigintString("expected_revision").notNull(),
  effect_digest: bytea("effect_digest").notNull(),
  permitted_action: text("permitted_action").notNull(),
  valid_until: timestamp("valid_until", { withTimezone: true, precision: 6, mode: "string" }),
  request_id: uuid("request_id").notNull(),
  effect_reference_id: uuid("effect_reference_id").notNull(),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  effect_kind_version_id: uuid("effect_kind_version_id").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_9313b4197e9b3477f0_ck", columns: [t.id] }),
  uniqueIndex("p_fb1d1599d1c7c18b5d_ix").on(t.public_id),
  uniqueIndex("p_cc9a0d7d0e037d7f42_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_bdee82c3895e77b0b4_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_3e0ad3da2862c57c42_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_47c2b547d609c5d9d8_ix").on(t.record_reference_id),
  index("p_c05334c160a1eb2af8_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_1bac80d1dc23fd65c7_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_a43e440ed1904315d8_ix").on(t.data_space_id, t.request_id, t.id),
  index("p_060c3de2fe64dc3e06_ix").on(t.data_space_id, t.effect_reference_id, t.id),
  index("p_0b351d0a5d5e27704d_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_d7d5881cf2e761bdf4_ck", sql.raw("reference_kind_key = 'iam.domain_effect_bindings'")),
  check("p_23fa314fb60a779bfb_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_ae6107a15d47324269_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_ed6b7644dd7216b422_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_91ebde326cbad0d561_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_62048fd35c1b7b50c3_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_bab9ea4c398b2e0547_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_b326e947ec142e0227_ck", sql.raw("\"effect_kind\" IS NULL OR btrim(\"effect_kind\") <> ''")),
  check("p_66109e59c79a72bab9_ck", sql.raw("\"permitted_action\" IS NULL OR btrim(\"permitted_action\") <> ''")),
  check("p_323651b45db86f8de3_ck", sql.raw("\"valid_until\" IS NULL OR isfinite(\"valid_until\")")),
  check("p_75226162860f9826fa_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_203446507bd68ee331_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_caae8b8e4dc5fb3f78_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_1539299a467c12462e_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_d5571938618a135c85_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_50edeff6ee6daf6671_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_265ddd55cde63bbcce_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_eb94a13100a36e2698_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_a07cc790502fa7b695_fk","columns":["data_space_id","request_id"],"target":"iam.authority_requests","targetColumns":["data_space_id","id"]},{"name":"p_8aa84c249d6d491fac_fk","columns":["effect_reference_id"],"target":"platform.record_references","targetColumns":["id"]},{"name":"p_d2167d0917e9efb0eb_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_2d0e812d00e2beb2e8_fk","columns":["effect_kind_version_id","effect_kind"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]},{"name":"p_cb1fa77f59f7aea2f7_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("iam.domain_effect_bindings", domainEffectBindings);
