import { uuid, text, timestamp, date, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { supportSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const dietInstructions = supportSchema.table("diet_instructions", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  instructed_at: timestamp("instructed_at", { withTimezone: true, precision: 6, mode: "string" }),
  effective_from: date("effective_from", { mode: "string" }),
  effective_until: date("effective_until", { mode: "string" }),
  instruction_text: text("instruction_text").notNull(),
  source_context: text("source_context"),
  stay_id: uuid("stay_id").notNull(),
  evidence_version_id: uuid("evidence_version_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_3d0e580058f9517cfd_ck", columns: [t.id] }),
  uniqueIndex("p_4e27f4866f29689e6d_ix").on(t.public_id),
  uniqueIndex("p_1e24792e12fa70fb70_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_05e3a82b95895bc3f6_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_2ba820d086dd895c2e_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_9fbe17aaceaff1a80d_ix").on(t.record_reference_id),
  index("p_fb67aada40340ede13_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_807c4c4df9ff73f83b_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_09de79551a9dbe2a4c_ix").on(t.data_space_id, t.stay_id, t.id),
  index("p_531107ac099d0e162e_ix").on(t.data_space_id, t.evidence_version_id, t.id).where(sql.raw("evidence_version_id IS NOT NULL")),
  index("p_87eb650e9a6af7d262_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_6e9edb7c527c0f6c5e_ck", sql.raw("reference_kind_key = 'support.diet_instructions'")),
  check("p_fdab75045049f40035_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_ebf74692ec50e28ce8_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_2414208f60ae99843f_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_7f280ee72ae1bd09fb_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_8a932a059db2f5b693_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_d898792ca79088d3b7_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_931de3126f2519197b_ck", sql.raw("\"instructed_at\" IS NULL OR isfinite(\"instructed_at\")")),
  check("p_4f94bb711109c1c522_ck", sql.raw("\"effective_from\" IS NULL OR isfinite(\"effective_from\")")),
  check("p_9a7c47d1a4a0d6ab5b_ck", sql.raw("\"effective_until\" IS NULL OR isfinite(\"effective_until\")")),
  check("p_6cf46dd98a2f0ecb13_ck", sql.raw("\"instruction_text\" IS NULL OR btrim(\"instruction_text\") <> ''")),
  check("p_012ba7ff0a7cc4e1d4_ck", sql.raw("\"source_context\" IS NULL OR btrim(\"source_context\") <> ''")),
  check("p_abf68c6e92b83f6de9_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_4f228cdd230c1cd400_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  check("p_3d86c5682341305f9e_ck", sql.raw("\"effective_until\" IS NULL OR \"effective_from\" IS NULL OR \"effective_until\" > \"effective_from\"")),
  ...foreignKeys(t, [{"name":"p_b0fecafc72f698f4a2_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_e94ca572b335073690_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_b5f6dc1f88c3ccef93_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_bea666fc527bd249a4_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_02cf5400b941fc91c3_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_ac2280f73863ec7bd1_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_7548181e89470cdea7_fk","columns":["data_space_id","stay_id"],"target":"clinical.inpatient_stays","targetColumns":["data_space_id","id"]},{"name":"p_50eb09a07784c096f5_fk","columns":["data_space_id","evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_c0942202e5e007ea31_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_1c51fa36106a9c3b86_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("support.diet_instructions", dietInstructions);
