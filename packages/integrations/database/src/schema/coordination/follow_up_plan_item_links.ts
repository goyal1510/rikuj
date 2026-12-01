import { uuid, text, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { coordinationSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const followUpPlanItemLinks = coordinationSchema.table("follow_up_plan_item_links", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  source_issuer_party_id: uuid("source_issuer_party_id"),
  source_author_label: text("source_author_label"),
  follow_up_item_id: uuid("follow_up_item_id").notNull(),
  plan_item_version_id: uuid("plan_item_version_id").notNull(),
  association_basis: text("association_basis").notNull(),
  remaining_scope_note: text("remaining_scope_note").notNull(),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
}, t => [
  primaryKey({ name: "p_d97218f0720288232b_ck", columns: [t.id] }),
  uniqueIndex("p_2ff460cabf060a46f2_ix").on(t.public_id),
  uniqueIndex("p_75295fdd0b4bdc9b3c_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_aa0da5e6e0b55fe23f_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_b202ec0d932229e236_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_dd2fea2daae3aa1d4f_ix").on(t.record_reference_id),
  index("p_b394c2540c7947ce09_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_42c6d08d3c2e3eb9b5_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_c5768f7b25e9b4eaad_ix").on(t.data_space_id, t.source_issuer_party_id, t.id).where(sql.raw("source_issuer_party_id IS NOT NULL")),
  index("p_ba120abb9652d2751c_ix").on(t.data_space_id, t.follow_up_item_id, t.id),
  index("p_6c50eb09f559dad52c_ix").on(t.data_space_id, t.plan_item_version_id, t.id),
  index("p_dd1094ea09307eb4b3_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_9fd8d57b53ca922bc2_ck", sql.raw("reference_kind_key = 'coordination.follow_up_plan_item_links'")),
  check("p_e35b3cba01257da62c_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_55afedee5d67c3dda5_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_627fc885dbe3c3b38f_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_d8e2d4492685ac74a2_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_da64e702ab1aaec0c5_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_fabd44a11f11d3d175_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_a6e3a4bfc76e573f06_ck", sql.raw("\"source_author_label\" IS NULL OR btrim(\"source_author_label\") <> ''")),
  check("p_68aff0fc9f4c95b449_ck", sql.raw("\"association_basis\" IS NULL OR btrim(\"association_basis\") <> ''")),
  check("p_5e7564a74d3f89cd09_ck", sql.raw("\"remaining_scope_note\" IS NULL OR btrim(\"remaining_scope_note\") <> ''")),
  check("p_7e6b82062cfc3d7046_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  ...foreignKeys(t, [{"name":"p_e261e50a036a41ae08_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_6e71ea1e973552d715_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_22ef6629f64411fedb_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_25caab3d3096ac5c5f_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_3805f3e3b5c5006bf7_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_ec21fb9bf95bc33a40_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_f12c7d25d5621c7ca6_fk","columns":["data_space_id","source_issuer_party_id"],"target":"organisation.parties","targetColumns":["data_space_id","id"]},{"name":"p_b59900140835d6ac7b_fk","columns":["data_space_id","follow_up_item_id"],"target":"coordination.follow_up_items","targetColumns":["data_space_id","id"]},{"name":"p_a20c96fab280b5a88c_fk","columns":["data_space_id","plan_item_version_id"],"target":"clinical.plan_item_versions","targetColumns":["data_space_id","id"]},{"name":"p_d5ba3bcd77f53e64ff_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_197b3f093f1eec8f1e_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("coordination.follow_up_plan_item_links", followUpPlanItemLinks);
