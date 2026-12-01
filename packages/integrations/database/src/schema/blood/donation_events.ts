import { uuid, text, timestamp, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { bloodSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const donationEvents = bloodSchema.table("donation_events", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  donation_reference: text("donation_reference").notNull(),
  occurred_at: timestamp("occurred_at", { withTimezone: true, precision: 6, mode: "string" }),
  recorded_eligibility_context: text("recorded_eligibility_context"),
  donor_id: uuid("donor_id").notNull(),
  evidence_version_id: uuid("evidence_version_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_7e87db714642a25c46_ck", columns: [t.id] }),
  uniqueIndex("p_9528a078f2cb296d17_ix").on(t.public_id),
  uniqueIndex("p_46e5ec1f2ed07e40c5_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_4e880e37008914e1d7_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_4cb00b03feb0e089fe_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_0b20760466e0f3f931_ix").on(t.record_reference_id),
  index("p_83db1bc3f233ce8df5_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_f6f4c84523d458b8cd_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_122a5033fb241aa0f6_ix").on(t.data_space_id, t.donor_id, t.id),
  index("p_21ecc28fb58e27b827_ix").on(t.data_space_id, t.evidence_version_id, t.id).where(sql.raw("evidence_version_id IS NOT NULL")),
  index("p_1e134517db784bf357_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_cd670116af0be11200_ck", sql.raw("reference_kind_key = 'blood.donation_events'")),
  check("p_41b1ff4989afa21b96_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_5638ff7028c8036500_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_6fbcdd2ad98b065f7f_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_b8fbbd68d3e4cd99cd_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_38570b0c2337825139_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_cd158179df54eebdf5_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_e01e817edf1295b5df_ck", sql.raw("\"donation_reference\" IS NULL OR btrim(\"donation_reference\") <> ''")),
  check("p_ac89e089012ac579c8_ck", sql.raw("\"occurred_at\" IS NULL OR isfinite(\"occurred_at\")")),
  check("p_93c46b24c067f3d8b3_ck", sql.raw("\"recorded_eligibility_context\" IS NULL OR btrim(\"recorded_eligibility_context\") <> ''")),
  check("p_de429bbe3c919de686_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_fa92d3909ae643d85a_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_dccb76e0fedcbbffa4_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_071db7c7fdf679a0fd_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_7919532a44f8f1490f_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_40f4a33fbb96171eea_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_78fac90d3cfb7665e6_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_87b43020398a4dadbd_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_a63949a5bce5856bfa_fk","columns":["data_space_id","donor_id"],"target":"blood.donor_records","targetColumns":["data_space_id","id"]},{"name":"p_03193a5c96f9d5f8d5_fk","columns":["data_space_id","evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_440919f6694c8ce4ed_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_7f7bd6864cd08ee7dd_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("blood.donation_events", donationEvents);
