# Pharmacy and stock purchasing

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="pharmacy-and-stock-purchasing"></a>

### Pharmacy and stock purchasing

Staff surface; pharmacy business or enabled hospital/clinic pharmacy, stores and procurement. Pharmacist/supply function owns actual dispensing; stores owns custody; purchaser/financial approver separate. Source prescriptions do not grant general access to referring clinic records.

| Page key and label | Proposed path | Placement | User task and candidate actions | Facts, handoff and important limit |
| --- | --- | --- | --- | --- |
| `pharmacy.work` — Dispensing work | `/pharmacy/dispensing` | S | Find prescriptions/requests and actual supplied remainder | Partial supply not completed prescription |
| `pharmacy.new` — New supply or sale | `/pharmacy/supplies/new` | R | Record lawful transaction context and actual items/batches | Patient linking conditional; anonymous counter sale not forced into fake patient |
| `pharmacy.detail` — Supply detail | `/pharmacy/supplies/{supply}/detail` | R | Inspect prescribed versus supplied items/versions and receipt | No automatic substitution or second financial posting |
| `pharmacy.returns` — Pharmacy returns | `/pharmacy/returns` | S | Record returned items and disposition/financial work | Physical return, accepted credit and actual refund separate |
| `pharmacy.fulfilment` — Fulfilment work | `/pharmacy/fulfilment` | S | Track accepted collection/delivery work if offered | Order acceptance, dispatched and received not interchangeable |
| `stock.balance` — Stock | `/stock` | S | Inspect product/batch/location quantities and availability | Stock on hand not all usable; units and source maintained |
| `stock.batch` — Batch detail | `/stock/batches/{batch}/detail` | R | Inspect movements/expiry/source and related supply | Catalogue item versus physical batch explicit |
| `stock.expiry` — Stock exceptions | `/stock/exceptions` | S | Review expiry/damage/shortage/discrepancies | Decisions need authority, not automatic write-off |
| `purchase.requests` — Purchase requests | `/purchasing/requests` | S | Review indents and requested quantities | Request not approved order |
| `purchase.orders` — Purchase orders | `/purchasing/orders` | S | Track approved order and supplier commitments | Receipt and payable/payment remain distinct |
| `purchase.new` — Prepare purchase order | `/purchasing/orders/new` | R | Propose supplier/items/terms and seek approval | No selected universal approval thresholds |
| `purchase.order` — Purchase order detail | `/purchasing/orders/{order}/detail` | R | Inspect revisions, receipts and remaining obligation | Approved version/source retained |
| `purchase.receipts` — Goods receipts | `/purchasing/receipts` | S | Record delivered versus accepted quantity/batch | Received goods not automatically supplier paid |
| `stock.movements` — Issues and transfers | `/stock/movements` | S | Record issue/return/transfer with sending/receiving context | Despatched stock not assumed received |
| `stock.counts` — Stock counts | `/stock/counts` | S | Review count/source discrepancies and decisions | Count correction not unexplained overwritten balance |
| `purchase.returns` — Supplier returns | `/purchasing/returns` | S | Track physical return, supplier credit and remaining amount | Return acceptance is not bank receipt |
