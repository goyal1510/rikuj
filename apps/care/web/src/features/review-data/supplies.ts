import {
  stockHoldingSchema,
  stockMovementSchema,
  stockCountSchema,
} from "@rikuj/care-contracts/stock-view";
import {
  purchaseRequestSchema,
  purchaseOrderSchema,
  goodsReceiptSchema,
  goodsAcceptanceSchema,
} from "@rikuj/care-contracts/purchasing-view";
import { supplierReturnSchema } from "@rikuj/care-contracts/purchasing-return-view";
import {
  supplyInputSchema,
  supplyReturnSchema,
} from "@rikuj/care-contracts/dispensing-view";
import { fulfilmentSchema } from "@rikuj/care-contracts/fulfilment-view";
import { payableSourceInputSchema } from "@rikuj/care-contracts/payable-source-view";
import type { ReviewStates, ReviewPerson } from "./model";
import {
  sourceEvidence,
  sourceRecord,
  scopeOf,
  reviewId,
  reviewAt,
  reviewLater,
  versionMeta,
} from "./model";

export function addSupplies(states: ReviewStates, people: ReviewPerson[]) {
  for (const person of people.filter((p) => p.index % 5 === 1)) {
    const n = person.index,
      scope = scopeOf(person),
      id = (kind: string) => reviewId(kind, n, person.organizationId),
      base = { ...scope, recordedAt: reviewAt, recordedBy: "administrator" };
    const holdingId = id("STK"),
      movementId = id("STM");
    const product = [
      "Examination Gloves",
      "Gauze Packs",
      "Oral Care Product",
      "Sample Containers",
    ][Math.floor(n / 3) % 4]!;
    states.stockStore.holdings.push({
      ...base,
      publicId: holdingId,
      ...stockHoldingSchema.parse({
        productDescription: product,
        sourceBatchReference: `LOT-${500 + n}`,
        locationText: "Main Store",
        unitText: "Pack",
        openingQuantity: "200",
        sourceTimingText: "02 Dec 2026 Opening Count",
        sourceContext: "Store Opening Register",
        availability: n % 4 === 0 ? "held" : "available",
        availabilityBasis:
          n % 4 === 0
            ? "Batch inspection pending"
            : "Available according to recorded store check",
        expiryOn: "2027-12-31",
      }),
    });
    states.stockStore.movements.push({
      ...base,
      publicId: movementId,
      ...stockMovementSchema.parse({
        holdingId,
        direction: "out",
        quantity: "1",
        unitText: "Pack",
        purpose: "department_issue",
        sourceParty: "Main Store",
        sourceTimingText: "02 Dec 2026 Morning",
        sourceContext: "Department issue slip",
      }),
    });
    states.stockCountStore.counts.push({
      ...base,
      publicId: id("SCN"),
      ...stockCountSchema.parse({
        holdingId,
        countedQuantity: n % 7 === 0 ? "198" : "199",
        countedUnit: "Pack",
        scopeBasis: "Same holding and source stock unit",
        sourceParty: "Store Count Team",
        sourceTimingText: "02 Dec 2026 After Issue",
        evidence: "Physical stock count register",
      }),
      comparison: {
        quantity: "199",
        unitText: "Pack",
        openingQuantity: "200",
        movementIds: [movementId],
        capturedAt: reviewLater,
      },
    });
    const requestId = id("PRQ"),
      itemId = id("PRI"),
      orderId = id("POR"),
      lineId = id("POL"),
      receiptId = id("GRN");
    const request = purchaseRequestSchema.parse({
      requestingFunction: "Stores",
      destinationText: "Main Store",
      reason: "Replenish the recorded stock holding",
      items: [{ description: product, quantity: "20", unitText: "Pack" }],
    });
    states.purchaseRequestStore.requests.push({
      ...base,
      publicId: requestId,
      ...request,
      items: request.items.map((item) => ({ ...item, publicId: itemId })),
    });
    const order = purchaseOrderSchema.parse({
      supplierName: [
        "Aravali Medical Supplies",
        "Jaipur Care Distributors",
        "Green Valley Consumables",
      ][n % 3]!,
      deliveryLocation: "Main Store",
      referenceText: `PO-DEC-${1000 + n}`,
      termsText: "Delivery and invoice subject to receiving checks",
      items: [
        {
          description: product,
          quantity: "20",
          unitText: "Pack",
          lineId,
          requestLinks: [{ requestId, itemId }],
          associationBasis:
            "Replenishment request for the same product and source unit",
          unitPrice: "25",
          unitPriceCurrency: "INR",
          unitPriceBasis: "Per Pack",
        },
      ],
    });
    states.purchaseOrderStore.orders.push({
      ...scope,
      publicId: orderId,
      versions: [
        {
          ...versionMeta,
          ...order,
          items: order.items.map((item) => ({ ...item, lineId })),
          sourceIssue: sourceRecord,
        },
      ],
    });
    states.goodsReceiptStore.deliveries.push({
      ...base,
      publicId: receiptId,
      ...goodsReceiptSchema.parse({
        ...sourceEvidence,
        orderId,
        orderVersion: 1,
        lineId,
        deliveredDescription: product,
        deliveredQuantity: "20",
        deliveredUnit: "Pack",
        associationBasis: "Delivery note names this order line",
        custodyContext: "Main Store Receiving Counter",
        deliveryReference: `DEL-${1000 + n}`,
      }),
      acceptance: {
        ...goodsAcceptanceSchema.parse({
          ...sourceEvidence,
          acceptedQuantity: "18",
          heldQuantity: "2",
          rejectedQuantity: "0",
          unitText: "Pack",
        }),
        recordedAt: reviewLater,
        recordedBy: "administrator",
      },
    });
    states.supplierReturnStore.returns.push({
      ...base,
      publicId: id("SRT"),
      ...supplierReturnSchema.parse({
        ...sourceEvidence,
        receiptId,
        requestedQuantity: "2",
        requestedUnit: "Pack",
        requestedDestination: order.supplierName,
        reason: "Packaging inspection concern in held quantity",
      }),
    });
    states.payableSourceStore.rows.push({
      ...scope,
      ...sourceRecord,
      publicId: id("PAY"),
      ...payableSourceInputSchema.parse({
        ...sourceEvidence,
        counterpartyName: order.supplierName,
        purposeText: "Consumables Purchase Invoice",
        responsiblePartyContext: "Operating Organisation",
        obligationContext: "Invoice under receiving review",
        dueContext: "Due date to be confirmed from supplier terms",
        amount: "500",
        currency: "INR",
        amountContext: "Supplier invoice amount, not a payment",
        orderId,
        orderVersion: 1,
        goodsReceiptId: receiptId,
        associationBasis: "Invoice names this order and delivery",
      }),
      events: [],
    });
    const prescription = states.prescriptionStore.prescriptions.find(
      (row) => row.patientId === person.publicId,
    );
    if (!prescription) continue;
    const version = prescription.versions[0]!;
    version.issued = { at: reviewAt, actorId: "doctor" };
    version.data.items[0]!.directionsText =
      "Follow the written product instructions recorded with the issued source prescription.";
    const supplyId = id("DSP"),
      line = version.data.items[0]!;
    const supply = {
      ...base,
      publicId: supplyId,
      patientId: person.publicId,
      ...supplyInputSchema.parse({
        prescriptionId: prescription.publicId,
        prescriptionVersion: 1,
        lineId: line.lineId,
        suppliedDescription: line.medicationText,
        quantity: "1",
        unitText: "Pack",
        sourceParty: "Pharmacy Counter",
        sourceTimingText: "02 Dec 2026 Morning",
        sourceContext: "Preparation register",
        matchBasis: "Prepared item names the issued instruction line",
      }),
      handover:
        n % 2
          ? {
              ...sourceEvidence,
              sourceParty: "Pharmacy Counter",
              sourceTimingText: "02 Dec 2026 Afternoon",
              recipientContext: person.recordedName,
              recordedAt: reviewLater,
              recordedBy: "administrator",
            }
          : undefined,
    };
    states.supplyStore.supplies.push(supply);
    if (supply.handover)
      states.supplyReturnStore.requests.push({
        ...base,
        publicId: id("RET"),
        patientId: person.publicId,
        ...supplyReturnSchema.parse({
          supplyId,
          requestedQuantity: "1",
          requestedUnit: "Pack",
          sourceParty: person.recordedName,
          sourceTimingText: "02 Dec 2026 Afternoon",
          reason: "Unopened pack return enquiry",
          sourceContext:
            "Patient request; receipt and acceptance remain separate",
        }),
      });
    states.fulfilmentStore.rows.push({
      ...scope,
      ...sourceRecord,
      publicId: id("FUL"),
      patientName: person.recordedName,
      ...fulfilmentSchema.parse({
        ...sourceEvidence,
        supplyId,
        expectedSupplyStamp: JSON.stringify({ supply, version }),
        title: "Pharmacy Collection",
        mode: "collection",
        recipientContext: person.recordedName,
        locationContext: "Pharmacy Counter",
        timingContext: "Afternoon Collection",
        scopeText: "Coordinate collection of the prepared item",
      }),
      supplySnapshot: structuredClone(supply),
      events: [],
    });
  }
}
