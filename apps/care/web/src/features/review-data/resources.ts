import {
  sterileSetSchema,
  sterilePackSchema,
} from "@rikuj/care-contracts/sterile-supply-view";
import {
  sterileCycleSchema,
  packDispositionSchema,
} from "@rikuj/care-contracts/sterile-processing-view";
import { packHandoffSchema } from "@rikuj/care-contracts/pack-handoff-view";
import { criticalCareSchema } from "@rikuj/care-contracts/critical-care-view";
import { periodReviewSchema } from "@rikuj/care-contracts/period-review-view";
import type { ReviewStates } from "./model";
import {
  reviewId,
  sourceEvidence,
  sourceRecord,
  versionMeta,
  reviewDate,
} from "./model";

export function addResources(states: ReviewStates) {
  for (const facilityId of ["north", "hospital", "riverbend"] as const)
    for (let n = 0; n < 8; n++) {
      const organizationId =
          facilityId === "riverbend" ? "riverbend" : "savera",
        index =
          n +
          (facilityId === "north" ? 0 : facilityId === "hospital" ? 20 : 40),
        scope = { organizationId, facilityId },
        id = (kind: string) => reviewId(kind, index, organizationId);
      const set = {
        ...versionMeta,
        ...sterileSetSchema.parse({
          ...sourceEvidence,
          name: [
            "Examination Set",
            "Dressing Set",
            "Dental Instrument Set",
            "Procedure Support Set",
          ][n % 4]!,
          contentsContext: "Contents as described in the set register",
          contents: [
            {
              itemDescription: "Reusable Instrument",
              quantity: "4",
              unitText: "Pieces",
              quantityContext: "Count in recorded set list",
            },
          ],
        }),
      };
      states.sterileSetStore.rows.push({
        ...scope,
        publicId: id("SST"),
        versions: [set],
      });
      const pack = {
        ...scope,
        ...sourceRecord,
        publicId: id("SPK"),
        ...sterilePackSchema.parse({
          ...sourceEvidence,
          setId: id("SST"),
          setVersion: 1,
          sourcePackReference: `PACK-${1000 + index}`,
          referenceIssuer: "Sterile Services Register",
          packIdentityContext: "Labelled pack in the source register",
          contentsVerificationContext:
            "Pack contents recorded separately from sterilisation disposition",
          custodyContext: "Sterile Services Receiving Area",
        }),
        setName: set.name,
        contentsSnapshot: set.contents,
      };
      states.sterilePackStore.rows.push(pack);
      const cycle = {
        ...versionMeta,
        ...sterileCycleSchema.parse({
          ...sourceEvidence,
          packIds: [pack.publicId],
          processingOrganisation: "Sterile Services",
          sourceCycleReference: `CYCLE-${1000 + index}`,
          referenceIssuer: "Sterile Services Register",
          machineContext: "Processing Unit",
          processingContext:
            "Source processing account; clinical release is a separate decision",
          sourceResult:
            n % 3 === 0
              ? "reported_failed"
              : n % 3 === 1
                ? "reported_completed"
                : "unknown",
        }),
        packSnapshots: [
          {
            publicId: pack.publicId,
            setId: pack.setId,
            setVersion: 1,
            setName: pack.setName,
            sourcePackReference: pack.sourcePackReference,
            contentsSnapshot: pack.contentsSnapshot,
          },
        ],
      };
      states.sterileCycleStore.rows.push({
        ...scope,
        publicId: id("SCY"),
        versions: [cycle],
      });
      const knownCycleEvidence = [{ cycleId: id("SCY"), version: 1 }];
      states.packDispositionStore.rows.push({
        ...scope,
        ...sourceRecord,
        publicId: id("SPD"),
        ...packDispositionSchema.parse({
          ...sourceEvidence,
          packId: pack.publicId,
          cycleId: id("SCY"),
          cycleVersion: 1,
          sourceCycleContext: "Linked source processing cycle",
          decisionContext:
            "Keep pack on hold pending authorised source disposition",
          disposition: "held",
        }),
        packReference: pack.sourcePackReference,
        knownCycleEvidence,
        cycleResultAtCapture: cycle.sourceResult,
      });
      states.packHandoffStore.rows.push({
        ...scope,
        ...sourceRecord,
        publicId: id("SPH"),
        ...packHandoffSchema.parse({
          ...sourceEvidence,
          packId: pack.publicId,
          kind: "receipt",
          routeContext: "Processing Unit To Inspection Area",
          conditionContext: "Pack held pending disposition review",
          activityContext:
            "Documentary receipt only; not a use or release account",
        }),
        packReference: pack.sourcePackReference,
        knownCycleEvidence,
        knownDispositionIds: [id("SPD")],
      });
      states.savedReportStore.views.push({
        ...scope,
        publicId: id("RPV"),
        actorId: "administrator",
        versions: [
          {
            ...versionMeta,
            name: [
              "Patient Flow Review",
              "Financial Sources",
              "Stock Exceptions",
              "Open Work Review",
            ][n % 4]!,
            archived: n === 7,
            selection:
              n % 4 === 0
                ? {
                    kind: "flow",
                    range: { from: reviewDate, through: reviewDate },
                    cohort: "all",
                  }
                : n % 4 === 1
                  ? { kind: "finance", sourceKind: "all" }
                  : n % 4 === 2
                    ? { kind: "resource", cohort: "held" }
                    : { kind: "work", cohort: "all" },
          },
        ],
      });
      if (n === 0)
        states.periodReviewStore.rows.push({
          ...scope,
          publicId: id("PER"),
          versions: [
            {
              ...versionMeta,
              ...periodReviewSchema.parse({
                ...sourceEvidence,
                title: "December Collection Review",
                entityAccountContext: "Operating Collection Account",
                periodContext: "02 Dec 2026 Source Cutoff",
                fromDate: reviewDate,
                throughDate: reviewDate,
                currency: "INR",
                positionBasis:
                  "Source positions remain unestablished; no calculated closing balance",
                unresolvedContext:
                  "Reconcile source batches and identify outstanding differences",
                settlementIds: [],
                expectedSourceStamp: "[]",
              }),
              settlementSnapshots: [],
            },
          ],
          events: [],
        });
    }
  for (const stay of states.hospitalStore.cases
    .filter((row) => row.admission && !row.departure)
    .slice(0, 8)) {
    const person = states.patientStore.patients.find(
      (row) => row.publicId === stay.patientId,
    )!;
    const movement = stay.movements.at(-1),
      bed = states.hospitalStore.beds.find((row) => row.id === movement?.bedId);
    states.criticalCareStore.rows.push({
      organizationId: stay.organizationId,
      facilityId: stay.facilityId,
      ...sourceRecord,
      publicId: reviewId(
        "CCW",
        Number(stay.publicId.split("-").at(-1)) - 900001,
      ),
      patientId: person.publicId,
      patientName: person.recordedName!,
      ...criticalCareSchema.parse({
        ...sourceEvidence,
        stayId: stay.publicId,
        stayBasis: {
          stayId: stay.publicId,
          patientId: person.publicId,
          recommendationText: stay.recommendation.source,
          recommendedAt: stay.recommendation.recordedAt,
          admissionAt: stay.admission?.at,
          currentLocation:
            bed && movement
              ? {
                  bedId: bed.id,
                  label: bed.label,
                  ward: bed.ward,
                  fromAt: movement.fromAt,
                }
              : undefined,
        },
        title: "Care Team Handoff Review",
        unitContext: "Requested Higher-Acuity Review; Transfer Not Established",
        teamContext: "Primary Clinical And Nursing Teams",
        careContext: "Care coordination account linked to the current stay",
        pendingContext: "Confirm accepting unit and remaining work",
      }),
      stayBasis: {
        stayId: stay.publicId,
        patientId: person.publicId,
        recommendationText: stay.recommendation.source,
        recommendedAt: stay.recommendation.recordedAt,
        admissionAt: stay.admission?.at,
        currentLocation:
          bed && movement
            ? {
                bedId: bed.id,
                label: bed.label,
                ward: bed.ward,
                fromAt: movement.fromAt,
              }
            : undefined,
      },
      events: [],
    });
  }
}
