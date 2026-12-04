import type { PerformedWorkVersion } from "./performed-work-view";
/** Exact local source projections; no generic grant, procedure completion or version replacement implied. */
export type ClinicalPlanItemSelection = {
  key: string;
  planId: string;
  planVersion: number;
  itemVersionId: string;
  name: string;
  targetText?: string;
  title: string;
  recordedAt: string;
  recordedBy: string;
};
export type ClinicalWorkSelection = {
  key: string;
  workId: string;
  version: number;
  data: PerformedWorkVersion["data"];
  recordedAt: string;
  recordedBy: string;
};
