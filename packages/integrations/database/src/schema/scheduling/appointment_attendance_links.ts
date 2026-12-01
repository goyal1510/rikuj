import { uuid, text, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { schedulingSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const appointmentAttendanceLinks = schedulingSchema.table("appointment_attendance_links", {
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
  attendance_id: uuid("attendance_id").notNull(),
  association_basis: text("association_basis").notNull(),
  association_result_code: text("association_result_code").notNull(),
  association_result_code_version_id: uuid("association_result_code_version_id").notNull(),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
}, t => [
  primaryKey({ name: "p_53b77c2f5e5cbb40c4_ck", columns: [t.id] }),
  uniqueIndex("p_2b1158ebc1b3be7990_ix").on(t.public_id),
  uniqueIndex("p_2b3d84ca25c65f1407_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_6e60292837cf436eb7_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_70a862ffa57802f471_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_31721dc7b4a635a086_ix").on(t.record_reference_id),
  index("p_37be18099be5af89b9_ix").on(t.data_space_id, t.source_issuer_party_id, t.id).where(sql.raw("source_issuer_party_id IS NOT NULL")),
  index("p_9f92d754ab6dcde7b6_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_e93cc2d611c66b24a9_ix").on(t.data_space_id, t.attendance_id, t.id),
  index("p_270f22543bc248cad6_ix").on(t.data_space_id, t.created_at, t.id),
  uniqueIndex("p_07a03f81c7bf49d0c8_ix").on(t.data_space_id, t.appointment_id, t.attendance_id),
  check("p_a61eaf2691e16575a2_ck", sql.raw("(get_byte(uuid_send(id), 6) >> 4) = 7 AND (get_byte(uuid_send(id), 8) & 192) = 128")),
  check("p_6dbf2c26bcfc14ea91_ck", sql.raw("public_sequence > 0 AND row_version > 0 AND updated_at >= created_at")),
  check("p_80fe974f2e5b952654_ck", sql.raw("(record_origin_code IS NULL) = (record_origin_code_version_id IS NULL)")),
  check("p_6c66cf6ec184631295_ck", sql.raw("(association_result_code IS NULL) = (association_result_code_version_id IS NULL)")),
  check("p_7d786b50adbb506636_ck", sql.raw("btrim(\"public_id\") <> ''")),
  check("p_e8634a2fc4914593d5_ck", sql.raw("btrim(\"record_origin_code\") <> ''")),
  check("p_5ff202c25e021774d2_ck", sql.raw("btrim(\"association_basis\") <> ''")),
  check("p_7d43114b3e75f68bdd_ck", sql.raw("btrim(\"association_result_code\") <> ''")),
  check("p_ff83192aac8c603859_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_4082176ac99042ebed_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_c150bef619e49f552b_ck", sql.raw("reference_kind_key = 'scheduling.appointment_attendance_links'")),
  check("p_f680db053b4f01f381_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_a7845a7fa06cf06c25_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_b13c9785b98c935322_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_180fa1e6aa07d1aa67_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_c68265457fcd5ab256_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_90e79b0bf1434d7776_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_06cd3bfbd185dc533d_ck", sql.raw("\"source_author_label\" IS NULL OR btrim(\"source_author_label\") <> ''")),
  check("p_4a20885167b0c0f5c7_ck", sql.raw("\"association_basis\" IS NULL OR btrim(\"association_basis\") <> ''")),
  check("p_104bac3b0af404e0b3_ck", sql.raw("\"association_result_code\" IS NULL OR btrim(\"association_result_code\") <> ''")),
  check("p_92cc915e60b5f4c194_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  ...foreignKeys(t, [{"name":"p_de1ea94c1e76dba650_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_8e1dc21f869afc1d7a_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_90ea4f0dda9dd27e5e_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_46c3404a9444ff9eaf_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_2233b256a0a9f9906b_fk","columns":["data_space_id","source_issuer_party_id"],"target":"organisation.parties","targetColumns":["data_space_id","id"]},{"name":"p_6345107f42b2ccbf85_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_13478f861d12254a6f_fk","columns":["data_space_id","appointment_id"],"target":"scheduling.appointments","targetColumns":["data_space_id","id"]},{"name":"p_92b29261842689c06f_fk","columns":["data_space_id","attendance_id"],"target":"scheduling.attendances","targetColumns":["data_space_id","id"]},{"name":"p_d3e9dfe2e32250fbb6_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_68eabac7716c3a32d0_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]},{"name":"p_f2fa22f9ee65565024_fk","columns":["association_result_code_version_id","association_result_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("scheduling.appointment_attendance_links", appointmentAttendanceLinks);
