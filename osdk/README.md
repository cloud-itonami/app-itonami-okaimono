<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-okaimono — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-okaimono-v1`
- **Display Name**: Okaimono D2C OEM Marketplace Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `okaimonoD2cMarketplaceToRepositoryAnchor` -> `gov.RepositoryAnchor`, `okaimonoD2cMarketplaceToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 8 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `ProductListing` (PK: `entityId`) — A catalog entry for an OEM-manufactured product available on the okaimono marketplace, including pricing, inventory linkage, and publication state.
- `PurchaseOrder` (PK: `entityId`) — A shopper-initiated order capturing line items, payment intent, and fulfillment routing for the okaimono marketplace.
- `FulfillmentShipment` (PK: `entityId`) — A shipment record tracking the physical dispatch of goods from OEM warehouse to the shopper, including carrier and tracking details.
- `SettlementRecord` (PK: `entityId`) — A financial settlement entry reconciling payment received from the shopper against OEM payout obligations and platform fees.
- `TitheAllocation` (PK: `entityId`) — A tithe (zakyo) distribution record computing the obligatory share from marketplace revenue per the etzhayyim tithe policy.
- `InventoryItem` (PK: `entityId`) — An inventory tracking record for an OEM product at a specific warehouse, maintaining stock levels and replenishment thresholds.
