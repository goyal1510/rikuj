import { uuid, text, timestamp, numeric, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { clinicalSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const orderItemEvents = clinicalSchema.table("order_item_events", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  event_kind: text("event_kind").notNull(),
  occurred_at: timestamp("occurred_at", { withTimezone: true, precision: 6, mode: "string" }),
  affected_quantity: numeric("affected_quantity", { precision: 24, scale: 8 }),
  reason_text: text("reason_text"),
  order_item_id: uuid("order_item_id").notNull(),
  performed_work_id: uuid("performed_work_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  event_kind_version_id: uuid("event_kind_version_id").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_4d38b8ca18e721e78f_ck", columns: [t.id] }),
  uniqueIndex("p_319cb9a053e72cb626_ix").on(t.public_id),
  uniqueIndex("p_31c280078ee02218d8_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_00cbff16693b0ccb4c_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_6fba6070661eef1ad0_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_dfaad7e6a956dd8207_ix").on(t.record_reference_id),
  index("p_9f7d65c523b465d048_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_d74d5d1f0af880a367_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_f4ce3ae6c84ed87600_ix").on(t.data_space_id, t.order_item_id, t.id),
  index("p_deb85d83a0fd889c56_ix").on(t.data_space_id, t.performed_work_id, t.id).where(sql.raw("performed_work_id IS NOT NULL")),
  index("p_086725d752fe0eff47_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_b6f7d938bd17680910_ck", sql.raw("reference_kind_key = 'clinical.order_item_events'")),
  check("p_3ffa5b367c2ef821ec_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_6b95effc42f4884bdd_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_e93b5a9c86727f904e_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_a1a386669f0e396a24_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_f836c2af034f3f1dd5_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_f92e4ffb8dfd2a3244_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_23d8dc1c6597172ca5_ck", sql.raw("\"event_kind\" IS NULL OR btrim(\"event_kind\") <> ''")),
  check("p_e4e2a00adf86fee280_ck", sql.raw("\"occurred_at\" IS NULL OR isfinite(\"occurred_at\")")),
  check("p_8b1ee4d9cb00554c47_ck", sql.raw("\"affected_quantity\" IS NULL OR \"affected_quantity\" NOT IN ('NaN'::numeric, 'Infinity'::numeric, '-Infinity'::numeric)")),
  check("p_2745e99bfe04a086fa_ck", sql.raw("\"reason_text\" IS NULL OR btrim(\"reason_text\") <> ''")),
  check("p_78e62f30d8ce0c8728_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_07fce1b532b63c0033_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_219a8fed6838758679_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_fb3007f9a5709d729b_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_431c0747c13ad5e4ae_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_5c82a0d828f5349d03_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_37b4be12a33c364985_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_72674321f9d35b4c54_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_d55009a6de42099230_fk","columns":["data_space_id","order_item_id"],"target":"clinical.order_items","targetColumns":["data_space_id","id"]},{"name":"p_029de9ba7754c4f2a4_fk","columns":["data_space_id","performed_work_id"],"target":"clinical.performed_works","targetColumns":["data_space_id","id"]},{"name":"p_8ba27073174e77b53c_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_4d420a01fa7b4af000_fk","columns":["event_kind_version_id","event_kind"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]},{"name":"p_ef55b6acc76ca2c392_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("clinical.order_item_events", orderItemEvents);
