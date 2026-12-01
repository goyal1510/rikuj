import { uuid, text, date, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { fundingSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const participationPeriods = fundingSchema.table("participation_periods", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  participation_kind: text("participation_kind").notNull(),
  effective_from: date("effective_from", { mode: "string" }),
  effective_until: date("effective_until", { mode: "string" }),
  source_decision_reference: text("source_decision_reference"),
  recorded_state: text("recorded_state"),
  payer_id: uuid("payer_id").notNull(),
  facility_id: uuid("facility_id"),
  credential_id: uuid("credential_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  participation_kind_version_id: uuid("participation_kind_version_id").notNull(),
  recorded_state_version_id: uuid("recorded_state_version_id"),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_fb332023f8e28673a4_ck", columns: [t.id] }),
  uniqueIndex("p_5b1f33d0261de1d999_ix").on(t.public_id),
  uniqueIndex("p_cf526edd89052ae31b_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_dee97b9bd5b2213f51_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_b05b23b39a777d460d_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_42fd7bb0000c69de09_ix").on(t.record_reference_id),
  index("p_902de7380510886b49_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_fd126fded289c45ea4_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_49039a7e5a0d641456_ix").on(t.data_space_id, t.payer_id, t.id),
  index("p_7590337ca0b1968074_ix").on(t.data_space_id, t.facility_id, t.id).where(sql.raw("facility_id IS NOT NULL")),
  index("p_6f943db8666e4485c5_ix").on(t.data_space_id, t.credential_id, t.id).where(sql.raw("credential_id IS NOT NULL")),
  index("p_fc83773cf9947dd088_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_d50698abf4d349e26f_ck", sql.raw("reference_kind_key = 'funding.participation_periods'")),
  check("p_23bd5f7678e908dbe7_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_0a9a79c3d521688f4e_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_9e51d8de0ddff79b7c_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_7ca514fbe84794aeaf_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_aa5b8c49ca5c559079_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_cec6bee0259bca91de_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_a274926a93ca3b982a_ck", sql.raw("\"participation_kind\" IS NULL OR btrim(\"participation_kind\") <> ''")),
  check("p_50a27449455c5557ab_ck", sql.raw("\"effective_from\" IS NULL OR isfinite(\"effective_from\")")),
  check("p_94788d0f1d4ed15336_ck", sql.raw("\"effective_until\" IS NULL OR isfinite(\"effective_until\")")),
  check("p_0ee8e59d71158f45cd_ck", sql.raw("\"source_decision_reference\" IS NULL OR btrim(\"source_decision_reference\") <> ''")),
  check("p_2b28f79936aa1e60ed_ck", sql.raw("\"recorded_state\" IS NULL OR btrim(\"recorded_state\") <> ''")),
  check("p_ebbbedfef0582740d8_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_9e9e14c74a7ed70e03_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  check("p_a01a432b6c1217eae7_ck", sql.raw("\"effective_until\" IS NULL OR \"effective_from\" IS NULL OR \"effective_until\" > \"effective_from\"")),
  ...foreignKeys(t, [{"name":"p_72cc981e8609b96c27_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_4dc8181458612565c2_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_c6b6e4085b9c515b67_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_de09b33007c70af7a8_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_e7fe5510825c8b2248_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_1e6b5a0a57d8a5925f_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_5bc3cd1d8b2b1c3faa_fk","columns":["data_space_id","payer_id"],"target":"funding.payer_registry","targetColumns":["data_space_id","id"]},{"name":"p_006cdd1859274cdcd2_fk","columns":["data_space_id","facility_id"],"target":"organisation.facilities","targetColumns":["data_space_id","id"]},{"name":"p_181c9eba6aa2b2d02e_fk","columns":["data_space_id","credential_id"],"target":"organisation.professional_credentials","targetColumns":["data_space_id","id"]},{"name":"p_58fe7bb45d78eb6954_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_2250af85b26509b95a_fk","columns":["participation_kind_version_id","participation_kind"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]},{"name":"p_fc15cfc26b68f6607c_fk","columns":["recorded_state_version_id","recorded_state"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]},{"name":"p_fc23df8e43a0b0d6ed_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("funding.participation_periods", participationPeriods);
