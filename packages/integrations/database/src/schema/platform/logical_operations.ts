import { uuid, text, timestamp, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { platformSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns, bytea } from "../common.ts";

export const logicalOperations = platformSchema.table("logical_operations", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id"),
  acting_actor_id: uuid("acting_actor_id").notNull(),
  initiating_actor_id: uuid("initiating_actor_id"),
  command_key: text("command_key").notNull(),
  idempotency_key: text("idempotency_key").notNull(),
  input_contract_revision: text("input_contract_revision").notNull(),
  input_digest: bytea("input_digest").notNull(),
  target_reference_id: uuid("target_reference_id"),
  result_reference_id: uuid("result_reference_id"),
  completed_at: timestamp("completed_at", { withTimezone: true, precision: 6, mode: "string" }),
  safe_outcome_key: text("safe_outcome_key"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
}, t => [
  primaryKey({ name: "p_d883d1aa4c073150f9_ck", columns: [t.id] }),
  uniqueIndex("p_38367616b5892244bf_ix").on(t.public_id),
  uniqueIndex("p_4dbd91eb4b2f9d1259_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_cf6c049fa9596e1ec8_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_80cdcc16d576643b74_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_e93a7baf4a5d20c882_ix").on(t.record_reference_id),
  index("p_3e0ea6745b6a6a58d9_ix").on(t.acting_actor_id, t.id),
  index("p_b6ef026bab590c2bd5_ix").on(t.initiating_actor_id, t.id).where(sql.raw("initiating_actor_id IS NOT NULL")),
  index("p_2194e540641b64904a_ix").on(t.target_reference_id, t.id).where(sql.raw("target_reference_id IS NOT NULL")),
  index("p_7b78517402adfed087_ix").on(t.result_reference_id, t.id).where(sql.raw("result_reference_id IS NOT NULL")),
  uniqueIndex("p_13b8f797a4f7e6fddc_ix").on(t.identifier_namespace_id, t.acting_actor_id, t.command_key, t.idempotency_key),
  check("p_76f306ba3fc106a028_ck", sql.raw("(get_byte(uuid_send(id), 6) >> 4) = 7 AND (get_byte(uuid_send(id), 8) & 192) = 128")),
  check("p_98f3423d38e67586ba_ck", sql.raw("public_sequence > 0 AND row_version > 0 AND updated_at >= created_at")),
  check("p_a9d4a99e0723ee3077_ck", sql.raw("btrim(\"public_id\") <> ''")),
  check("p_559ddb07a205e35e9b_ck", sql.raw("btrim(\"command_key\") <> ''")),
  check("p_9b29354f637cdee8dc_ck", sql.raw("btrim(\"idempotency_key\") <> ''")),
  check("p_4d18f97198fa8fc0ee_ck", sql.raw("btrim(\"input_contract_revision\") <> ''")),
  check("p_eaf6b59eabe5cbfb2a_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_565b19cd2f14d4760e_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_39579bfa83824f5c2e_ck", sql.raw("\"completed_at\" IS NULL OR isfinite(\"completed_at\")")),
  check("p_1d40a7f5287f9be4e0_ck", sql.raw("octet_length(input_digest) = 32 AND char_length(idempotency_key) BETWEEN 1 AND 128")),
  check("p_21534dc7acda6b9828_ck", sql.raw("reference_kind_key = 'platform.logical_operations'")),
  check("p_47055e5082acc533e0_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_9eee145a6cc646bedc_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_9b363df537f9787462_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_d12a25748822b17438_ck", sql.raw("\"command_key\" IS NULL OR btrim(\"command_key\") <> ''")),
  check("p_8c79b63c19ea967819_ck", sql.raw("\"idempotency_key\" IS NULL OR btrim(\"idempotency_key\") <> ''")),
  check("p_00adcdd2366b88ee27_ck", sql.raw("\"input_contract_revision\" IS NULL OR btrim(\"input_contract_revision\") <> ''")),
  check("p_69369175114bb02690_ck", sql.raw("\"completed_at\" IS NULL OR isfinite(\"completed_at\")")),
  check("p_137d92ae5e957fbd78_ck", sql.raw("\"safe_outcome_key\" IS NULL OR btrim(\"safe_outcome_key\") <> ''")),
  check("p_daabc96bdee12089b0_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  ...foreignKeys(t, [{"name":"p_ebabdf333858e3c40f_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_7e5eb1fec8c8ba48f3_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_996d525bd8819134f3_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_23501fcb379cd800f4_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_82f6a613de0a1652b9_fk","columns":["acting_actor_id"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_f36e0ca268edc7ec1c_fk","columns":["initiating_actor_id"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_0437c6bb3bb5a53c88_fk","columns":["target_reference_id"],"target":"platform.record_references","targetColumns":["id"]},{"name":"p_c61c96cbb1bc8031f4_fk","columns":["result_reference_id"],"target":"platform.record_references","targetColumns":["id"]},{"name":"p_18269f98173ef87c3f_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]}])
]).enableRLS();
registerTable("platform.logical_operations", logicalOperations);
