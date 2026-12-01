import { text, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { referenceSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const codeSets = referenceSchema.table("code_sets", {
  ...commonColumns(),
  set_key: text("set_key").notNull(),
  display_name: text("display_name").notNull(),
  purpose: text("purpose").notNull(),
}, t => [
  primaryKey({ name: "p_f70b56dc59c47e8d25_ck", columns: [t.id] }),
  uniqueIndex("p_d829fbfa37a45ee485_ix").on(t.public_id),
  uniqueIndex("p_ba21cf8050cd1fcf4f_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_935f0508468bf25eee_ix").on(t.set_key),
  check("p_dabbd198dd7ca111a8_ck", sql.raw("(get_byte(uuid_send(id), 6) >> 4) = 7 AND (get_byte(uuid_send(id), 8) & 192) = 128")),
  check("p_d3bb94d245cdfb1431_ck", sql.raw("public_sequence > 0 AND row_version > 0 AND updated_at >= created_at")),
  check("p_48e956a9e1ff61fddf_ck", sql.raw("btrim(\"public_id\") <> ''")),
  check("p_9cfd670a10c49ec491_ck", sql.raw("btrim(\"set_key\") <> ''")),
  check("p_20e6ef085096713d02_ck", sql.raw("btrim(\"display_name\") <> ''")),
  check("p_8fc8d3b24cc84bfdff_ck", sql.raw("btrim(\"purpose\") <> ''")),
  check("p_3506b3e43924efd98e_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_5eb93601667dd26f73_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_159f8d253ebe9dfd1b_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_3ba6238cc629048a91_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_2ab99430da5c3f0eb3_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_6fa4bb8f4e72fc35ee_ck", sql.raw("\"set_key\" IS NULL OR btrim(\"set_key\") <> ''")),
  check("p_a3968ea11662bae43f_ck", sql.raw("\"display_name\" IS NULL OR btrim(\"display_name\") <> ''")),
  check("p_660538edbc5ffe8927_ck", sql.raw("\"purpose\" IS NULL OR btrim(\"purpose\") <> ''")),
  ...foreignKeys(t, [{"name":"p_113e871090909815a7_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_9bc4bf08107da7a22a_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_b83562a261b8bfbb75_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]}])
]).enableRLS();
registerTable("reference.code_sets", codeSets);
