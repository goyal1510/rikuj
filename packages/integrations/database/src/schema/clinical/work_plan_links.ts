import { uuid, text, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { clinicalSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const workPlanLinks = clinicalSchema.table("work_plan_links", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  source_issuer_party_id: uuid("source_issuer_party_id"),
  source_author_label: text("source_author_label"),
  performed_work_id: uuid("performed_work_id").notNull(),
  plan_item_version_id: uuid("plan_item_version_id").notNull(),
  link_purpose_code: text("link_purpose_code").notNull(),
  fulfilled_scope_note: text("fulfilled_scope_note").notNull(),
  association_basis: text("association_basis").notNull(),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  link_purpose_code_version_id: uuid("link_purpose_code_version_id").notNull(),
}, t => [
  primaryKey({ name: "p_b024861bd138165012_ck", columns: [t.id] }),
  uniqueIndex("p_f0d2a76afd66e1b30f_ix").on(t.public_id),
  uniqueIndex("p_19cc86a4b07c2118fd_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_5b0bb10d12da00ff58_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_5e9b8943b7441931a5_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_42a550e5a2bd7e47ee_ix").on(t.record_reference_id),
  index("p_9a8f0c5099d945119c_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_1efd713914fd436d16_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_c73324749bb946bf10_ix").on(t.data_space_id, t.source_issuer_party_id, t.id).where(sql.raw("source_issuer_party_id IS NOT NULL")),
  index("p_17e9a3d631e3d2f294_ix").on(t.data_space_id, t.performed_work_id, t.id),
  index("p_ec6ab3409ca7ef0b2f_ix").on(t.data_space_id, t.plan_item_version_id, t.id),
  index("p_5d6d3749a79b361f6a_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_1baf0433386833323d_ck", sql.raw("reference_kind_key = 'clinical.work_plan_links'")),
  check("p_58df5146f13ffa3251_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_f48e370a2f4f631bac_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_e7b86d7360e9020b82_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_67494eb578b38d5fc0_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_ad8fc911ead4435f44_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_365ae209278f9c4adf_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_5f7379804e6906e94f_ck", sql.raw("\"source_author_label\" IS NULL OR btrim(\"source_author_label\") <> ''")),
  check("p_09e4f5d6a0c77e8aa2_ck", sql.raw("\"link_purpose_code\" IS NULL OR btrim(\"link_purpose_code\") <> ''")),
  check("p_a932211a36aa1c6943_ck", sql.raw("\"fulfilled_scope_note\" IS NULL OR btrim(\"fulfilled_scope_note\") <> ''")),
  check("p_f10699f7f4266fcfda_ck", sql.raw("\"association_basis\" IS NULL OR btrim(\"association_basis\") <> ''")),
  check("p_6c608b936b929df9c2_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  ...foreignKeys(t, [{"name":"p_6c4c28a8d0b890f19b_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_0c73c7887401d0e2c3_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_ef48638eaffe3a66fd_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_9abb038743f65adb43_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_9d3f573627b311af56_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_51fad754d1bd0d9f4d_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_9bb75929edc58c41de_fk","columns":["data_space_id","source_issuer_party_id"],"target":"organisation.parties","targetColumns":["data_space_id","id"]},{"name":"p_1ac06f6adf3343e81f_fk","columns":["data_space_id","performed_work_id"],"target":"clinical.performed_works","targetColumns":["data_space_id","id"]},{"name":"p_e1f6a30978ac86467b_fk","columns":["data_space_id","plan_item_version_id"],"target":"clinical.plan_item_versions","targetColumns":["data_space_id","id"]},{"name":"p_56fe6826dfb8971770_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_04781f8fad054553ba_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]},{"name":"p_01bec536978f91da14_fk","columns":["link_purpose_code_version_id","link_purpose_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("clinical.work_plan_links", workPlanLinks);
