import { uuid, text, timestamp, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { platformSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const dataSpaces = platformSchema.table("data_spaces", {
  ...commonColumns(),
  space_label: text("space_label").notNull(),
  operator_party_id: uuid("operator_party_id").notNull(),
  provisioned_at: timestamp("provisioned_at", { withTimezone: true, precision: 6, mode: "string" }),
  restricted_at: timestamp("restricted_at", { withTimezone: true, precision: 6, mode: "string" }),
  closed_at: timestamp("closed_at", { withTimezone: true, precision: 6, mode: "string" }),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
}, t => [
  primaryKey({ name: "p_4ea12a572c0ae13150_ck", columns: [t.id] }),
  uniqueIndex("p_7e4bf32ca496efbe02_ix").on(t.public_id),
  uniqueIndex("p_dd8284f13bebfac9db_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_bf9df614a57e87bede_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_183d83b2cb2a022b4a_ix").on(t.record_reference_id),
  index("p_2f3a94b155e36596d7_ix").on(t.operator_party_id, t.id),
  check("p_266de6353b1883d74d_ck", sql.raw("(get_byte(uuid_send(id), 6) >> 4) = 7 AND (get_byte(uuid_send(id), 8) & 192) = 128")),
  check("p_a85b84048958751153_ck", sql.raw("public_sequence > 0 AND row_version > 0 AND updated_at >= created_at")),
  check("p_2ecdfaef1c8bcb3e27_ck", sql.raw("btrim(\"public_id\") <> ''")),
  check("p_6245d183527bfab0b1_ck", sql.raw("btrim(\"space_label\") <> ''")),
  check("p_88afbb1fe401006287_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_7d25c8c738c1c17b0f_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_bf22471e77b2553825_ck", sql.raw("\"provisioned_at\" IS NULL OR isfinite(\"provisioned_at\")")),
  check("p_4f4ebbb2ea26026d3a_ck", sql.raw("\"restricted_at\" IS NULL OR isfinite(\"restricted_at\")")),
  check("p_2f3a9a6f34fac13321_ck", sql.raw("\"closed_at\" IS NULL OR isfinite(\"closed_at\")")),
  check("p_1f0d10b4b860d935bb_ck", sql.raw("reference_kind_key = 'platform.data_spaces'")),
  check("p_fd45f08f14a9461cb4_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_9c72151b04968e6b34_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_4d171035d7576e53b6_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_008a237666fcc34a06_ck", sql.raw("\"space_label\" IS NULL OR btrim(\"space_label\") <> ''")),
  check("p_c85fda80533837a323_ck", sql.raw("\"provisioned_at\" IS NULL OR isfinite(\"provisioned_at\")")),
  check("p_b0e6e042ce3e8c193e_ck", sql.raw("\"restricted_at\" IS NULL OR isfinite(\"restricted_at\")")),
  check("p_c36808709e94abdcd4_ck", sql.raw("\"closed_at\" IS NULL OR isfinite(\"closed_at\")")),
  check("p_d51ccec932db166bfc_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  ...foreignKeys(t, [{"name":"p_8148dcfe4147a24c63_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_562eb7cbf4205a3f9a_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_c8d4af06bf25f87d89_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_57d86cc76738e29193_fk","columns":["operator_party_id"],"target":"organisation.parties","targetColumns":["id"]},{"name":"p_9a61f9c6a9021f6c57_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_b3212c446d517c0335_fk","columns":["id","operator_party_id"],"target":"organisation.parties","targetColumns":["data_space_id","id"]}])
]).enableRLS();
registerTable("platform.data_spaces", dataSpaces);
