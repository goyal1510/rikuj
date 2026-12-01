import { uuid, text, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { platformSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const recordFields = platformSchema.table("record_fields", {
  ...commonColumns(),
  record_kind_id: uuid("record_kind_id").notNull(),
  field_key: text("field_key").notNull(),
  physical_owner: text("physical_owner").notNull(),
  logical_type_key: text("logical_type_key").notNull(),
  sensitivity_key: text("sensitivity_key").notNull(),
  contract_revision: text("contract_revision").notNull(),
  allowed_operations: text("allowed_operations").array().notNull(),
}, t => [
  primaryKey({ name: "p_c03a2cf45f9df7d24b_ck", columns: [t.id] }),
  uniqueIndex("p_f6a938b26a2766cd6d_ix").on(t.public_id),
  uniqueIndex("p_2bd535bdd7bfe80aab_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_4011245a437f2bae1c_ix").on(t.record_kind_id, t.field_key),
  check("p_3b9cda1c10d91a5e75_ck", sql.raw("(get_byte(uuid_send(id), 6) >> 4) = 7 AND (get_byte(uuid_send(id), 8) & 192) = 128")),
  check("p_bcd8ccc4318d1d6365_ck", sql.raw("public_sequence > 0 AND row_version > 0 AND updated_at >= created_at")),
  check("p_99fea52854f3bb7e05_ck", sql.raw("btrim(\"public_id\") <> ''")),
  check("p_6103a84c9214106f3d_ck", sql.raw("btrim(\"field_key\") <> ''")),
  check("p_c7e99346c27926b702_ck", sql.raw("btrim(\"physical_owner\") <> ''")),
  check("p_97007e0c4025a1c5f3_ck", sql.raw("btrim(\"logical_type_key\") <> ''")),
  check("p_4482858f28211dfc0a_ck", sql.raw("btrim(\"sensitivity_key\") <> ''")),
  check("p_6ce6965496e60f6083_ck", sql.raw("btrim(\"contract_revision\") <> ''")),
  check("p_5215629e6274c0dbd8_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_faa187d0d884167f74_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_6a541ded2c2886ec12_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_855e109f71789f22d6_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_0134cfcab707ff0bb0_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_f85a0857b9b437c451_ck", sql.raw("\"field_key\" IS NULL OR btrim(\"field_key\") <> ''")),
  check("p_d937473477821ce48a_ck", sql.raw("\"physical_owner\" IS NULL OR btrim(\"physical_owner\") <> ''")),
  check("p_97bf4f90c74a608e19_ck", sql.raw("\"logical_type_key\" IS NULL OR btrim(\"logical_type_key\") <> ''")),
  check("p_ebf27a1458f84f3ba7_ck", sql.raw("\"sensitivity_key\" IS NULL OR btrim(\"sensitivity_key\") <> ''")),
  check("p_fbd447db19f01337e9_ck", sql.raw("\"contract_revision\" IS NULL OR btrim(\"contract_revision\") <> ''")),
  ...foreignKeys(t, [{"name":"p_3f7287374ad4ce9764_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_4403ce381b57f1b39c_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_a9f162cfc755265290_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_145bf7306e91ac6cb7_fk","columns":["record_kind_id"],"target":"platform.record_kinds","targetColumns":["id"]}])
]).enableRLS();
registerTable("platform.record_fields", recordFields);
