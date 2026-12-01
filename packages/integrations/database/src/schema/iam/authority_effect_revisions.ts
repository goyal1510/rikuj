import { uuid, text, timestamp, integer, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { iamSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns, bigintString } from "../common.ts";

export const authorityEffectRevisions = iamSchema.table("authority_effect_revisions", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  effect_contract_key: text("effect_contract_key").notNull(),
  revision_number: integer("revision_number").notNull(),
  target_reference_id: uuid("target_reference_id").notNull(),
  target_material_revision: bigintString("target_material_revision"),
  proposed_actor_id: uuid("proposed_actor_id"),
  proposed_role_version_id: uuid("proposed_role_version_id"),
  proposed_access_scope_id: uuid("proposed_access_scope_id"),
  proposed_effective_from_at: timestamp("proposed_effective_from_at", { withTimezone: true, precision: 6, mode: "string" }),
  proposed_effective_until_at: timestamp("proposed_effective_until_at", { withTimezone: true, precision: 6, mode: "string" }),
  supersedes_effect_id: uuid("supersedes_effect_id"),
  proposal_reason: text("proposal_reason").notNull(),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
}, t => [
  primaryKey({ name: "p_9e1a8689a028b0b5c2_ck", columns: [t.id] }),
  uniqueIndex("p_ba61ccad140fd32982_ix").on(t.public_id),
  uniqueIndex("p_49adc6392a7a8fa178_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_f5946b47ee6058abd8_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_95ca74d2b15d307aeb_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_4780bfca99cb684978_ix").on(t.record_reference_id),
  index("p_bbb24f9469eaf708f3_ix").on(t.data_space_id, t.proposed_actor_id, t.id).where(sql.raw("proposed_actor_id IS NOT NULL")),
  index("p_5060396c04f336b2c6_ix").on(t.data_space_id, t.proposed_role_version_id, t.id).where(sql.raw("proposed_role_version_id IS NOT NULL")),
  index("p_3b922d67e73f3b2497_ix").on(t.data_space_id, t.proposed_access_scope_id, t.id).where(sql.raw("proposed_access_scope_id IS NOT NULL")),
  index("p_f3ff1458e4741dddc4_ix").on(t.data_space_id, t.supersedes_effect_id, t.id).where(sql.raw("supersedes_effect_id IS NOT NULL")),
  index("p_0fc116cd30ffcd30d5_ix").on(t.data_space_id, t.created_at, t.id),
  uniqueIndex("p_1ce6ac5ba60630bc02_ix").on(t.data_space_id, t.target_reference_id, t.effect_contract_key, t.revision_number),
  check("p_af4ea33f80465e0247_ck", sql.raw("(get_byte(uuid_send(id), 6) >> 4) = 7 AND (get_byte(uuid_send(id), 8) & 192) = 128")),
  check("p_d9312832f68025e7bf_ck", sql.raw("public_sequence > 0 AND row_version > 0 AND updated_at >= created_at")),
  check("p_77a7666a584e4b8283_ck", sql.raw("btrim(\"public_id\") <> ''")),
  check("p_a92e2496fb7cd2b147_ck", sql.raw("btrim(\"effect_contract_key\") <> ''")),
  check("p_f0a964d983b541a5a5_ck", sql.raw("btrim(\"proposal_reason\") <> ''")),
  check("p_b4d7277bee9f920c8f_ck", sql.raw("revision_number > 0")),
  check("p_7ed7c4be72ea098ee7_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_76bfba83f569b04aa9_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_409b25e52f1df8add1_ck", sql.raw("\"proposed_effective_from_at\" IS NULL OR isfinite(\"proposed_effective_from_at\")")),
  check("p_848bdfa655009388e9_ck", sql.raw("\"proposed_effective_until_at\" IS NULL OR isfinite(\"proposed_effective_until_at\")")),
  check("p_44a4c528f2673b4277_ck", sql.raw("reference_kind_key = 'iam.authority_effect_revisions'")),
  check("p_c4958c382a9371c58d_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_983e10e54dba58bb83_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_4b21fbc7703bd7f901_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_83b7c42b2ab53f5d32_ck", sql.raw("\"effect_contract_key\" IS NULL OR btrim(\"effect_contract_key\") <> ''")),
  check("p_c3f6ac3797f37c4406_ck", sql.raw("\"proposed_effective_from_at\" IS NULL OR isfinite(\"proposed_effective_from_at\")")),
  check("p_cbadc81a7be5bfcebd_ck", sql.raw("\"proposed_effective_until_at\" IS NULL OR isfinite(\"proposed_effective_until_at\")")),
  check("p_f64f333b82bcbd0195_ck", sql.raw("\"proposal_reason\" IS NULL OR btrim(\"proposal_reason\") <> ''")),
  check("p_7b244f211847c05d8e_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  ...foreignKeys(t, [{"name":"p_a88d07a6674f7e3758_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_1a8e2681665bb40609_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_d678c1acc997c352fc_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_d8c4c0b5431a893d9a_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_7d2524f7be40e39788_fk","columns":["target_reference_id"],"target":"platform.record_references","targetColumns":["id"]},{"name":"p_b912417782c79e8f26_fk","columns":["proposed_actor_id"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_236adc7ba36c63c119_fk","columns":["data_space_id","proposed_role_version_id"],"target":"iam.role_template_versions","targetColumns":["data_space_id","id"]},{"name":"p_c6303c99085cffaa6b_fk","columns":["data_space_id","proposed_access_scope_id"],"target":"iam.access_scopes","targetColumns":["data_space_id","id"]},{"name":"p_e36d822c6cbc46c6c4_fk","columns":["data_space_id","supersedes_effect_id"],"target":"iam.authority_effect_revisions","targetColumns":["data_space_id","id"]},{"name":"p_f8a08698e4fbd6e87c_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]}])
]).enableRLS();
registerTable("iam.authority_effect_revisions", authorityEffectRevisions);
