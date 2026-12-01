import { uuid, text, timestamp, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { identitySchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const actorPersonLinks = identitySchema.table("actor_person_links", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  actor_id: uuid("actor_id").notNull(),
  person_id: uuid("person_id").notNull(),
  association_basis: text("association_basis").notNull(),
  effective_from_at: timestamp("effective_from_at", { withTimezone: true, precision: 6, mode: "string" }).notNull(),
  effective_until_at: timestamp("effective_until_at", { withTimezone: true, precision: 6, mode: "string" }),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
}, t => [
  primaryKey({ name: "p_8ef81d863e918b2447_ck", columns: [t.id] }),
  uniqueIndex("p_099eb19b4422eda476_ix").on(t.public_id),
  uniqueIndex("p_2e59e3ac64a3052c6c_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_bb402955fe0ea26d82_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_218460581c08e47bd9_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_550f80a313cbf6dab2_ix").on(t.record_reference_id),
  index("p_b180800204a5ce9a03_ix").on(t.data_space_id, t.actor_id, t.id),
  index("p_589ab79db142dd1461_ix").on(t.data_space_id, t.person_id, t.id),
  index("p_115ea52b60648be66a_ix").on(t.data_space_id, t.created_at, t.id),
  uniqueIndex("p_e87ac47174cc257dbb_ix").on(t.data_space_id, t.actor_id, t.person_id).where(sql.raw("effective_until_at IS NULL")),
  check("p_ae600dd9cbdf7828a5_ck", sql.raw("(get_byte(uuid_send(id), 6) >> 4) = 7 AND (get_byte(uuid_send(id), 8) & 192) = 128")),
  check("p_c95591d8c34ac7f01a_ck", sql.raw("public_sequence > 0 AND row_version > 0 AND updated_at >= created_at")),
  check("p_fb6024004467b9724a_ck", sql.raw("btrim(\"public_id\") <> ''")),
  check("p_a44b1f715a59ade777_ck", sql.raw("btrim(\"association_basis\") <> ''")),
  check("p_a39e56a639666d5dbb_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_3ba9a70bd6d87b8839_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_6d5ad38d78d9273dbe_ck", sql.raw("\"effective_from_at\" IS NULL OR isfinite(\"effective_from_at\")")),
  check("p_7af6adad3e5eb62bbb_ck", sql.raw("\"effective_until_at\" IS NULL OR isfinite(\"effective_until_at\")")),
  check("p_88624e90d88d47b5c4_ck", sql.raw("reference_kind_key = 'identity.actor_person_links'")),
  check("p_3c2d462d87fb6f20d0_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_4ae3f6cb1177f4a181_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_2793da0c34287e8e65_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_e60081d66f982dcc67_ck", sql.raw("\"association_basis\" IS NULL OR btrim(\"association_basis\") <> ''")),
  check("p_009d616016610b7f12_ck", sql.raw("\"effective_from_at\" IS NULL OR isfinite(\"effective_from_at\")")),
  check("p_cd2209a823a98124e9_ck", sql.raw("\"effective_until_at\" IS NULL OR isfinite(\"effective_until_at\")")),
  check("p_8c17e223256a48f9b1_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  ...foreignKeys(t, [{"name":"p_158ab8d443f1eef5be_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_77ea165e1f4281227a_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_b31ec0eb8c3145e1ba_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_c3774ba1c66f137496_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_0f8788e69a982262f6_fk","columns":["actor_id"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_bc8236f4977db10f6f_fk","columns":["data_space_id","person_id"],"target":"identity.persons","targetColumns":["data_space_id","id"]},{"name":"p_5cbad06d244b8cc140_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]}])
]).enableRLS();
registerTable("identity.actor_person_links", actorPersonLinks);
