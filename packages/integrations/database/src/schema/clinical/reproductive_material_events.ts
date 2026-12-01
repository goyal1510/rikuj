import { uuid, text, timestamp, numeric, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { clinicalSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const reproductiveMaterialEvents = clinicalSchema.table("reproductive_material_events", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  material_event_code: text("material_event_code").notNull(),
  occurred_at: timestamp("occurred_at", { withTimezone: true, precision: 6, mode: "string" }),
  stage_description: text("stage_description"),
  quantity: numeric("quantity", { precision: 24, scale: 8 }),
  unit_text: text("unit_text"),
  cycle_id: uuid("cycle_id"),
  specimen_id: uuid("specimen_id").notNull(),
  decision_id: uuid("decision_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  material_event_code_version_id: uuid("material_event_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_3876c2f114d006f2d1_ck", columns: [t.id] }),
  uniqueIndex("p_f0c720797e30c66372_ix").on(t.public_id),
  uniqueIndex("p_187bf81f78767d7861_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_e2bf11bbbf8b23e2d1_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_dcff08257e62c21280_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_44a53b1afbd02ff03f_ix").on(t.record_reference_id),
  index("p_1d27917fca4e1285e5_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_386f06801f71c1781a_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_7a527c377bb909b076_ix").on(t.data_space_id, t.cycle_id, t.id).where(sql.raw("cycle_id IS NOT NULL")),
  index("p_0b81ed2e2db063cd35_ix").on(t.data_space_id, t.specimen_id, t.id),
  index("p_83d9b27ad028709269_ix").on(t.data_space_id, t.decision_id, t.id).where(sql.raw("decision_id IS NOT NULL")),
  index("p_2bdcba092ccc043fea_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_167f70fa23a2d5d315_ck", sql.raw("reference_kind_key = 'clinical.reproductive_material_events'")),
  check("p_edf453d3d5fcc4e7a8_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_97779769b539beeea1_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_355c427e50a2b4a973_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_8d04396c8696be7f87_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_17ac0cfe108a6a2cf5_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_8b494776ac6ae39f35_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_cc42736309070c351e_ck", sql.raw("\"material_event_code\" IS NULL OR btrim(\"material_event_code\") <> ''")),
  check("p_a87f696f1bc97fd400_ck", sql.raw("\"occurred_at\" IS NULL OR isfinite(\"occurred_at\")")),
  check("p_616782c03b39c030ee_ck", sql.raw("\"stage_description\" IS NULL OR btrim(\"stage_description\") <> ''")),
  check("p_0e902cdd59a7d5321a_ck", sql.raw("\"quantity\" IS NULL OR \"quantity\" NOT IN ('NaN'::numeric, 'Infinity'::numeric, '-Infinity'::numeric)")),
  check("p_7c8a9e47c9d4333526_ck", sql.raw("\"unit_text\" IS NULL OR btrim(\"unit_text\") <> ''")),
  check("p_ddd95c1233216075bf_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_369c4ba8289adaf025_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_6df9f733dceb1c6039_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_6373e33db3b7f8d6ec_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_9a9cd8767af24fa4a0_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_98cd3a8871ad9deadb_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_825be7a93dd776e99e_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_e0daf7d87c97a71756_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_bb56aadcce88aa2dcb_fk","columns":["data_space_id","cycle_id"],"target":"clinical.reproductive_cycles","targetColumns":["data_space_id","id"]},{"name":"p_92669f4542033ab2f5_fk","columns":["data_space_id","specimen_id"],"target":"diagnostics.specimens","targetColumns":["data_space_id","id"]},{"name":"p_be8f1c6af9f0512171_fk","columns":["data_space_id","decision_id"],"target":"clinical.scoped_care_decisions","targetColumns":["data_space_id","id"]},{"name":"p_dfee232c75d1f3e6ef_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_9a86d161e89db759db_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]},{"name":"p_d593257bdc1bef15c5_fk","columns":["material_event_code_version_id","material_event_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("clinical.reproductive_material_events", reproductiveMaterialEvents);
