import { uuid, text, date, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { patientSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const communicationPreferences = patientSchema.table("communication_preferences", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  communication_purpose: text("communication_purpose").notNull(),
  channel_code: text("channel_code").notNull(),
  preference_basis: text("preference_basis"),
  effective_from: date("effective_from", { mode: "string" }),
  effective_until: date("effective_until", { mode: "string" }),
  patient_record_id: uuid("patient_record_id").notNull(),
  contact_use_id: uuid("contact_use_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  channel_code_version_id: uuid("channel_code_version_id").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_77bc35b0194480e3a0_ck", columns: [t.id] }),
  uniqueIndex("p_c79759dcb9ed125929_ix").on(t.public_id),
  uniqueIndex("p_a83dff2ad15570a57c_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_518c6d3d3ee24a7024_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_2f56960ec2d64c5363_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_3d189fe77a28034c84_ix").on(t.record_reference_id),
  index("p_13ad5825fe14244ed2_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_41fdffc3916a5989bb_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_37166091403ff8659c_ix").on(t.data_space_id, t.contact_use_id, t.id).where(sql.raw("contact_use_id IS NOT NULL")),
  index("p_1fbbe724fdd3280459_ix").on(t.data_space_id, t.created_at, t.id),
  index("p_47933831a461d35f69_ix").on(t.data_space_id, t.patient_record_id, t.created_at, t.id),
  check("p_382eebd023b4081192_ck", sql.raw("reference_kind_key = 'patient.communication_preferences'")),
  check("p_94589285bba737247e_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_060a8e602141d667bb_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_f4bf53bb99e454f86a_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_5a93cb48722cc0a83c_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_fb78fd6d80d8c53eb0_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_0c13ed133ac585e5a9_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_06782842332bd71a22_ck", sql.raw("\"communication_purpose\" IS NULL OR btrim(\"communication_purpose\") <> ''")),
  check("p_a538defb5ffc7ae2f4_ck", sql.raw("\"channel_code\" IS NULL OR btrim(\"channel_code\") <> ''")),
  check("p_fa3a9dfe9b3d9659ea_ck", sql.raw("\"preference_basis\" IS NULL OR btrim(\"preference_basis\") <> ''")),
  check("p_130e78a1432defa683_ck", sql.raw("\"effective_from\" IS NULL OR isfinite(\"effective_from\")")),
  check("p_e9faa878f553a24708_ck", sql.raw("\"effective_until\" IS NULL OR isfinite(\"effective_until\")")),
  check("p_90cf7f66a2c8ce6848_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_383ecc515ee71171fd_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  check("p_da88f051fe9d66a187_ck", sql.raw("\"effective_until\" IS NULL OR \"effective_from\" IS NULL OR \"effective_until\" > \"effective_from\"")),
  ...foreignKeys(t, [{"name":"p_ce4291e851e5c3c3cd_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_7800bee185cccd14ff_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_b6e54cb4bc63aa51a7_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_5e22a49b89296d82b8_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_7ffb77d5853107c2db_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_0b1f1e2b2a7b4b2484_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_7903a430d6ff7f4c9f_fk","columns":["data_space_id","patient_record_id"],"target":"patient.patient_records","targetColumns":["data_space_id","id"]},{"name":"p_0699ee5d2b4ec009cc_fk","columns":["data_space_id","contact_use_id"],"target":"identity.contact_uses","targetColumns":["data_space_id","id"]},{"name":"p_07e419c0294d3ad3e5_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_2659295cc78f2bbd36_fk","columns":["channel_code_version_id","channel_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]},{"name":"p_3a9e3776d7613660a6_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("patient.communication_preferences", communicationPreferences);
