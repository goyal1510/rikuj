import { uuid, text, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { schedulingSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const sessionOfferLinks = schedulingSchema.table("session_offer_links", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_issuer_party_id: uuid("source_issuer_party_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_author_label: text("source_author_label"),
  service_session_id: uuid("service_session_id").notNull(),
  service_offer_id: uuid("service_offer_id").notNull(),
  association_basis: text("association_basis").notNull(),
  intended_scope_note: text("intended_scope_note").notNull(),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
}, t => [
  primaryKey({ name: "p_9c9d6cc42524f5d1be_ck", columns: [t.id] }),
  uniqueIndex("p_36fbcc97de24937e4a_ix").on(t.public_id),
  uniqueIndex("p_f5316b068b5bf31dbb_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_346355512a6b414659_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_396924f00d78a9148d_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_6a960a759824639c2f_ix").on(t.record_reference_id),
  index("p_08044b3ad68ff9d988_ix").on(t.data_space_id, t.source_issuer_party_id, t.id).where(sql.raw("source_issuer_party_id IS NOT NULL")),
  index("p_84d84df96b9dd387a5_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_4f8f78fe1873628304_ix").on(t.data_space_id, t.service_offer_id, t.id),
  index("p_e2a709d4964d3da8bf_ix").on(t.data_space_id, t.created_at, t.id),
  uniqueIndex("p_cdebf2797ef0a08297_ix").on(t.data_space_id, t.service_session_id, t.service_offer_id),
  check("p_5d2f02e3dd38c62eaf_ck", sql.raw("(get_byte(uuid_send(id), 6) >> 4) = 7 AND (get_byte(uuid_send(id), 8) & 192) = 128")),
  check("p_a7b355cde0a645c7a6_ck", sql.raw("public_sequence > 0 AND row_version > 0 AND updated_at >= created_at")),
  check("p_7ad7e4af354c10d628_ck", sql.raw("(record_origin_code IS NULL) = (record_origin_code_version_id IS NULL)")),
  check("p_ec4c96faa2e1947c47_ck", sql.raw("btrim(\"public_id\") <> ''")),
  check("p_ac9a2d551c7f6c77f7_ck", sql.raw("btrim(\"record_origin_code\") <> ''")),
  check("p_b8f1f712f3ef1db5bb_ck", sql.raw("btrim(\"association_basis\") <> ''")),
  check("p_a6cc977fb3c30c0289_ck", sql.raw("btrim(\"intended_scope_note\") <> ''")),
  check("p_4c50e8810e8983de03_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_c9554054c4d56ee9e4_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_802ef1be7f87f6275e_ck", sql.raw("reference_kind_key = 'scheduling.session_offer_links'")),
  check("p_0f2f6ef54429fee18a_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_6ca1a6f4316b2031de_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_6ebb75468a966339bc_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_a5e2eb1305721c86df_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_bb16a85dc6b1822b2e_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_7829063a6b5a72a9f9_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_1860b16a70d6e03e3e_ck", sql.raw("\"source_author_label\" IS NULL OR btrim(\"source_author_label\") <> ''")),
  check("p_2288223703f39a44f0_ck", sql.raw("\"association_basis\" IS NULL OR btrim(\"association_basis\") <> ''")),
  check("p_87ceba8bdd7a5e47f4_ck", sql.raw("\"intended_scope_note\" IS NULL OR btrim(\"intended_scope_note\") <> ''")),
  check("p_f85911762a44f2a4a6_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  ...foreignKeys(t, [{"name":"p_d12a938812059d523c_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_71813f5cd472930ef4_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_af65b6029b8e25a384_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_12370ca6ddd125476a_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_13dfe9fd2eb331837a_fk","columns":["data_space_id","source_issuer_party_id"],"target":"organisation.parties","targetColumns":["data_space_id","id"]},{"name":"p_835a37dbbd92cb9645_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_1fde66a71717ba26f0_fk","columns":["data_space_id","service_session_id"],"target":"scheduling.service_sessions","targetColumns":["data_space_id","id"]},{"name":"p_c8b84ddf1a12806f5d_fk","columns":["data_space_id","service_offer_id"],"target":"organisation.service_offers","targetColumns":["data_space_id","id"]},{"name":"p_d0a5431fa68a6cf12c_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_b4991cc441ae921423_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("scheduling.session_offer_links", sessionOfferLinks);
