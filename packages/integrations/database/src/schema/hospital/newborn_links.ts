import { uuid, text, timestamp, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { hospitalSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const newbornLinks = hospitalSchema.table("newborn_links", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  source_birth_order: text("source_birth_order"),
  relationship_basis: text("relationship_basis"),
  linked_at: timestamp("linked_at", { withTimezone: true, precision: 6, mode: "string" }),
  delivery_event_id: uuid("delivery_event_id").notNull(),
  newborn_patient_id: uuid("newborn_patient_id").notNull(),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_b059bf6d530e0ed4ec_ck", columns: [t.id] }),
  uniqueIndex("p_7f056cd375b2b4d8dd_ix").on(t.public_id),
  uniqueIndex("p_8ce57ccb693640ad16_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_392fc168b0018290a1_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_5cd1fe6473827a03f1_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_f774f128bdd1d69ce4_ix").on(t.record_reference_id),
  index("p_a249998814648b34a3_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_bd75f4284e0c62247b_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_2b95c3bd868bb50f22_ix").on(t.data_space_id, t.delivery_event_id, t.id),
  index("p_5081cc4845126d033b_ix").on(t.data_space_id, t.newborn_patient_id, t.id),
  index("p_11a7da1a1ed7b1c544_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_382012ea3ed23d2497_ck", sql.raw("reference_kind_key = 'hospital.newborn_links'")),
  check("p_99cb7af80d7de56e93_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_b010b015ce7c0510df_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_b2d54fe6a90b4033a4_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_0fb0985e2dc1767d71_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_d6c43ca0212b3c4b61_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_938d3575e7d0f78d64_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_83af887a12bf4d39b6_ck", sql.raw("\"source_birth_order\" IS NULL OR btrim(\"source_birth_order\") <> ''")),
  check("p_12ec975db398cdcbc0_ck", sql.raw("\"relationship_basis\" IS NULL OR btrim(\"relationship_basis\") <> ''")),
  check("p_b28f2cbddb71ad8c39_ck", sql.raw("\"linked_at\" IS NULL OR isfinite(\"linked_at\")")),
  check("p_18b5ca56b585dcd8a6_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_d248e6e892749ec17a_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_beb6bba996728dd4f2_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_2f9fd6e348e0cd0c48_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_8a40b0492124232b44_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_286d0db7278cd09434_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_68bf7854927acc4de0_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_4b9dbb5a38d671d186_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_3efab5a01aa42c9a7a_fk","columns":["data_space_id","delivery_event_id"],"target":"hospital.delivery_events","targetColumns":["data_space_id","id"]},{"name":"p_4e17cb9a2acfe6b0e6_fk","columns":["data_space_id","newborn_patient_id"],"target":"patient.patient_records","targetColumns":["data_space_id","id"]},{"name":"p_23fe724e66edf619d0_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_9facbf264d31b095d7_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("hospital.newborn_links", newbornLinks);
