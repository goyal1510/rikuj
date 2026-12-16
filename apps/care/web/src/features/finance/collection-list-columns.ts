import type { CollectionView } from "@rikuj/care-contracts/collection-view";
import {
  createColumnHelper,
  type DataTableFeatures,
} from "@rikuj/ui/table-features";
import { compareDecimalAmounts } from "@rikuj/values/decimal";

/** Latest evidence only: an older receipt or the reported payment is not a fallback. */
function latestReceipt(row: CollectionView) {
  const event = row.events.at(-1);
  return event?.outcome === "received" &&
    event.amount !== undefined &&
    event.currency
    ? { amount: event.amount, currency: event.currency }
    : undefined;
}

const helper = createColumnHelper<DataTableFeatures, CollectionView>();
export const latestReceiptColumn = helper.accessor(
  (row) => {
    const receipt = latestReceipt(row);
    return receipt
      ? `${receipt.amount} ${receipt.currency}`
      : "Not Established";
  },
  {
    id: "receipt",
    header: "Latest Source Receipt",
    sortFn: (a, b) => {
      const left = latestReceipt(a.original),
        right = latestReceipt(b.original);
      if (!left) return right ? 1 : 0;
      if (!right) return -1;
      return (
        left.currency.localeCompare(right.currency) ||
        compareDecimalAmounts(left.amount, right.amount)
      );
    },
  },
);
