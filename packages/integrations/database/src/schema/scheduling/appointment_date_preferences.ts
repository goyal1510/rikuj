import { uuid, text, date, integer, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { schedulingSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const appointmentDatePreferences = schedulingSchema.table("appointment_date_preferences", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  appointment_request_id: uuid("appointment_request_id").notNull(),
  preference_rank: integer("preference_rank").notNull(),
  preferred_date: date("preferred_date", { mode: "string" }).notNull(),
  preference_note: text("preference_note"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
}, t => [
  primaryKey({ name: "p_12f9f862ea7334040d_ck", columns: [t.id] }),
  uniqueIndex("p_0677a8a539995874a0_ix").on(t.public_id),
  uniqueIndex("p_376edafed069dc3c07_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_3358b6a7015258b5aa_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_28e5ee370538055c6b_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_817ac3855d8e6ae571_ix").on(t.record_reference_id),
  index("p_a22e567b7a22c10857_ix").on(t.data_space_id, t.created_at, t.id),
  uniqueIndex("p_37a47442f8256c9171_ix").on(t.data_space_id, t.appointment_request_id, t.preference_rank),
  check("p_5ef8b23ae18db567cd_ck", sql.raw("(get_byte(uuid_send(id), 6) >> 4) = 7 AND (get_byte(uuid_send(id), 8) & 192) = 128")),
  check("p_e37cef660d978af042_ck", sql.raw("public_sequence > 0 AND row_version > 0 AND updated_at >= created_at")),
  check("p_7b254c48580536dcb2_ck", sql.raw("btrim(\"public_id\") <> ''")),
  check("p_0ee304a5c81a8280d7_ck", sql.raw("preference_rank > 0")),
  check("p_f90d2fe4b5a5d07966_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_56db57bc9e190542e2_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_b2eba87e587dfaa011_ck", sql.raw("\"preferred_date\" IS NULL OR isfinite(\"preferred_date\")")),
  check("p_b717c7f56b00574def_ck", sql.raw("reference_kind_key = 'scheduling.appointment_date_preferences'")),
  check("p_3cb13fefbf5036df5b_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_e707dfa4855c7188d9_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_f0aea13c110b5e2a7d_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_f2d4aa5a2f60b663ee_ck", sql.raw("\"preferred_date\" IS NULL OR isfinite(\"preferred_date\")")),
  check("p_988ce99284ab8c750f_ck", sql.raw("\"preference_note\" IS NULL OR btrim(\"preference_note\") <> ''")),
  check("p_fdcc5da6e8d95fba60_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  ...foreignKeys(t, [{"name":"p_f910e485c86f8cd6ef_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_bd1185fea802352b51_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_5f3d20d70a8804172a_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_bbb88e94b1984e44f6_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_56007716b097b5b937_fk","columns":["data_space_id","appointment_request_id"],"target":"scheduling.appointment_requests","targetColumns":["data_space_id","id"]},{"name":"p_92216ab5df4c15bb99_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]}])
]).enableRLS();
registerTable("scheduling.appointment_date_preferences", appointmentDatePreferences);
