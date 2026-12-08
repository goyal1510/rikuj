"use client";
import {
  VersionedRecordList,
  type VersionedRecordListProps,
} from "@rikuj/ui/versioned-record-list";
import { WorkspaceLink } from "../workspace/workspace-link";
/** Clinical navigation adapter; reusable history layout lives in the shared UI package. */
export function VersionedClinicalRecords<T extends { version: number }>(
  props: Omit<VersionedRecordListProps<T>, "LinkComponent">,
) {
  return <VersionedRecordList {...props} LinkComponent={WorkspaceLink} />;
}
