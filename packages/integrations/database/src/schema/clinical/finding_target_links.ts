import { uuid, text, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { clinicalSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const findingTargetLinks = clinicalSchema.table("finding_target_links", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  source_issuer_party_id: uuid("source_issuer_party_id"),
  source_author_label: text("source_author_label"),
  finding_id: uuid("finding_id").notNull(),
  anatomical_target_id: uuid("anatomical_target_id").notNull(),
  association_basis: text("association_basis").notNull(),
  site_qualifier: text("site_qualifier"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
}, t => [
  primaryKey({ name: "p_a1563c0089f3a007f5_ck", columns: [t.id] }),
  uniqueIndex("p_77acd403d151eb9155_ix").on(t.public_id),
  uniqueIndex("p_f63bc0e1cfcf7c20fd_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_45a84f1d630540e3d9_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_2fd36033b060f79057_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_71c280b841bae6a6fb_ix").on(t.record_reference_id),
  index("p_3978805ddb893597c9_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_efead4803bbc02a92c_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_4c8c34e7d9c88885ac_ix").on(t.data_space_id, t.source_issuer_party_id, t.id).where(sql.raw("source_issuer_party_id IS NOT NULL")),
  index("p_6b2593a083a731e056_ix").on(t.data_space_id, t.finding_id, t.id),
  index("p_d80851076e913e7f61_ix").on(t.data_space_id, t.anatomical_target_id, t.id),
  index("p_87a0ad20bc059e07c6_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_07e0b14f4dc565b142_ck", sql.raw("reference_kind_key = 'clinical.finding_target_links'")),
  check("p_2f9d6b7468159612e1_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_e3a8f432721c9cb8c9_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_a6fec81fe6cc507d9e_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_0d5f7510be01d216ef_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_035efc7d09e9212a96_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_8a3e2160cd024954c1_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_5f9cda96710a2684a8_ck", sql.raw("\"source_author_label\" IS NULL OR btrim(\"source_author_label\") <> ''")),
  check("p_b026f5715987109b27_ck", sql.raw("\"association_basis\" IS NULL OR btrim(\"association_basis\") <> ''")),
  check("p_1afc02f0e9c9c0f23a_ck", sql.raw("\"site_qualifier\" IS NULL OR btrim(\"site_qualifier\") <> ''")),
  check("p_0a6052567b307dc96a_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  ...foreignKeys(t, [{"name":"p_ae6425d678165d45a6_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_10544a712772e3647c_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_79a08c8c1bfc0b443f_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_5282de0e7c54544668_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_25f8a6853ba0a1e5a5_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_dda912a89219b3c634_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_77f6c3b732ebf3c16f_fk","columns":["data_space_id","source_issuer_party_id"],"target":"organisation.parties","targetColumns":["data_space_id","id"]},{"name":"p_9d32ef08720bb68f87_fk","columns":["data_space_id","finding_id"],"target":"clinical.findings","targetColumns":["data_space_id","id"]},{"name":"p_02d440f7ce6f3063e7_fk","columns":["data_space_id","anatomical_target_id"],"target":"clinical.anatomical_targets","targetColumns":["data_space_id","id"]},{"name":"p_172f22894f0ca67fff_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_51189d29d2bcc96e46_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("clinical.finding_target_links", findingTargetLinks);
