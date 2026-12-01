import { uuid, text, timestamp, numeric, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { hospitalSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const administrationSchedules = hospitalSchema.table("administration_schedules", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  intended_at: timestamp("intended_at", { withTimezone: true, precision: 6, mode: "string" }),
  source_timing_context: text("source_timing_context"),
  intended_quantity: numeric("intended_quantity", { precision: 24, scale: 8 }),
  quantity_unit: text("quantity_unit"),
  revision_context: text("revision_context"),
  prescription_item_id: uuid("prescription_item_id").notNull(),
  stay_id: uuid("stay_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_89d523e454825547f3_ck", columns: [t.id] }),
  uniqueIndex("p_e2a0b48447439d4efe_ix").on(t.public_id),
  uniqueIndex("p_9e9ca48f1e81e04d8e_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_8a4fcd3a4dc109ae93_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_9849144904d19892f3_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_3dac3abeac742a5526_ix").on(t.record_reference_id),
  index("p_10333849230e73e6ab_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_2e5feb296cd69a4a82_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_0c10ee012f0906867c_ix").on(t.data_space_id, t.prescription_item_id, t.id),
  index("p_4b0f1d06f570e6ead3_ix").on(t.data_space_id, t.stay_id, t.id).where(sql.raw("stay_id IS NOT NULL")),
  index("p_55c89fce3ff274be59_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_ca47a24c7ac64170eb_ck", sql.raw("reference_kind_key = 'hospital.administration_schedules'")),
  check("p_86a25f744a935ce64a_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_2160dc120d9330b0fe_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_820d6f4d476c0886df_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_ef28d40cc8101845f6_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_f566676f61ecfcde1a_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_dfac2ae9c699f4910e_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_db48dc5f7b26b6d84a_ck", sql.raw("\"intended_at\" IS NULL OR isfinite(\"intended_at\")")),
  check("p_bf9d37438cec52199e_ck", sql.raw("\"source_timing_context\" IS NULL OR btrim(\"source_timing_context\") <> ''")),
  check("p_e2511672c03d5ebe0b_ck", sql.raw("\"intended_quantity\" IS NULL OR \"intended_quantity\" NOT IN ('NaN'::numeric, 'Infinity'::numeric, '-Infinity'::numeric)")),
  check("p_5990d1d2184b242c45_ck", sql.raw("\"quantity_unit\" IS NULL OR btrim(\"quantity_unit\") <> ''")),
  check("p_cc4181a3e307f3c00c_ck", sql.raw("\"revision_context\" IS NULL OR btrim(\"revision_context\") <> ''")),
  check("p_40648d39d5c56d1b62_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_dd220efccca61e08f6_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_2bc284bf5f90f23c9b_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_fa1eabd14e36ca921d_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_68c5aefcbbdf1ffcb5_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_84a931c1f55cb9c39b_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_0ce3048a1dff4aa344_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_4e1aa3d32185dd80ad_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_fe7ed8c38f917203e9_fk","columns":["data_space_id","prescription_item_id"],"target":"clinical.prescription_items","targetColumns":["data_space_id","id"]},{"name":"p_cd63f31f8966bccce8_fk","columns":["data_space_id","stay_id"],"target":"clinical.inpatient_stays","targetColumns":["data_space_id","id"]},{"name":"p_767c676b1d105a9285_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_cd25675983402089d1_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("hospital.administration_schedules", administrationSchedules);
