import { uuid, text, date, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { identitySchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const persons = identitySchema.table("persons", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  identity_state_code: text("identity_state_code").notNull(),
  identity_state_code_version_id: uuid("identity_state_code_version_id").notNull(),
  display_name: text("display_name"),
  given_name: text("given_name"),
  family_name: text("family_name"),
  identity_description: text("identity_description"),
  date_of_birth: date("date_of_birth", { mode: "string" }),
  birth_date_source_text: text("birth_date_source_text"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
}, t => [
  primaryKey({ name: "p_47f4469d07a6254d6c_ck", columns: [t.id] }),
  uniqueIndex("p_cd5dcf3afc5ee4f2d3_ix").on(t.public_id),
  uniqueIndex("p_8824038551c5a10a06_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_c37423d4575d1ad7c7_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_77275d394ed723257b_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_f0fa54b7f2b083f17c_ix").on(t.record_reference_id),
  index("p_432a65067aa50266ee_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_ad6b5fa1d41465eb87_ck", sql.raw("(get_byte(uuid_send(id), 6) >> 4) = 7 AND (get_byte(uuid_send(id), 8) & 192) = 128")),
  check("p_c5119ed0ba624ecc4b_ck", sql.raw("public_sequence > 0 AND row_version > 0 AND updated_at >= created_at")),
  check("p_38ecc1f1d7b6a83992_ck", sql.raw("(identity_state_code IS NULL) = (identity_state_code_version_id IS NULL)")),
  check("p_e7979bf30b8be15aeb_ck", sql.raw("btrim(\"public_id\") <> ''")),
  check("p_bbf48c474203afa54e_ck", sql.raw("btrim(\"identity_state_code\") <> ''")),
  check("p_a14cb14d8ee4e70e04_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_433b74ca06834ecaac_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_907e45547019c83613_ck", sql.raw("\"date_of_birth\" IS NULL OR isfinite(\"date_of_birth\")")),
  check("p_937f2111269235a018_ck", sql.raw("reference_kind_key = 'identity.persons'")),
  check("p_9f7b97d0e4cf6e33c4_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_4aec54fe6bb3be4331_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_993bd67a0baa135667_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_979c8c0393f8fa6eba_ck", sql.raw("\"identity_state_code\" IS NULL OR btrim(\"identity_state_code\") <> ''")),
  check("p_1de7b4f264040175e7_ck", sql.raw("\"display_name\" IS NULL OR btrim(\"display_name\") <> ''")),
  check("p_4b02a34111ccb6d75f_ck", sql.raw("\"given_name\" IS NULL OR btrim(\"given_name\") <> ''")),
  check("p_6533ffa3a4076f65ff_ck", sql.raw("\"family_name\" IS NULL OR btrim(\"family_name\") <> ''")),
  check("p_5d057f4e5f777f828d_ck", sql.raw("\"identity_description\" IS NULL OR btrim(\"identity_description\") <> ''")),
  check("p_948a739df69d25c229_ck", sql.raw("\"date_of_birth\" IS NULL OR isfinite(\"date_of_birth\")")),
  check("p_31497302bd77931d4e_ck", sql.raw("\"birth_date_source_text\" IS NULL OR btrim(\"birth_date_source_text\") <> ''")),
  check("p_63a4d3dd4c276e464e_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  ...foreignKeys(t, [{"name":"p_4e358200fdbce66f04_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_2719d62223dda6c6f1_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_5dab24d772dff7e52b_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_7a7747f357e3390d9e_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_f2fe04b44ff130eae4_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_2b1e1a1fcf2203de1b_fk","columns":["identity_state_code_version_id","identity_state_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("identity.persons", persons);
