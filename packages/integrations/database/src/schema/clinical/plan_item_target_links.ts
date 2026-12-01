import { uuid, text, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { clinicalSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const planItemTargetLinks = clinicalSchema.table("plan_item_target_links", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  source_issuer_party_id: uuid("source_issuer_party_id"),
  source_author_label: text("source_author_label"),
  plan_item_version_id: uuid("plan_item_version_id").notNull(),
  anatomical_target_id: uuid("anatomical_target_id").notNull(),
  association_basis: text("association_basis").notNull(),
  intended_scope_note: text("intended_scope_note").notNull(),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
}, t => [
  primaryKey({ name: "p_06bb3b509a1b4889a0_ck", columns: [t.id] }),
  uniqueIndex("p_5af11531ea38c25975_ix").on(t.public_id),
  uniqueIndex("p_56c6fe90d73d2b6663_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_e9fce47418a8d0399f_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_ed68f229b30363428f_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_3cec661f653527ef98_ix").on(t.record_reference_id),
  index("p_3621c4304645129096_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_0cbd26c2431b6778ea_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_ba8de1c904379e822a_ix").on(t.data_space_id, t.source_issuer_party_id, t.id).where(sql.raw("source_issuer_party_id IS NOT NULL")),
  index("p_415d530845eec2af18_ix").on(t.data_space_id, t.plan_item_version_id, t.id),
  index("p_7009f51ab8380109b1_ix").on(t.data_space_id, t.anatomical_target_id, t.id),
  index("p_c73f216fa619dc0bb8_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_49ce40c28b35e986e7_ck", sql.raw("reference_kind_key = 'clinical.plan_item_target_links'")),
  check("p_3bb7ca35b9889d0bd8_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_4b00463affb926461a_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_34c16300f0d12bf617_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_84ce1ed242d5770433_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_efd5e760980db79491_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_32b8816ac0238910e4_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_97aa1a600f34b815b7_ck", sql.raw("\"source_author_label\" IS NULL OR btrim(\"source_author_label\") <> ''")),
  check("p_0c818905797b6ad1db_ck", sql.raw("\"association_basis\" IS NULL OR btrim(\"association_basis\") <> ''")),
  check("p_5e4d5d4b369e3cc32c_ck", sql.raw("\"intended_scope_note\" IS NULL OR btrim(\"intended_scope_note\") <> ''")),
  check("p_3b719e411ea1db8723_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  ...foreignKeys(t, [{"name":"p_7e80fd4095de3ca0e0_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_a877eb69b3485c42f2_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_e0ad85d35ebcf841c4_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_8fe9698136d25bb237_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_adb8ddfc32b7654014_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_58d2330d1873266150_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_203aff435725d638f3_fk","columns":["data_space_id","source_issuer_party_id"],"target":"organisation.parties","targetColumns":["data_space_id","id"]},{"name":"p_64081e81e4c7cf6a65_fk","columns":["data_space_id","plan_item_version_id"],"target":"clinical.plan_item_versions","targetColumns":["data_space_id","id"]},{"name":"p_02f695e2cab7e441f4_fk","columns":["data_space_id","anatomical_target_id"],"target":"clinical.anatomical_targets","targetColumns":["data_space_id","id"]},{"name":"p_f81bda404ea384a29d_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_67838c8cf613f9d139_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("clinical.plan_item_target_links", planItemTargetLinks);
