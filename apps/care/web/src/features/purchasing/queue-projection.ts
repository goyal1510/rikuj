import type { PatientScope } from "@rikuj/care-contracts/patient-view";
import type {
  PurchaseRequestView,
  PurchaseOrderView,
  GoodsReceiptView,
} from "@rikuj/care-contracts/purchasing-view";
import type { SupplierReturnView } from "@rikuj/care-contracts/purchasing-return-view";
import { requestOrderVersions } from "./request-order-projection";
const inScope = (row: PatientScope, scope: PatientScope) =>
  row.organizationId === scope.organizationId &&
  row.facilityId === scope.facilityId;
/** Account summaries preserve source versions and units; they do not infer approval, fulfilment or financial closure. */
export function purchaseRequestRows(
  requests: readonly PurchaseRequestView[],
  orders: readonly PurchaseOrderView[],
  scope: PatientScope,
) {
  return requests
    .filter((r) => inScope(r, scope))
    .map((record) => ({
      record,
      linkedVersions: requestOrderVersions(record, orders).length,
    }));
}
export function purchaseOrderRows(
  orders: readonly PurchaseOrderView[],
  scope: PatientScope,
) {
  return orders
    .filter((r) => inScope(r, scope))
    .flatMap((record) => {
      const current = record.versions.at(-1);
      return current
        ? [
            {
              record,
              current,
              context: current.sourceIssue
                ? "Source Issue Recorded"
                : "No Source Issue Recorded",
              sourceIssueVersions: record.versions.filter((v) => v.sourceIssue)
                .length,
            },
          ]
        : [];
    });
}
export function goodsReceiptRows(
  receipts: readonly GoodsReceiptView[],
  orders: readonly PurchaseOrderView[],
  scope: PatientScope,
) {
  return receipts
    .filter((r) => inScope(r, scope))
    .map((record) => {
      const order = orders.find(
        (r) => r.publicId === record.orderId && inScope(r, scope),
      );
      const version = order?.versions.find(
        (v) => v.version === record.orderVersion,
      );
      const line = version?.items.find((i) => i.lineId === record.lineId);
      return {
        record,
        version: line ? version : undefined,
        order: line ? order : undefined,
        orderLabel:
          line && version
            ? `${version.supplierName} · Version ${version.version}`
            : "Source Order Version Not Currently Available",
        context: record.acceptance
          ? "Source Decision Recorded"
          : "Awaiting Source Evidence",
      };
    });
}
export function supplierReturnRows(
  returns: readonly SupplierReturnView[],
  receipts: readonly GoodsReceiptView[],
  scope: PatientScope,
) {
  return returns
    .filter((r) => inScope(r, scope))
    .map((record) => {
      const receipt = receipts.find(
        (r) => r.publicId === record.receiptId && inScope(r, scope),
      );
      return {
        record,
        receipt,
        delivery: receipt
          ? `${receipt.deliveredDescription} · ${receipt.deliveredQuantity} ${receipt.deliveredUnit}`
          : "Original Delivery Not Currently Available",
      };
    });
}
