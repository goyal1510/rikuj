import { uuid, text, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { financeSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const chargeWorkLinks = financeSchema.table("charge_work_links", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  source_issuer_party_id: uuid("source_issuer_party_id"),
  source_author_label: text("source_author_label"),
  charge_item_id: uuid("charge_item_id").notNull(),
  performed_work_id: uuid("performed_work_id").notNull(),
  association_basis: text("association_basis").notNull(),
  supported_scope_note: text("supported_scope_note").notNull(),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
}, t => [
  primaryKey({ name: "p_831b25bc27aab775fb_ck", columns: [t.id] }),
  uniqueIndex("p_ee88f0c6dfc3921bf5_ix").on(t.public_id),
  uniqueIndex("p_775815301d785ca06c_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_9dc1c96db08a165518_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_acb72a24ed8e313749_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_0f30da8e71c5420d58_ix").on(t.record_reference_id),
  index("p_89c1a3bed508a90202_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_1cbdbf953e0641e86b_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_3f3e1b151ca7263f97_ix").on(t.data_space_id, t.source_issuer_party_id, t.id).where(sql.raw("source_issuer_party_id IS NOT NULL")),
  index("p_fb9833e54df4bd76a4_ix").on(t.data_space_id, t.charge_item_id, t.id),
  index("p_1bf85b6e8c2f385bbe_ix").on(t.data_space_id, t.performed_work_id, t.id),
  index("p_5823077869707222c8_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_48626c61705bb0e170_ck", sql.raw("reference_kind_key = 'finance.charge_work_links'")),
  check("p_3270eed0072abcc0ff_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_ee119a60ba24891fb5_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_d1239d1a0aa1d9d631_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_67a540a4eececfcd48_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_675301ebddee71f7f7_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_338f634649df15112f_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_3063d8f9139bdeb47c_ck", sql.raw("\"source_author_label\" IS NULL OR btrim(\"source_author_label\") <> ''")),
  check("p_c9f23ebb300fde1bd3_ck", sql.raw("\"association_basis\" IS NULL OR btrim(\"association_basis\") <> ''")),
  check("p_cd564e569d9778f814_ck", sql.raw("\"supported_scope_note\" IS NULL OR btrim(\"supported_scope_note\") <> ''")),
  check("p_b93ddd947234f6d79f_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  ...foreignKeys(t, [{"name":"p_c60acdafe0dd3db292_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_4307dfca436ae49fb1_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_d5f834be57a1f653c6_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_578ed745c8e2e17085_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_48e5d3977746268822_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_b4b83af51f0c03928d_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_62fca46410b2ba9ef8_fk","columns":["data_space_id","source_issuer_party_id"],"target":"organisation.parties","targetColumns":["data_space_id","id"]},{"name":"p_128ee9ba6b35537c9e_fk","columns":["data_space_id","charge_item_id"],"target":"finance.charge_items","targetColumns":["data_space_id","id"]},{"name":"p_03236931fc2bf8a3fe_fk","columns":["data_space_id","performed_work_id"],"target":"clinical.performed_works","targetColumns":["data_space_id","id"]},{"name":"p_504493e38160d81d35_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_2625a0bace97bfcd0d_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("finance.charge_work_links", chargeWorkLinks);
