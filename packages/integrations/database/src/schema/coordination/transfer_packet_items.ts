import { uuid, text, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { coordinationSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const transferPacketItems = coordinationSchema.table("transfer_packet_items", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  selected_portion: text("selected_portion"),
  selection_purpose: text("selection_purpose").notNull(),
  packet_id: uuid("packet_id").notNull(),
  evidence_version_id: uuid("evidence_version_id").notNull(),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
}, t => [
  primaryKey({ name: "p_ac2167d270e8ca3e61_ck", columns: [t.id] }),
  uniqueIndex("p_d49a28ba6a6aa1720e_ix").on(t.public_id),
  uniqueIndex("p_9c5f0b49406ae1b24a_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_17b1d1a1fcbb31d869_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_edb59a14aaf7612bea_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_2eb8567d4f0ce23591_ix").on(t.record_reference_id),
  index("p_3aed74e69a18c487bb_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_dcab057bcbe84c5b95_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_4b83bbda7709db7b27_ix").on(t.data_space_id, t.packet_id, t.id),
  index("p_19a9644baccdf484ea_ix").on(t.data_space_id, t.evidence_version_id, t.id),
  index("p_ffff16c9c3fdde8b66_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_8b2db699205f43a894_ck", sql.raw("reference_kind_key = 'coordination.transfer_packet_items'")),
  check("p_7ac462d2035094bcbc_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_1dff755dbdfd70bba8_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_9d21003f76f0447bdb_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_40f919c3f581997515_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_7badded0aabf92e464_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_d203e7ef860fb68056_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_e5989f590fcb09f811_ck", sql.raw("\"selected_portion\" IS NULL OR btrim(\"selected_portion\") <> ''")),
  check("p_0e91f1ec885860972a_ck", sql.raw("\"selection_purpose\" IS NULL OR btrim(\"selection_purpose\") <> ''")),
  check("p_cd402d38d256b51229_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  ...foreignKeys(t, [{"name":"p_56ae9b65bd96a614b3_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_d233c35ca09884f5f0_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_a21356ba8b9f25c1a7_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_96941aea925a2a892c_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_e03dcf0155db4ff37a_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_25e7c41d5bbf91301e_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_d82cc9c59cf1d8756a_fk","columns":["data_space_id","packet_id"],"target":"coordination.transfer_packets","targetColumns":["data_space_id","id"]},{"name":"p_7891836fa83665538f_fk","columns":["data_space_id","evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_002037532b7b26160a_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_f34a064be4885d05ca_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("coordination.transfer_packet_items", transferPacketItems);
