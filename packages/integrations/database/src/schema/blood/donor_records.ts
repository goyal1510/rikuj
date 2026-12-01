import { uuid, text, date, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { bloodSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const donorRecords = bloodSchema.table("donor_records", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  donor_reference: text("donor_reference"),
  issuer_context: text("issuer_context"),
  registered_on: date("registered_on", { mode: "string" }),
  source_particulars_context: text("source_particulars_context"),
  person_id: uuid("person_id").notNull(),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_a550b8822b23490616_ck", columns: [t.id] }),
  uniqueIndex("p_1c7fb44c1b4bca2ffd_ix").on(t.public_id),
  uniqueIndex("p_5a7f17a832dc83f6a8_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_7483033d8fe0f36328_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_04c5ae054f5990ea9c_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_02ac3dddcc6ed3e1ba_ix").on(t.record_reference_id),
  index("p_acb017a941208f126e_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_be9c109530f1a833c1_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_73bbe75caa9d924dce_ix").on(t.data_space_id, t.person_id, t.id),
  index("p_1f9d080b7e3711462a_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_8977e640499e483e49_ck", sql.raw("reference_kind_key = 'blood.donor_records'")),
  check("p_3ef0949080328d39d2_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_b9eb7f06632643c8d9_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_587c150b28edb333f2_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_4825540437a8c4559d_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_7b2936900f248f5314_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_684441926177b58ddc_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_2ac9372ea363e9c256_ck", sql.raw("\"donor_reference\" IS NULL OR btrim(\"donor_reference\") <> ''")),
  check("p_b5ad50e5fdd294bfc0_ck", sql.raw("\"issuer_context\" IS NULL OR btrim(\"issuer_context\") <> ''")),
  check("p_2620127ef3b1e62dcc_ck", sql.raw("\"registered_on\" IS NULL OR isfinite(\"registered_on\")")),
  check("p_3a29872d8705b9ed99_ck", sql.raw("\"source_particulars_context\" IS NULL OR btrim(\"source_particulars_context\") <> ''")),
  check("p_1ebf6e822c6e69abcb_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_0bb5ea0b09ce5fc931_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_90ab303c28037df08f_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_9d38fbcd73c308c781_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_540b4b51a553c88a36_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_df9864a599868e76f0_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_fae29af3d154ebd701_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_5d94dd478a7a4b1c9c_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_517b957be9c968aef9_fk","columns":["data_space_id","person_id"],"target":"identity.persons","targetColumns":["data_space_id","id"]},{"name":"p_b79bd6c1f6cc7fe59c_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_fd5ff26c65fcd03931_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("blood.donor_records", donorRecords);
