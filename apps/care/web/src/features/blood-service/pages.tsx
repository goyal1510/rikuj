"use client";
import {
  bloodRequestFields,
  bloodActivityFields,
  bloodActivityOptions,
  bloodFollowUp,
  bloodRelatedKinds,
  bloodUnitFields,
  type BloodRequestInput,
  type BloodActivityInput,
  type BloodRequestView,
} from "@rikuj/care-contracts/blood-service-view";
import { pageRegistry } from "../../config/navigation";
import { createPatientSourcePages } from "../local/patient-source-pages";
import {
  bloodRequestStore,
  bloodRequestFor,
  bloodRequestRepository,
} from "./local-repository";
const pages = createPatientSourcePages<
  BloodRequestInput,
  BloodActivityInput,
  BloodRequestView
>({
  keys: {
    list: "specialty.blood",
    create: "specialty.bloodNew",
    detail: "specialty.bloodDetail",
    history: "specialty.bloodHistory",
    activity: "specialty.bloodActivity",
  },
  routes: {
    list: () => pageRegistry.build("specialty.blood"),
    create: () => pageRegistry.build("specialty.bloodNew"),
    detail: (record) => pageRegistry.build("specialty.bloodDetail", { record }),
    history: (record) =>
      pageRegistry.build("specialty.bloodHistory", { record }),
    activity: (record) =>
      pageRegistry.build("specialty.bloodActivity", { record }),
  },
  initial: {
    patientId: "",
    title: "",
    componentContext: "",
    sampleContext: "",
    requesterContext: "",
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
  fields: bloodRequestFields,
  activityFields: bloodActivityFields,
  fieldsByActivity: { unit_reference: bloodUnitFields },
  options: bloodActivityOptions,
  relatedKinds: bloodRelatedKinds,
  useRows: (context) => bloodRequestFor(bloodRequestStore.useValue(), context),
  record: bloodRequestRepository.record,
  activity: bloodRequestRepository.activity,
  followUp: bloodFollowUp,
  historyFields: (e) =>
    [...bloodActivityFields, ...bloodUnitFields]
      .filter((f) => Boolean(e[f.key]))
      .map((f) => ({ key: f.key, label: f.label, value: e[f.key] })),
});
export const BloodList = pages.List;
export const BloodNew = pages.New;
export const BloodDetail = pages.Detail;
