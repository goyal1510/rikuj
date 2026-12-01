import { uuid, text, timestamp, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { recordsSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns, bytea } from "../common.ts";

export const disclosureProposalVersions = recordsSchema.table("disclosure_proposal_versions", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  recipient_snapshot: text("recipient_snapshot").notNull(),
  purpose_text: text("purpose_text").notNull(),
  material_digest: bytea("material_digest").notNull(),
  sealed_at: timestamp("sealed_at", { withTimezone: true, precision: 6, mode: "string" }),
  expires_at: timestamp("expires_at", { withTimezone: true, precision: 6, mode: "string" }),
  request_id: uuid("request_id").notNull(),
  previous_version_id: uuid("previous_version_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_39dd3a422da876b9d0_ck", columns: [t.id] }),
  uniqueIndex("p_ea458848ced444fd62_ix").on(t.public_id),
  uniqueIndex("p_f6cc79fd0bdd52a4b8_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_318464c08acef2c052_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_45a88f9e431cdc60ea_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_ac4dc8d0451ba32f77_ix").on(t.record_reference_id),
  index("p_5f01331a2abd622c67_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_50f4abaeb680623b6f_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_1648a768d967a004bd_ix").on(t.data_space_id, t.request_id, t.id),
  index("p_8d4072d656acbe65b3_ix").on(t.data_space_id, t.previous_version_id, t.id).where(sql.raw("previous_version_id IS NOT NULL")),
  index("p_ac08dfc8e9409ba229_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_95d2eea8ea8e59c1e7_ck", sql.raw("reference_kind_key = 'records.disclosure_proposal_versions'")),
  check("p_3a4f8b1a025b436e22_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_a63ac2da4381d2eb73_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_7d80dc72178d1dbe43_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_6acd4729286feea6d1_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_177d2799251d048c30_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_e061deb7e1e181333e_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_a8e1f61cf625e6cd38_ck", sql.raw("\"recipient_snapshot\" IS NULL OR btrim(\"recipient_snapshot\") <> ''")),
  check("p_63842d6e369586095e_ck", sql.raw("\"purpose_text\" IS NULL OR btrim(\"purpose_text\") <> ''")),
  check("p_e41f4721f9560fe142_ck", sql.raw("\"sealed_at\" IS NULL OR isfinite(\"sealed_at\")")),
  check("p_d2ed9ae3746c2d8aba_ck", sql.raw("\"expires_at\" IS NULL OR isfinite(\"expires_at\")")),
  check("p_9730b8edcf9e645967_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_6caff7eec0a1d5773c_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_611d5cc02ff6b4b962_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_f06a5e9abaf33994fa_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_6c087e3fa7331c8d1f_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_da7649db19a35a48b8_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_1e3e618c13d4d89027_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_0eca65a5285e9fbf42_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_14a0637ffefcff354e_fk","columns":["data_space_id","request_id"],"target":"records.disclosure_requests","targetColumns":["data_space_id","id"]},{"name":"p_77803e450112e9bafd_fk","columns":["data_space_id","previous_version_id"],"target":"records.disclosure_proposal_versions","targetColumns":["data_space_id","id"]},{"name":"p_8f44b16469ad4a7dd4_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_becbe569f3f92e49ac_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("records.disclosure_proposal_versions", disclosureProposalVersions);
