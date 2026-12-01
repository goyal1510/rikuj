import { uuid, text, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { hospitalSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const bedPositions = hospitalSchema.table("bed_positions", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  bed_label: text("bed_label").notNull(),
  bed_kind: text("bed_kind").notNull(),
  operational_from: text("operational_from"),
  operational_until: text("operational_until"),
  declared_capability_context: text("declared_capability_context"),
  location_id: uuid("location_id").notNull(),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  bed_kind_version_id: uuid("bed_kind_version_id").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
}, t => [
  primaryKey({ name: "p_76082c5dba1b038532_ck", columns: [t.id] }),
  uniqueIndex("p_99edb0db47b803d53a_ix").on(t.public_id),
  uniqueIndex("p_70a82fb2e89aa38089_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_36c8bec06df8bd234d_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_ffdf0fa191674e9f28_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_ba90a32890a3018ba3_ix").on(t.record_reference_id),
  index("p_34c24da9a9b258cc84_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_6ca965939dcafd6505_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_97dc36cc7d21148764_ix").on(t.data_space_id, t.location_id, t.id),
  index("p_b7ccf317d5e815bb41_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_e121bfd65c31f6f008_ck", sql.raw("reference_kind_key = 'hospital.bed_positions'")),
  check("p_8e8fe2dcb9bb869d3c_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_ad5ee83da332552687_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_d59cfb394f66d00d87_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_6c9ce475ca29b92e62_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_ad642fa549e87654ec_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_869fc5aa4a2aaac56d_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_ac484a6355b6d4905c_ck", sql.raw("\"bed_label\" IS NULL OR btrim(\"bed_label\") <> ''")),
  check("p_e9b77e7776a6173a39_ck", sql.raw("\"bed_kind\" IS NULL OR btrim(\"bed_kind\") <> ''")),
  check("p_668104170945567359_ck", sql.raw("\"operational_from\" IS NULL OR btrim(\"operational_from\") <> ''")),
  check("p_07b5bd87b028913a80_ck", sql.raw("\"operational_until\" IS NULL OR btrim(\"operational_until\") <> ''")),
  check("p_c4b6d73b9feb3b5aaa_ck", sql.raw("\"declared_capability_context\" IS NULL OR btrim(\"declared_capability_context\") <> ''")),
  check("p_01651755843dd915c4_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  ...foreignKeys(t, [{"name":"p_2a0d89098ac7d8b346_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_2760c7b4bd803680a8_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_5c150990103f58a092_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_2b82366fb8271d56c7_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_aa21bd03b78d64d600_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_c2864e7e173f2c71b7_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_656d0f8afeedd6b624_fk","columns":["data_space_id","location_id"],"target":"organisation.locations","targetColumns":["data_space_id","id"]},{"name":"p_9684b9dfb153eee9d5_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_87538c310db13fcb36_fk","columns":["bed_kind_version_id","bed_kind"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]},{"name":"p_72edbedff6ea5d34a2_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("hospital.bed_positions", bedPositions);
