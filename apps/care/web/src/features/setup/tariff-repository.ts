"use client";
import {
  tariffInputSchema,
  type TariffInput,
  type TariffView,
  type TariffVersionView,
} from "@rikuj/care-contracts/tariff-view";
import { createBrowserStore } from "../local/browser-store";
import {
  assertLocalDuty,
  inLocalScope,
  type LocalActionContext,
} from "../local/action-context";
import { directoryRepository } from "../directories/local-repository";
const initial: {
  version: 1;
  tariffs: TariffView[];
  next: number;
  receipts: Record<
    string,
    { signature: string; tariffId: string; versionId: string }
  >;
} = {
  version: 1,
  tariffs: [
    {
      publicId: "SVR-TRF-00000001",
      organizationId: "savera",
      facilityId: "north",
      versions: [
        {
          publicId: "SVR-TRV-00000001",
          version: 1,
          name: "Clinic Service Tariff",
          effectiveFrom: "2026-12-01",
          openEnded: true,
          currency: "INR",
          sourceReference: "Supplied Tariff Sheet — December 2026",
          state: "supplied",
          recordedAt: "2026-12-01T04:00:00Z",
          recordedBy: "administrator",
          items: [
            {
              targetKind: "service",
              targetId: "SVR-SVC-00000001",
              unitPrice: "500.00",
              priceUnit: "Consultation",
            },
            {
              targetKind: "service",
              targetId: "SVR-SVC-00000002",
              unitPrice: "800.00",
              priceUnit: "Consultation",
            },
            {
              targetKind: "service",
              targetId: "SVR-SVC-00000003",
              unitPrice: "300.00",
              priceUnit: "Consultation",
            },
          ],
        },
      ],
    },
  ],
  next: 2,
  receipts: {},
};
export const tariffStore = createBrowserStore(
  "rikuj.local.tariffs.v1",
  initial,
  (value) => {
    const state = value as typeof initial;
    return state?.version === 1 &&
      Array.isArray(state.tariffs) &&
      state.receipts
      ? state
      : initial;
  },
);
export function tariffInput(version: TariffVersionView) {
  return tariffInputSchema.parse(
    Object.fromEntries(
      Object.keys(tariffInputSchema.shape).map((key) => [
        key,
        (version as unknown as Record<string, unknown>)[key],
      ]),
    ),
  );
}
export const tariffRepository = {
  save(
    input: TariffInput,
    context: LocalActionContext,
    key: string,
    tariffId?: string,
    expectedVersion = 0,
  ) {
    assertLocalDuty(context, "operations");
    const data = tariffInputSchema.parse(input);
    const state = tariffStore.read();
    const signature = JSON.stringify({
      data,
      context,
      tariffId,
      expectedVersion,
    });
    if (!key) throw new Error("A Save Reference Is Required");
    const receipt = state.receipts[key];
    if (receipt) {
      if (receipt.signature !== signature)
        throw new Error(
          "This Save Reference Was Used For Different Rate Details",
        );
      const existing = state.tariffs.find(
        (tariff) =>
          tariff.publicId === receipt.tariffId && inLocalScope(tariff, context),
      );
      if (!existing) throw new Error("Saved Tariff Is Not Available");
      return existing;
    }
    const current = tariffId
      ? state.tariffs.find(
          (tariff) =>
            tariff.publicId === tariffId && inLocalScope(tariff, context),
        )
      : undefined;
    if (tariffId && !current)
      throw new Error("Tariff Not Available In This Workspace");
    if ((current?.versions.at(-1)?.version ?? 0) !== expectedVersion)
      throw new Error("Tariff Changed. Load The Current Version Before Saving");
    const targets = new Set<string>();
    for (const item of data.items) {
      if (
        !directoryRepository.get(
          item.targetKind === "service" ? "services" : "products",
          item.targetId,
          context,
        )
      )
        throw new Error("A Rate Item Is Not In This Workspace's Catalogue");
      const target = JSON.stringify([
        item.targetKind,
        item.targetId,
        item.priceUnit,
        item.sourceItemCode,
        item.inclusions,
      ]);
      if (targets.has(target))
        throw new Error(
          "The Same Rate Basis Is Repeated In This Tariff Version",
        );
      targets.add(target);
    }
    const prefix = context.organizationId === "savera" ? "SVR" : "RVB";
    const version: TariffVersionView = {
      ...data,
      publicId: `${prefix}-TRV-${String(state.next).padStart(8, "0")}`,
      version: expectedVersion + 1,
      state: "draft",
      recordedAt: new Date().toISOString(),
      recordedBy: context.actorId,
      previousVersionId: current?.versions.at(-1)?.publicId,
    };
    const tariff: TariffView = current
      ? { ...current, versions: [...current.versions, version] }
      : {
          publicId: `${prefix}-TRF-${String(state.next).padStart(8, "0")}`,
          organizationId: context.organizationId,
          facilityId: context.facilityId,
          versions: [version],
        };
    tariffStore.write({
      ...state,
      next: state.next + 1,
      tariffs: current
        ? state.tariffs.map((item) =>
            item.publicId === current.publicId ? tariff : item,
          )
        : [...state.tariffs, tariff],
      receipts: {
        ...state.receipts,
        [key]: {
          signature,
          tariffId: tariff.publicId,
          versionId: version.publicId,
        },
      },
    });
    return tariff;
  },
};
