export type LocalSaveReceipt = { signature: string; id: string };
/** Shared local UI retry lookup. The caller owns duty checks, signature inputs and readable record scope. */
export function replayLocalReceipt<Row>(
  receipt: LocalSaveReceipt | undefined,
  signature: string,
  lookup: (id: string) => Row | undefined,
  unavailable: string,
) {
  if (!receipt) return undefined;
  if (receipt.signature !== signature)
    throw new Error("Save Reference Was Used For Different Changes");
  const row = lookup(receipt.id);
  if (!row) throw new Error(unavailable);
  return row;
}
