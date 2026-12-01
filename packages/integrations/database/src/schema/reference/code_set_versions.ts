import { uuid, text, timestamp, integer, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { referenceSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const codeSetVersions = referenceSchema.table("code_set_versions", {
  ...commonColumns(),
  code_set_id: uuid("code_set_id").notNull(),
  version_number: integer("version_number").notNull(),
  published_at: timestamp("published_at", { withTimezone: true, precision: 6, mode: "string" }),
  retired_at: timestamp("retired_at", { withTimezone: true, precision: 6, mode: "string" }),
  source_description: text("source_description").notNull(),
}, t => [
  primaryKey({ name: "p_c3994e01aa486a470f_ck", columns: [t.id] }),
  uniqueIndex("p_d9fe9a059536766a54_ix").on(t.public_id),
  uniqueIndex("p_b4b88336cfa19ffb05_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_9f51797d3946569ca7_ix").on(t.code_set_id, t.version_number),
  check("p_c62b83df76b85b6340_ck", sql.raw("(get_byte(uuid_send(id), 6) >> 4) = 7 AND (get_byte(uuid_send(id), 8) & 192) = 128")),
  check("p_8087684b762563d559_ck", sql.raw("public_sequence > 0 AND row_version > 0 AND updated_at >= created_at")),
  check("p_de70922ff7fd33b1f2_ck", sql.raw("btrim(\"public_id\") <> ''")),
  check("p_711facf8bc1f8a7132_ck", sql.raw("btrim(\"source_description\") <> ''")),
  check("p_0607e8718f418e521b_ck", sql.raw("version_number > 0")),
  check("p_4cae43283245ae41d7_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_d9f0c745ea34470979_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_c35f5aebdbe3c8f51d_ck", sql.raw("\"published_at\" IS NULL OR isfinite(\"published_at\")")),
  check("p_90582aa9bc4462da62_ck", sql.raw("\"retired_at\" IS NULL OR isfinite(\"retired_at\")")),
  check("p_659dfd3aee684e8723_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_e47957017342b8858a_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_2ba41a01de435a6ff8_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_ce1ea3255a36984f83_ck", sql.raw("\"published_at\" IS NULL OR isfinite(\"published_at\")")),
  check("p_de2f2d8d63af070a38_ck", sql.raw("\"retired_at\" IS NULL OR isfinite(\"retired_at\")")),
  check("p_ce72bc5e5ce16f8ae2_ck", sql.raw("\"source_description\" IS NULL OR btrim(\"source_description\") <> ''")),
  ...foreignKeys(t, [{"name":"p_a56403bad10cfeb438_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_930354524961e182f4_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_c61539e8884a5c907a_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_98d7b2eaff8e3b9369_fk","columns":["code_set_id"],"target":"reference.code_sets","targetColumns":["id"]}])
]).enableRLS();
registerTable("reference.code_set_versions", codeSetVersions);
