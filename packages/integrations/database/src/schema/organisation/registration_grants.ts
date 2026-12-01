import { uuid, text, date, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { organisationSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const registrationGrants = organisationSchema.table("registration_grants", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  registration_reference: text("registration_reference").notNull(),
  granted_on: date("granted_on", { mode: "string" }),
  valid_from: date("valid_from", { mode: "string" }),
  valid_until: date("valid_until", { mode: "string" }),
  registered_scope: text("registered_scope").notNull(),
  revision_reason: text("revision_reason"),
  application_id: uuid("application_id"),
  previous_grant_id: uuid("previous_grant_id"),
  facility_id: uuid("facility_id").notNull(),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_d89f175d4f73460177_ck", columns: [t.id] }),
  uniqueIndex("p_8ea3e49ae06793cce2_ix").on(t.public_id),
  uniqueIndex("p_ea2433a81d02d3b461_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_88c387dfb2bfd6f4f6_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_16bee2ee716923a6b3_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_e65c4f1c1a8a33f1aa_ix").on(t.record_reference_id),
  index("p_6931857288c2ddf9c2_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_566a200891cf86d682_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_39e8f3473d94f0a7a8_ix").on(t.data_space_id, t.application_id, t.id).where(sql.raw("application_id IS NOT NULL")),
  index("p_723c33a0f4f79a4f30_ix").on(t.data_space_id, t.previous_grant_id, t.id).where(sql.raw("previous_grant_id IS NOT NULL")),
  index("p_269120adda5a38bc3a_ix").on(t.data_space_id, t.facility_id, t.id),
  index("p_e6335548b919d9e426_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_d3f865cb4925b6aa1f_ck", sql.raw("reference_kind_key = 'organisation.registration_grants'")),
  check("p_f5ea340d2a9512a92c_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_6205c81bcf53427085_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_b1376e256ae8450db9_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_fd913f46daeb4b18aa_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_aafd39a967e1147414_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_7bed845e8449f5def2_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_5eb6ca5d105b2a89a6_ck", sql.raw("\"registration_reference\" IS NULL OR btrim(\"registration_reference\") <> ''")),
  check("p_b7c3d3347fd355f259_ck", sql.raw("\"granted_on\" IS NULL OR isfinite(\"granted_on\")")),
  check("p_38a7f07dea06e524f0_ck", sql.raw("\"valid_from\" IS NULL OR isfinite(\"valid_from\")")),
  check("p_b022a22633059ef8b5_ck", sql.raw("\"valid_until\" IS NULL OR isfinite(\"valid_until\")")),
  check("p_520dfbc359e8cb0553_ck", sql.raw("\"registered_scope\" IS NULL OR btrim(\"registered_scope\") <> ''")),
  check("p_0c6b40ff431a0f2f67_ck", sql.raw("\"revision_reason\" IS NULL OR btrim(\"revision_reason\") <> ''")),
  check("p_3a50bcdfd75fb9d304_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_4f110032946048c6db_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  check("p_87905fd982258b4e7a_ck", sql.raw("\"valid_until\" IS NULL OR \"valid_from\" IS NULL OR \"valid_until\" > \"valid_from\"")),
  ...foreignKeys(t, [{"name":"p_24a9e4ca9fece4b20e_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_d5e069e44e55d34219_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_b64d39f1bbd735fbc0_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_3d5b391a5ec5236df3_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_7bdc132e7f6bcb14ff_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_d17a4d9cbb43fe1486_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_0fdeb0d1b849cf071c_fk","columns":["data_space_id","application_id"],"target":"organisation.registration_applications","targetColumns":["data_space_id","id"]},{"name":"p_b36ac7ab4bc12545c5_fk","columns":["data_space_id","previous_grant_id"],"target":"organisation.registration_grants","targetColumns":["data_space_id","id"]},{"name":"p_b4a62b15608bf9184a_fk","columns":["data_space_id","facility_id"],"target":"organisation.facilities","targetColumns":["data_space_id","id"]},{"name":"p_5f2e85b8f6f7e1f324_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_07813d6e216ef379e4_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("organisation.registration_grants", registrationGrants);
