import { uuid, text, timestamp, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { bloodSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const componentEvents = bloodSchema.table("component_events", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  event_kind: text("event_kind").notNull(),
  occurred_at: timestamp("occurred_at", { withTimezone: true, precision: 6, mode: "string" }),
  condition_context: text("condition_context"),
  recipient_context: text("recipient_context"),
  component_id: uuid("component_id").notNull(),
  request_id: uuid("request_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  event_kind_version_id: uuid("event_kind_version_id").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_4f251a498ea19d2d6f_ck", columns: [t.id] }),
  uniqueIndex("p_d3f98fa1153a3a7dc6_ix").on(t.public_id),
  uniqueIndex("p_f8d28c58061c3fe71d_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_9a00a8ccd2bca94c04_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_7a6e22f44e39de8ea2_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_58323c4046b25ce8d5_ix").on(t.record_reference_id),
  index("p_d1cb24180bc674e643_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_276947ab36e74cf3ec_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_a9c9ed49d8916ae6f7_ix").on(t.data_space_id, t.component_id, t.id),
  index("p_f1685c96c946d00d22_ix").on(t.data_space_id, t.request_id, t.id).where(sql.raw("request_id IS NOT NULL")),
  index("p_abea82e0f74baa8649_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_a502bd6bd6e5868446_ck", sql.raw("reference_kind_key = 'blood.component_events'")),
  check("p_7b9236409b2f1f1f75_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_0372cdd2fbd46e58c3_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_c23e96b0246b9dd15d_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_6c22ddbea55eb3f055_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_da155a7a27c059dc80_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_90102c7c5e1ae5b403_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_69537a73a3a7e3a8f7_ck", sql.raw("\"event_kind\" IS NULL OR btrim(\"event_kind\") <> ''")),
  check("p_30103873dcd2f3891e_ck", sql.raw("\"occurred_at\" IS NULL OR isfinite(\"occurred_at\")")),
  check("p_69bfc789f4a443475b_ck", sql.raw("\"condition_context\" IS NULL OR btrim(\"condition_context\") <> ''")),
  check("p_cd08963ba7a9f2b72b_ck", sql.raw("\"recipient_context\" IS NULL OR btrim(\"recipient_context\") <> ''")),
  check("p_4864944b82a1640d80_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_78deb1cb356b640c33_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_0c44c3cc6d14e4ef2e_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_44d5ea201eeafa6c7d_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_78c01dfbc1da89b8f4_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_4a8a06e433e39c9ba8_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_dfff95f4b74298f8c2_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_9ce33c8e0416724fca_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_00dcf54dbc6be043b8_fk","columns":["data_space_id","component_id"],"target":"blood.components","targetColumns":["data_space_id","id"]},{"name":"p_e9c2b138257470e07e_fk","columns":["data_space_id","request_id"],"target":"blood.compatibility_requests","targetColumns":["data_space_id","id"]},{"name":"p_0446886d3d16d26da3_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_d96558378bbcbeb26f_fk","columns":["event_kind_version_id","event_kind"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]},{"name":"p_9a82336623f25ea25f_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("blood.component_events", componentEvents);
