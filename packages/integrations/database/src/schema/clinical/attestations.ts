import { uuid, text, timestamp, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { clinicalSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns, bytea } from "../common.ts";

export const attestations = clinicalSchema.table("attestations", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  attestation_purpose: text("attestation_purpose").notNull(),
  attested_at: timestamp("attested_at", { withTimezone: true, precision: 6, mode: "string" }),
  recorded_signer_name: text("recorded_signer_name"),
  source_signature_context: text("source_signature_context"),
  note_version_id: uuid("note_version_id").notNull(),
  signer_participation_id: uuid("signer_participation_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  signed_material_digest: bytea("signed_material_digest").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_efdefe9bffaf1b1142_ck", columns: [t.id] }),
  uniqueIndex("p_f92ffa4007418345e0_ix").on(t.public_id),
  uniqueIndex("p_00ff779826eed13fc9_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_d97efbd0a7032a6e35_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_c0fb001e9bc2bdb82f_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_b0c8e1004ef0dd2eb0_ix").on(t.record_reference_id),
  index("p_d3b3cb26ec341ba8a5_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_a6824b061b9d406078_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_880fd448f1a7b3175f_ix").on(t.data_space_id, t.note_version_id, t.id),
  index("p_6faacad965a8d2e991_ix").on(t.data_space_id, t.signer_participation_id, t.id).where(sql.raw("signer_participation_id IS NOT NULL")),
  index("p_1e725e69001e61bc24_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_f7b8d7992dbb151a59_ck", sql.raw("reference_kind_key = 'clinical.attestations'")),
  check("p_918612ff69bc8b0d68_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_098430b572dbd1848c_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_595a31fa5dd5ccff5f_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_cd4caee56f8f6f3241_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_d1d60646afd66ed499_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_0aff3a1734e5528f2a_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_d190be88026be803c8_ck", sql.raw("\"attestation_purpose\" IS NULL OR btrim(\"attestation_purpose\") <> ''")),
  check("p_652e27efbe681081d6_ck", sql.raw("\"attested_at\" IS NULL OR isfinite(\"attested_at\")")),
  check("p_76c9cf5f821084c5e7_ck", sql.raw("\"recorded_signer_name\" IS NULL OR btrim(\"recorded_signer_name\") <> ''")),
  check("p_8a5713f1b207784287_ck", sql.raw("\"source_signature_context\" IS NULL OR btrim(\"source_signature_context\") <> ''")),
  check("p_70632885aa8ef81f2e_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_ecf1af753ec28b5b53_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_6b57a8b94d1ff72ed8_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_855ef558575bacf5c0_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_037fe3bdb8e052066d_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_645594a8bf3ccca645_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_bfd31b59dfb8274bfb_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_625394896bdda543b8_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_a9fb5592401e96cca1_fk","columns":["data_space_id","note_version_id"],"target":"clinical.note_versions","targetColumns":["data_space_id","id"]},{"name":"p_671ac2019c901706b4_fk","columns":["data_space_id","signer_participation_id"],"target":"clinical.clinical_participations","targetColumns":["data_space_id","id"]},{"name":"p_39a731d61361f6bde7_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_99cab15a3495887e92_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("clinical.attestations", attestations);
