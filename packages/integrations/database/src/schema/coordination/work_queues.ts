import { uuid, text, timestamp, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { coordinationSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const workQueues = coordinationSchema.table("work_queues", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  queue_key: text("queue_key").notNull(),
  queue_name: text("queue_name").notNull(),
  queue_role_code: text("queue_role_code").notNull(),
  allocation_mode_code: text("allocation_mode_code").notNull(),
  active_from_at: timestamp("active_from_at", { withTimezone: true, precision: 6, mode: "string" }),
  active_until_at: timestamp("active_until_at", { withTimezone: true, precision: 6, mode: "string" }),
  agreement_service_id: uuid("agreement_service_id"),
  scope_id: uuid("scope_id").notNull(),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  queue_role_code_version_id: uuid("queue_role_code_version_id").notNull(),
  allocation_mode_code_version_id: uuid("allocation_mode_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_4e013a45f89ee455b8_ck", columns: [t.id] }),
  uniqueIndex("p_39990eb24459cfe099_ix").on(t.public_id),
  uniqueIndex("p_dd71d0648a2bee9936_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_dc83cf13f32c39deb7_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_03020b82a6a59b8a3d_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_c6b30b68891a4733d0_ix").on(t.record_reference_id),
  index("p_61e2c6dfa6f8837f82_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_a17c84d2b21bd9212b_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_711d6514e9d14cb11d_ix").on(t.data_space_id, t.agreement_service_id, t.id).where(sql.raw("agreement_service_id IS NOT NULL")),
  index("p_41fc2992a6d82a1c4f_ix").on(t.data_space_id, t.scope_id, t.id),
  index("p_69e8af291cbd8ebcfd_ix").on(t.data_space_id, t.created_at, t.id),
  uniqueIndex("p_63094019e6e6663dde_ix").on(t.data_space_id, t.queue_key),
  check("p_c0206cb01343a8c894_ck", sql.raw("reference_kind_key = 'coordination.work_queues'")),
  check("p_7fef6db8dee48e4a37_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_41caa0fe173061d4ea_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_b95db34ae456c42eaf_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_90e1caa47cd90f6477_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_47d7e1a8ac83936fec_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_927017886f23d716b6_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_4ffe9e12d47e76b3f1_ck", sql.raw("\"queue_key\" IS NULL OR btrim(\"queue_key\") <> ''")),
  check("p_d87cac0a18c1787e57_ck", sql.raw("\"queue_name\" IS NULL OR btrim(\"queue_name\") <> ''")),
  check("p_c245649fd3996bb1a6_ck", sql.raw("\"queue_role_code\" IS NULL OR btrim(\"queue_role_code\") <> ''")),
  check("p_7e22219025ead1ef3b_ck", sql.raw("\"allocation_mode_code\" IS NULL OR btrim(\"allocation_mode_code\") <> ''")),
  check("p_20d60cfe5cb95bef48_ck", sql.raw("\"active_from_at\" IS NULL OR isfinite(\"active_from_at\")")),
  check("p_8da5c1f674654f10d3_ck", sql.raw("\"active_until_at\" IS NULL OR isfinite(\"active_until_at\")")),
  check("p_2f3d09bf1e9930354d_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_74e478b0a0d3d43648_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_43229132570a041a06_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_a6ba984170945e8a0b_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_7e258ea9da40a30051_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_6438fd5fc2944bd339_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_8a7058fab5c4561436_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_8df8c0ef1b9c9adf44_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_5881412b7dfd0e4f8a_fk","columns":["data_space_id","agreement_service_id"],"target":"commercial.agreement_services","targetColumns":["data_space_id","id"]},{"name":"p_f527ae36bd63213d94_fk","columns":["data_space_id","scope_id"],"target":"organisation.record_authority_scopes","targetColumns":["data_space_id","id"]},{"name":"p_28be809b7dee34c86c_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_e675cd1993e17c9dcc_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]},{"name":"p_badf231cb0cd1d9316_fk","columns":["queue_role_code_version_id","queue_role_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]},{"name":"p_d721d023cbe4f954ae_fk","columns":["allocation_mode_code_version_id","allocation_mode_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("coordination.work_queues", workQueues);
