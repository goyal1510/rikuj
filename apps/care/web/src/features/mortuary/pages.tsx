"use client";
import {
  mortuaryFields,
  mortuaryActivityFields,
  mortuaryActivityOptions,
  mortuaryFollowUp,
  mortuaryRelatedKinds,
  mortuaryCustodyFields,
  mortuaryDirectionFields,
  type MortuaryInput,
  type MortuaryActivityInput,
  type MortuaryView,
} from "@rikuj/care-contracts/mortuary-view";
import { pageRegistry } from "../../config/navigation";
import { createPatientSourcePages } from "../local/patient-source-pages";
import {
  mortuaryStore,
  mortuaryFor,
  mortuaryRepository,
} from "./local-repository";
const pages = createPatientSourcePages<
  MortuaryInput,
  MortuaryActivityInput,
  MortuaryView
>({
  keys: {
    list: "specialty.death",
    create: "specialty.deathNew",
    detail: "specialty.deathDetail",
    history: "specialty.deathHistory",
    activity: "specialty.deathActivity",
  },
  routes: {
    list: () => pageRegistry.build("specialty.death"),
    create: () => pageRegistry.build("specialty.deathNew"),
    detail: (record) => pageRegistry.build("specialty.deathDetail", { record }),
    history: (record) =>
      pageRegistry.build("specialty.deathHistory", { record }),
    activity: (record) =>
      pageRegistry.build("specialty.deathActivity", { record }),
  },
  initial: {
    patientId: "",
    title: "",
    declarationContext: "",
    caseContext: "",
    requestContext: "",
    remainingWork: "",
    sourceName: "",
    sourceTimingText: "",
    evidence: "",
  },
  initialActivity: {
    kind: "clarification",
    scopeText: "",
    responsibleContext: "",
    remainingWork: "",
    sourceName: "",
    sourceTimingText: "",
    evidence: "",
    documentIds: [],
  },
  fields: mortuaryFields,
  activityFields: mortuaryActivityFields,
  fieldsByActivity: {
    custody_receipt: mortuaryCustodyFields,
    handover: mortuaryCustodyFields,
    decision: mortuaryDirectionFields,
    hold: mortuaryDirectionFields,
    hold_resolution: mortuaryDirectionFields,
    release_direction: mortuaryDirectionFields,
  },
  options: mortuaryActivityOptions,
  relatedKinds: mortuaryRelatedKinds,
  useRows: (context) => mortuaryFor(mortuaryStore.useValue(), context),
  record: mortuaryRepository.record,
  activity: mortuaryRepository.activity,
  followUp: mortuaryFollowUp,
  historyFields: (e) =>
    [
      ...mortuaryActivityFields,
      ...mortuaryCustodyFields,
      ...mortuaryDirectionFields,
    ]
      .filter((f) => Boolean(e[f.key]))
      .map((f) => ({ key: f.key, label: f.label, value: e[f.key] })),
});
export const MortuaryList = pages.List;
export const MortuaryNew = pages.New;
export const MortuaryDetail = pages.Detail;
