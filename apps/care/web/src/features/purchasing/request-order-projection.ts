import type {
  PurchaseRequestView,
  PurchaseOrderView,
} from "@rikuj/care-contracts/purchasing-view";
/** Preserve the exact order version and request-item link; latest supplier/version is not substituted for old evidence. */
export function requestOrderVersions(
  request: PurchaseRequestView,
  orders: readonly PurchaseOrderView[],
) {
  return orders
    .filter(
      (r) =>
        r.organizationId === request.organizationId &&
        r.facilityId === request.facilityId,
    )
    .flatMap((order) =>
      order.versions.flatMap((version) => {
        const items = version.items.filter((item) =>
          item.requestLinks.some(
            (link) =>
              link.requestId === request.publicId &&
              request.items.some((r) => r.publicId === link.itemId),
          ),
        );
        return items.length
          ? [{ orderId: order.publicId, version, items }]
          : [];
      }),
    );
}
