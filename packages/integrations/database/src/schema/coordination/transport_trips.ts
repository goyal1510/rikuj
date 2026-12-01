import { uuid, text, timestamp, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { coordinationSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const transportTrips = coordinationSchema.table("transport_trips", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  trip_purpose: text("trip_purpose").notNull(),
  requested_at: timestamp("requested_at", { withTimezone: true, precision: 6, mode: "string" }),
  departed_at: timestamp("departed_at", { withTimezone: true, precision: 6, mode: "string" }),
  arrived_at: timestamp("arrived_at", { withTimezone: true, precision: 6, mode: "string" }),
  origin_context: text("origin_context").notNull(),
  destination_context: text("destination_context").notNull(),
  crew_context: text("crew_context"),
  referral_id: uuid("referral_id"),
  service_request_id: uuid("service_request_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_57cb78c692705f1b67_ck", columns: [t.id] }),
  uniqueIndex("p_4fc89542d0ef1ae511_ix").on(t.public_id),
  uniqueIndex("p_4e6ed4bb9e2b0a0f06_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_4cf38c974796929dc9_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_79572ff2572ba5a8da_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_8816819d133638e97b_ix").on(t.record_reference_id),
  index("p_b75df89cba3cd53972_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_eed405a47f0702d897_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_353edd584318074953_ix").on(t.data_space_id, t.referral_id, t.id).where(sql.raw("referral_id IS NOT NULL")),
  index("p_57b0303a492227f26a_ix").on(t.data_space_id, t.service_request_id, t.id).where(sql.raw("service_request_id IS NOT NULL")),
  index("p_20d085b172a0c26e8d_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_88dbda06876b1de144_ck", sql.raw("reference_kind_key = 'coordination.transport_trips'")),
  check("p_d473c45c1cbb9027a3_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_9f1083a74f30585742_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_8d2a34a4cff3ce40b1_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_3296c26991213f92ad_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_c31f1dc4584e829f34_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_8e1d52d41ae2990e7e_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_6d0c7589a6c0c4afeb_ck", sql.raw("\"trip_purpose\" IS NULL OR btrim(\"trip_purpose\") <> ''")),
  check("p_6e71db7821e7e08c4c_ck", sql.raw("\"requested_at\" IS NULL OR isfinite(\"requested_at\")")),
  check("p_d6f4ce6071d2c954b2_ck", sql.raw("\"departed_at\" IS NULL OR isfinite(\"departed_at\")")),
  check("p_1cce4cdeb39efba59e_ck", sql.raw("\"arrived_at\" IS NULL OR isfinite(\"arrived_at\")")),
  check("p_b143a1b6012a913776_ck", sql.raw("\"origin_context\" IS NULL OR btrim(\"origin_context\") <> ''")),
  check("p_3ab584f7eae32883c0_ck", sql.raw("\"destination_context\" IS NULL OR btrim(\"destination_context\") <> ''")),
  check("p_5d947dfe76e2a4ec1d_ck", sql.raw("\"crew_context\" IS NULL OR btrim(\"crew_context\") <> ''")),
  check("p_25eb82eb561712d681_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_2023f088e4573bcc74_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_8d8d76b094740cbc14_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_0ebf73e0c525af965e_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_95fc7882d05e2a7ee5_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_f6647225bc979a4374_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_ca2fc6a0fd31766fe6_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_ce1b8cc998ac1c8d1c_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_6a6299d52524e57a64_fk","columns":["data_space_id","referral_id"],"target":"coordination.referral_requests","targetColumns":["data_space_id","id"]},{"name":"p_163109457ecabc4163_fk","columns":["data_space_id","service_request_id"],"target":"support.service_requests","targetColumns":["data_space_id","id"]},{"name":"p_4580c7110374474425_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_9d8ef694b2594a307e_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("coordination.transport_trips", transportTrips);
