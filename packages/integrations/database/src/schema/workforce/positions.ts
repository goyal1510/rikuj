import { uuid, text, timestamp, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { workforceSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const positions = workforceSchema.table("positions", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  title: text("title").notNull(),
  required_scope: text("required_scope").notNull(),
  openings_context: text("openings_context"),
  planned_start: timestamp("planned_start", { withTimezone: true, precision: 6, mode: "string" }),
  engagement_kind: text("engagement_kind").notNull(),
  facility_id: uuid("facility_id").notNull(),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  engagement_kind_version_id: uuid("engagement_kind_version_id").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_c53d9dd6cd2cf17e30_ck", columns: [t.id] }),
  uniqueIndex("p_d5fbe3b90760260ce0_ix").on(t.public_id),
  uniqueIndex("p_e8a8a894a085a7a40b_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_b10a33ae34ed12c590_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_bf78f66fdef519226b_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_9332cc847b102532a3_ix").on(t.record_reference_id),
  index("p_f944c876843ea9900e_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_4cd2be08fd748f316b_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_8236a7dc65fbc242b7_ix").on(t.data_space_id, t.facility_id, t.id),
  index("p_6aca2b737903b74d40_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_9d8780dcda0bd2da75_ck", sql.raw("reference_kind_key = 'workforce.positions'")),
  check("p_2cc7ea7d666797066e_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_46fc4376f20347fb14_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_0ef11b2156b6023e1b_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_03b5bc264de0e55e75_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_aafdf86f49fcd700e3_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_28811ea3a9cb2bbe3d_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_6841c49e0bcbd41a3b_ck", sql.raw("\"title\" IS NULL OR btrim(\"title\") <> ''")),
  check("p_1ab39dd9f55eb4ec64_ck", sql.raw("\"required_scope\" IS NULL OR btrim(\"required_scope\") <> ''")),
  check("p_7e2efaeca9e415541b_ck", sql.raw("\"openings_context\" IS NULL OR btrim(\"openings_context\") <> ''")),
  check("p_c1c66e78347aa7303e_ck", sql.raw("\"planned_start\" IS NULL OR isfinite(\"planned_start\")")),
  check("p_e5af8eafb99e8e8be8_ck", sql.raw("\"engagement_kind\" IS NULL OR btrim(\"engagement_kind\") <> ''")),
  check("p_4e4886d6e26721307c_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_c86e43d25fbdc310e7_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_66ba8139289d4e6b9e_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_57e16919350a86f651_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_8f56b8f794a94532c0_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_3cccd4e8272d4cc701_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_cdf6e43921d27f2eb9_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_186865ff2943d601b6_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_680406c7f3dd26516b_fk","columns":["data_space_id","facility_id"],"target":"organisation.facilities","targetColumns":["data_space_id","id"]},{"name":"p_d9f7c1bc7f2934fdf0_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_380ea7c63a9848d47f_fk","columns":["engagement_kind_version_id","engagement_kind"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]},{"name":"p_891db3fe85ac8cb2c8_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("workforce.positions", positions);
