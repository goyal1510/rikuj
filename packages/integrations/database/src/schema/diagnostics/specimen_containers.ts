import { uuid, text, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { diagnosticsSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const specimenContainers = diagnosticsSchema.table("specimen_containers", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  container_reference: text("container_reference"),
  container_kind: text("container_kind").notNull(),
  label_context: text("label_context"),
  received_condition: text("received_condition"),
  specimen_id: uuid("specimen_id").notNull(),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  container_kind_version_id: uuid("container_kind_version_id").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
}, t => [
  primaryKey({ name: "p_e3268fb498eb3c6130_ck", columns: [t.id] }),
  uniqueIndex("p_bd8f84356b9187588d_ix").on(t.public_id),
  uniqueIndex("p_d52e0eb29abc9b9d3f_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_9a19ded576480ace7f_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_2030ede9d1a251adb3_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_7eee6f890494b27c4f_ix").on(t.record_reference_id),
  index("p_c655a4afcab241c781_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_3c9b12ebe9d0be770b_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_62ed3ad294c7bbdd7f_ix").on(t.data_space_id, t.specimen_id, t.id),
  index("p_36659d49bcf1230275_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_89fec520766cd3c4f9_ck", sql.raw("reference_kind_key = 'diagnostics.specimen_containers'")),
  check("p_2ecd565ae7395bba25_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_193ff026508d2930a3_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_51b2b6d69c90f9af4b_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_f4669143f544db20d7_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_c96038193b0d25a7bb_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_9ce1070523ba01c629_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_c16e1d3c6ed19152f6_ck", sql.raw("\"container_reference\" IS NULL OR btrim(\"container_reference\") <> ''")),
  check("p_59922c64b0f99c2d8a_ck", sql.raw("\"container_kind\" IS NULL OR btrim(\"container_kind\") <> ''")),
  check("p_974ae5c8c26ebb341d_ck", sql.raw("\"label_context\" IS NULL OR btrim(\"label_context\") <> ''")),
  check("p_0b5fdcd3ab15ca54a3_ck", sql.raw("\"received_condition\" IS NULL OR btrim(\"received_condition\") <> ''")),
  check("p_9e46b7007fc403929f_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  ...foreignKeys(t, [{"name":"p_05b43eee3f6e8fd676_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_1d6f337e459f5281e6_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_5b3972b0d6199dd673_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_ac92b18866eb32c8f7_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_0a4b5dd7de06d0d755_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_4346f7b060be9fb748_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_3c5f1b0000598393ac_fk","columns":["data_space_id","specimen_id"],"target":"diagnostics.specimens","targetColumns":["data_space_id","id"]},{"name":"p_6434b4e80ba7210a74_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_c8d01f18154773a4d6_fk","columns":["container_kind_version_id","container_kind"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]},{"name":"p_b298da88d27429d155_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("diagnostics.specimen_containers", specimenContainers);
