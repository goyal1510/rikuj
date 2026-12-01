import { uuid, text, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { schedulingSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const appointmentSessionLinks = schedulingSchema.table("appointment_session_links", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_issuer_party_id: uuid("source_issuer_party_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_author_label: text("source_author_label"),
  appointment_id: uuid("appointment_id").notNull(),
  service_session_id: uuid("service_session_id").notNull(),
  association_basis: text("association_basis").notNull(),
  intended_scope_note: text("intended_scope_note").notNull(),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
}, t => [
  primaryKey({ name: "p_48927e5aaab96ef2a5_ck", columns: [t.id] }),
  uniqueIndex("p_ad1958115112ce30aa_ix").on(t.public_id),
  uniqueIndex("p_1a78124d6e9b9d824f_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_e41dfdb53958022484_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_da2c8fbbeccb9601dd_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_8e6f662188d7108db1_ix").on(t.record_reference_id),
  index("p_1646f8623aa940c474_ix").on(t.data_space_id, t.source_issuer_party_id, t.id).where(sql.raw("source_issuer_party_id IS NOT NULL")),
  index("p_4b80608142c0199c60_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_c0e96f522fc014ed08_ix").on(t.data_space_id, t.service_session_id, t.id),
  index("p_194fc24966db336a53_ix").on(t.data_space_id, t.created_at, t.id),
  uniqueIndex("p_628ddc9b78d47d1cf5_ix").on(t.data_space_id, t.appointment_id, t.service_session_id),
  check("p_969b7edf1cd58175c4_ck", sql.raw("(get_byte(uuid_send(id), 6) >> 4) = 7 AND (get_byte(uuid_send(id), 8) & 192) = 128")),
  check("p_9f84bc80bff4e6edcd_ck", sql.raw("public_sequence > 0 AND row_version > 0 AND updated_at >= created_at")),
  check("p_99e641d4fdb3a02be0_ck", sql.raw("(record_origin_code IS NULL) = (record_origin_code_version_id IS NULL)")),
  check("p_28db6af2b34d8ed133_ck", sql.raw("btrim(\"public_id\") <> ''")),
  check("p_800c87c5ea5d379682_ck", sql.raw("btrim(\"record_origin_code\") <> ''")),
  check("p_f2c88e7fb447902fd7_ck", sql.raw("btrim(\"association_basis\") <> ''")),
  check("p_9bb2222f9513feb39c_ck", sql.raw("btrim(\"intended_scope_note\") <> ''")),
  check("p_5ccb3e9b4dd5efcdbc_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_90d0c674e7c6c022af_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_1a313cc5c2b86165ce_ck", sql.raw("reference_kind_key = 'scheduling.appointment_session_links'")),
  check("p_94c412f5782d6173ce_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_4eadd9cde5f1bed3f3_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_12138ca53ab787fa72_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_994ed20fbc4572f293_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_74b06bc9dfdb8a3e08_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_6d8696d1c9031d1011_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_3bdabc4271bd354036_ck", sql.raw("\"source_author_label\" IS NULL OR btrim(\"source_author_label\") <> ''")),
  check("p_77707afc16d8c9144f_ck", sql.raw("\"association_basis\" IS NULL OR btrim(\"association_basis\") <> ''")),
  check("p_c201bc03fcf0388714_ck", sql.raw("\"intended_scope_note\" IS NULL OR btrim(\"intended_scope_note\") <> ''")),
  check("p_cab8d179cfd3c10e7d_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  ...foreignKeys(t, [{"name":"p_2efc47a68ff6501ca6_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_e84077c9731f4d46b5_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_3f3560b85095dd18fe_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_619411782d2604df78_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_5967fb61dcc9fabf57_fk","columns":["data_space_id","source_issuer_party_id"],"target":"organisation.parties","targetColumns":["data_space_id","id"]},{"name":"p_20971623d51c29e8f4_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_f63fec819af7e249b6_fk","columns":["data_space_id","appointment_id"],"target":"scheduling.appointments","targetColumns":["data_space_id","id"]},{"name":"p_3568787127356e0f70_fk","columns":["data_space_id","service_session_id"],"target":"scheduling.service_sessions","targetColumns":["data_space_id","id"]},{"name":"p_3a424a6a3106d78d6a_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_656cf2aea45410e439_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("scheduling.appointment_session_links", appointmentSessionLinks);
