import { uuid, text, date, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { financeSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const outreachHolds = financeSchema.table("outreach_holds", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  hold_reason: text("hold_reason").notNull(),
  effective_from: date("effective_from", { mode: "string" }),
  effective_until: date("effective_until", { mode: "string" }),
  clearing_basis: text("clearing_basis"),
  receivable_id: uuid("receivable_id").notNull(),
  dispute_id: uuid("dispute_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_1efcd250d80409d7f3_ck", columns: [t.id] }),
  uniqueIndex("p_65cf578ef354d0d983_ix").on(t.public_id),
  uniqueIndex("p_8a139212d9a8e23b42_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_cc4651874454eae65e_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_227d67b587983f1f2a_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_95a08aad72e2852834_ix").on(t.record_reference_id),
  index("p_014d28270ecce4ee30_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_3b3bb514a8ea69f8d0_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_c19480e60c3f718aba_ix").on(t.data_space_id, t.receivable_id, t.id),
  index("p_11d6cf2b0ba07002ea_ix").on(t.data_space_id, t.dispute_id, t.id).where(sql.raw("dispute_id IS NOT NULL")),
  index("p_c87f1384b2f80104aa_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_189c36fbb8fb4907e9_ck", sql.raw("reference_kind_key = 'finance.outreach_holds'")),
  check("p_76d2af75a3af79eb05_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_e660fbacbb3d21d91c_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_341c4ffbbc87134f66_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_5e7f7bde701ed59b9f_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_75bea1074fcfcc8d91_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_597af5f6ba90510c73_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_e2598e761ee528455e_ck", sql.raw("\"hold_reason\" IS NULL OR btrim(\"hold_reason\") <> ''")),
  check("p_9c5098638d83be74bd_ck", sql.raw("\"effective_from\" IS NULL OR isfinite(\"effective_from\")")),
  check("p_64b17a07dcb5fb8332_ck", sql.raw("\"effective_until\" IS NULL OR isfinite(\"effective_until\")")),
  check("p_d0cef1bb7670137456_ck", sql.raw("\"clearing_basis\" IS NULL OR btrim(\"clearing_basis\") <> ''")),
  check("p_adc22733e0649588ee_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_6e7a432dcbd4168502_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  check("p_e234a25032c5e3dc7e_ck", sql.raw("\"effective_until\" IS NULL OR \"effective_from\" IS NULL OR \"effective_until\" > \"effective_from\"")),
  ...foreignKeys(t, [{"name":"p_e2ce92523900ebddc8_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_d75e863b9a37b9e311_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_3aa1877e50eaeb54ff_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_64fe4f94a699647932_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_6b244d0e3126be3f8c_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_47d8ac19265202e6d7_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_1a4c0e842b147ad2b3_fk","columns":["data_space_id","receivable_id"],"target":"finance.receivable_items","targetColumns":["data_space_id","id"]},{"name":"p_b7c5b3fd7e0d87b745_fk","columns":["data_space_id","dispute_id"],"target":"finance.disputes","targetColumns":["data_space_id","id"]},{"name":"p_3cffe4e0b7b5e1cb91_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_62490a85bf6e60465d_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("finance.outreach_holds", outreachHolds);
