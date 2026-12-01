import { uuid, text, timestamp, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { hospitalSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const bedAllocations = hospitalSchema.table("bed_allocations", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  allocated_from: timestamp("allocated_from", { withTimezone: true, precision: 6, mode: "string" }),
  allocated_until: timestamp("allocated_until", { withTimezone: true, precision: 6, mode: "string" }),
  allocation_purpose: text("allocation_purpose").notNull(),
  stay_id: uuid("stay_id").notNull(),
  bed_position_id: uuid("bed_position_id").notNull(),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_53fafdf5201bc7ab74_ck", columns: [t.id] }),
  uniqueIndex("p_1c9bf22f00b81392cf_ix").on(t.public_id),
  uniqueIndex("p_05ea5aca3253054daa_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_64763a5ccf52759539_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_d3174e1e048bcce9bc_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_48abd8ec839ba55583_ix").on(t.record_reference_id),
  index("p_854d8268ea583fc154_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_b7e9116cd65bdcb0db_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_f2b8c118c5204f6e64_ix").on(t.data_space_id, t.stay_id, t.id),
  index("p_255469e8fd07e6c5af_ix").on(t.data_space_id, t.bed_position_id, t.id),
  index("p_a3e46b9c434cff7cfa_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_02b171c2c349de5740_ck", sql.raw("reference_kind_key = 'hospital.bed_allocations'")),
  check("p_78bdb9f83d9a3bfa15_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_c6daec24d8bdd64323_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_0865df634397ebd375_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_17e219a6a1c947744d_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_bdd922547315f2e29e_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_10f3e255eef73f5b57_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_2c4375f398b72b3a91_ck", sql.raw("\"allocated_from\" IS NULL OR isfinite(\"allocated_from\")")),
  check("p_4f08b6ec6c6e4ab9cc_ck", sql.raw("\"allocated_until\" IS NULL OR isfinite(\"allocated_until\")")),
  check("p_9fabdb574ece761762_ck", sql.raw("\"allocation_purpose\" IS NULL OR btrim(\"allocation_purpose\") <> ''")),
  check("p_d31e90c8e703be86eb_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_fb26b31eac9a042010_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_fb3d640ab6f619ec12_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_0e6a340234b8f8e455_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_27803ee260a9074aaf_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_2af9fa2045524cf640_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_f5c5351a51eba4519c_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_3c935e48bcedcb0851_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_91b597c6da21ff51de_fk","columns":["data_space_id","stay_id"],"target":"clinical.inpatient_stays","targetColumns":["data_space_id","id"]},{"name":"p_e5b4c895bb3444577d_fk","columns":["data_space_id","bed_position_id"],"target":"hospital.bed_positions","targetColumns":["data_space_id","id"]},{"name":"p_9152e734f827d0cf6d_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_9badbd06f4c5fee1ab_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("hospital.bed_allocations", bedAllocations);
