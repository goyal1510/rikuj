import { uuid, text, integer, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { referenceSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const codeValues = referenceSchema.table("code_values", {
  ...commonColumns(),
  code_set_version_id: uuid("code_set_version_id").notNull(),
  code: text("code").notNull(),
  display_label: text("display_label").notNull(),
  description: text("description"),
  chip_color_key: text("chip_color_key"),
  sort_order: integer("sort_order").notNull().default(sql.raw("0")),
}, t => [
  primaryKey({ name: "p_e8d6ec252094528c50_ck", columns: [t.id] }),
  uniqueIndex("p_81646c42af448ecc65_ix").on(t.public_id),
  uniqueIndex("p_9a97e3df4dba759cc7_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_8057c866ace6edae2f_ix").on(t.code_set_version_id, t.code),
  check("p_2454aba6fa693403c5_ck", sql.raw("(get_byte(uuid_send(id), 6) >> 4) = 7 AND (get_byte(uuid_send(id), 8) & 192) = 128")),
  check("p_2a4af6ef5ee96e9c7e_ck", sql.raw("public_sequence > 0 AND row_version > 0 AND updated_at >= created_at")),
  check("p_84fc540173c8c44167_ck", sql.raw("btrim(\"public_id\") <> ''")),
  check("p_abdda91a5ff07a91c6_ck", sql.raw("btrim(\"code\") <> ''")),
  check("p_971ac8d72a5c0efbba_ck", sql.raw("btrim(\"display_label\") <> ''")),
  check("p_9142684c22e415e09f_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_c3a0e36f0e77315354_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_99135b57252e7c4a45_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_743629aae29e5a11be_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_872181c2903bcfd68e_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_56e2c2e7090b498bd3_ck", sql.raw("\"code\" IS NULL OR btrim(\"code\") <> ''")),
  check("p_baf398dc949139f404_ck", sql.raw("\"display_label\" IS NULL OR btrim(\"display_label\") <> ''")),
  check("p_4a67aab3329d66c253_ck", sql.raw("\"description\" IS NULL OR btrim(\"description\") <> ''")),
  check("p_6ce213f5f105d14454_ck", sql.raw("\"chip_color_key\" IS NULL OR btrim(\"chip_color_key\") <> ''")),
  ...foreignKeys(t, [{"name":"p_0bdee46e283da3ae1f_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_e37558fbaac674f53a_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_b86869b45fed9f5d95_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_f35156c82f4ba99284_fk","columns":["code_set_version_id"],"target":"reference.code_set_versions","targetColumns":["id"]}])
]).enableRLS();
registerTable("reference.code_values", codeValues);
