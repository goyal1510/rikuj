import { uuid, text, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { clinicalSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const workEvidenceLinks = clinicalSchema.table("work_evidence_links", {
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
  evidence_version_id: uuid("evidence_version_id").notNull(),
  association_basis: text("association_basis").notNull(),
  evidence_role_code: text("evidence_role_code").notNull(),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  evidence_role_code_version_id: uuid("evidence_role_code_version_id").notNull(),
}, t => [
  primaryKey({ name: "p_1e6062865488aef0a3_ck", columns: [t.id] }),
  uniqueIndex("p_c5297e1ab08fae85cd_ix").on(t.public_id),
  uniqueIndex("p_0e263979f77ab5d775_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_625290ea6f779eb9a7_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_2d34c805bb9ee64e77_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_2af6e155106548eebe_ix").on(t.record_reference_id),
  index("p_1001721361319995d0_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_a5f227f43f5a693a33_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_f47b5db38bb0e8e0db_ix").on(t.data_space_id, t.source_issuer_party_id, t.id).where(sql.raw("source_issuer_party_id IS NOT NULL")),
  index("p_c2284dbe7af0ed6c8d_ix").on(t.data_space_id, t.performed_work_id, t.id),
  index("p_a02089af81145ebbee_ix").on(t.data_space_id, t.evidence_version_id, t.id),
  index("p_66f59758623d157035_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_2234ca11db6abce0cb_ck", sql.raw("reference_kind_key = 'clinical.work_evidence_links'")),
  check("p_ca177b8847d3981090_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_d8be9d68c183db96c3_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_244259b7cb52a7e19a_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_34e690a6e3b2c4a90e_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_e5fbc257fc3ed52808_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_94d39e935024bc2667_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_8c07dadfd2d991b5cf_ck", sql.raw("\"source_author_label\" IS NULL OR btrim(\"source_author_label\") <> ''")),
  check("p_621778dcd747292960_ck", sql.raw("\"association_basis\" IS NULL OR btrim(\"association_basis\") <> ''")),
  check("p_e6f02eefffc87714c4_ck", sql.raw("\"evidence_role_code\" IS NULL OR btrim(\"evidence_role_code\") <> ''")),
  check("p_7febd1afc3c2c3fe35_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  ...foreignKeys(t, [{"name":"p_414f289568ffd21b24_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_45e563f9a3f7cb0105_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_451d5724e32622ee62_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_613cb2f90f99e654ec_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_266ac423490f2b9880_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_34b2445fb2c2743029_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_f35552aa50af3780c5_fk","columns":["data_space_id","source_issuer_party_id"],"target":"organisation.parties","targetColumns":["data_space_id","id"]},{"name":"p_d843c790099f561e54_fk","columns":["data_space_id","performed_work_id"],"target":"clinical.performed_works","targetColumns":["data_space_id","id"]},{"name":"p_38bb6bb44cf16fe078_fk","columns":["data_space_id","evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_60526cdc92d09e980a_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_0f55a8f56aa84f9acf_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]},{"name":"p_536a531d98471744bf_fk","columns":["evidence_role_code_version_id","evidence_role_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("clinical.work_evidence_links", workEvidenceLinks);
