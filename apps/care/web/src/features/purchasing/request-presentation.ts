import type { PurchaseRequestView } from "@rikuj/care-contracts/purchasing-view";

/** Item identity for navigation, without replacing source quantities or requester facts. */
export function purchaseRequestLabel(
  request: Pick<PurchaseRequestView, "items">,
) {
  const descriptions = [
    ...new Set(request.items.map((item) => item.description)),
  ];
  if (!descriptions.length) return "Purchase Request";
  const visible = descriptions.slice(0, 2).join(" · ");
  return descriptions.length > 2
    ? `${visible} +${descriptions.length - 2} More`
    : visible;
}
