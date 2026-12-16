import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objProductListing = defineObject({
  apiName: "ProductListing",
  displayName: "Product Listing",
  pluralDisplayName: "Product Listings",
  description: "A catalog entry for an OEM-manufactured product available on the okaimono marketplace, including pricing, inventory linkage, and publication state.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    skuCode: str(),
    productName: str(),
    unitPriceYen: dbl(),
    isPublished: bool(),
    publishedAt: ts(),
    oemVendorId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPurchaseOrder = defineObject({
  apiName: "PurchaseOrder",
  displayName: "Purchase Order",
  pluralDisplayName: "Purchase Orders",
  description: "A shopper-initiated order capturing line items, payment intent, and fulfillment routing for the okaimono marketplace.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    orderNumber: str(),
    shopperId: str(),
    totalAmountYen: dbl(),
    orderStatus: str(),
    placedAt: ts(),
    isConfirmed: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFulfillmentShipment = defineObject({
  apiName: "FulfillmentShipment",
  displayName: "Fulfillment Shipment",
  pluralDisplayName: "Fulfillment Shipments",
  description: "A shipment record tracking the physical dispatch of goods from OEM warehouse to the shopper, including carrier and tracking details.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    trackingNumber: str(),
    carrierName: str(),
    shippedAt: ts(),
    isDelivered: bool(),
    warehouseCode: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSettlementRecord = defineObject({
  apiName: "SettlementRecord",
  displayName: "Settlement Record",
  pluralDisplayName: "Settlement Records",
  description: "A financial settlement entry reconciling payment received from the shopper against OEM payout obligations and platform fees.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    settlementBatchId: str(),
    grossAmountYen: dbl(),
    platformFeeYen: dbl(),
    oemPayoutYen: dbl(),
    settledAt: ts(),
    isReconciled: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTitheAllocation = defineObject({
  apiName: "TitheAllocation",
  displayName: "Tithe Allocation",
  pluralDisplayName: "Tithe Allocations",
  description: "A tithe (zakyo) distribution record computing the obligatory share from marketplace revenue per the etzhayyim tithe policy.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    allocationBatchId: str(),
    titheRateBasisPoints: int(),
    titheAmountYen: dbl(),
    sourceRevenueYen: dbl(),
    allocatedAt: ts(),
    isRemitted: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objInventoryItem = defineObject({
  apiName: "InventoryItem",
  displayName: "Inventory Item",
  pluralDisplayName: "Inventory Items",
  description: "An inventory tracking record for an OEM product at a specific warehouse, maintaining stock levels and replenishment thresholds.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    skuCode: str(),
    warehouseCode: str(),
    quantityOnHand: int(),
    reorderThreshold: int(),
    lastRestockedAt: ts(),
    isLowStock: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkProductListingHasInventory = defineLink({
  apiName: "productListingHasInventory",
  one: {
    object: objProductListing,
    metadata: {
      apiName: "inventoryRecords",
      displayName: "inventoryRecords",
      pluralDisplayName: "inventoryRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInventoryItem,
    metadata: {
      apiName: "productListing",
      displayName: "productListing",
      pluralDisplayName: "productListing",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPurchaseOrderContainsProduct = defineLink({
  apiName: "purchaseOrderContainsProduct",
  one: {
    object: objPurchaseOrder,
    metadata: {
      apiName: "orderedProducts",
      displayName: "orderedProducts",
      pluralDisplayName: "orderedProducts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProductListing,
    metadata: {
      apiName: "purchaseOrder",
      displayName: "purchaseOrder",
      pluralDisplayName: "purchaseOrder",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPurchaseOrderTriggersShipment = defineLink({
  apiName: "purchaseOrderTriggersShipment",
  one: {
    object: objPurchaseOrder,
    metadata: {
      apiName: "shipments",
      displayName: "shipments",
      pluralDisplayName: "shipments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFulfillmentShipment,
    metadata: {
      apiName: "purchaseOrder",
      displayName: "purchaseOrder",
      pluralDisplayName: "purchaseOrder",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPurchaseOrderGeneratesSettlement = defineLink({
  apiName: "purchaseOrderGeneratesSettlement",
  one: {
    object: objPurchaseOrder,
    metadata: {
      apiName: "settlementRecords",
      displayName: "settlementRecords",
      pluralDisplayName: "settlementRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSettlementRecord,
    metadata: {
      apiName: "purchaseOrder",
      displayName: "purchaseOrder",
      pluralDisplayName: "purchaseOrder",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSettlementRecordDrivesTithe = defineLink({
  apiName: "settlementRecordDrivesTithe",
  one: {
    object: objSettlementRecord,
    metadata: {
      apiName: "titheAllocations",
      displayName: "titheAllocations",
      pluralDisplayName: "titheAllocations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTitheAllocation,
    metadata: {
      apiName: "settlementRecord",
      displayName: "settlementRecord",
      pluralDisplayName: "settlementRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "okaimonoD2cMarketplaceToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "okaimonoD2cMarketplaceGovernedRecords",
      displayName: "okaimonoD2cMarketplaceGovernedRecords",
      pluralDisplayName: "okaimonoD2cMarketplaceGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProductListing,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "okaimonoD2cMarketplaceToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "okaimonoD2cMarketplaceDomainItems",
      displayName: "okaimonoD2cMarketplaceDomainItems",
      pluralDisplayName: "okaimonoD2cMarketplaceDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProductListing,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionPublishProductListing = defineCreateObjectAction({
  objectType: objProductListing,
  apiName: "publish-product-listing",
  displayName: "Publish Product Listing",
  description: "Publishes a product listing to the okaimono storefront, setting isPublished to true and recording the publishedAt timestamp. Validates that linked inventory has sufficient stock be",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    skuCode: reqStr(),
    productName: reqStr(),
    unitPriceYen: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionConfirmPurchaseOrder = defineCreateObjectAction({
  objectType: objPurchaseOrder,
  apiName: "confirm-purchase-order",
  displayName: "Confirm Purchase Order",
  description: "Confirms a shopper-initiated purchase order by validating payment intent, decrementing linked inventory levels, and transitioning orderStatus to confirmed. Sets isConfirmed to true",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    orderNumber: reqStr(),
    shopperId: reqStr(),
    totalAmountYen: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchFulfillmentShipment = defineCreateObjectAction({
  objectType: objFulfillmentShipment,
  apiName: "dispatch-fulfillment-shipment",
  displayName: "Dispatch Fulfillment Shipment",
  description: "Dispatches a shipment from the OEM warehouse by assigning a carrier, recording the tracking number, and setting shippedAt. Updates the parent purchase order status to shipped.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    trackingNumber: reqStr(),
    carrierName: reqStr(),
    shippedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionReconcileSettlementRecord = defineCreateObjectAction({
  objectType: objSettlementRecord,
  apiName: "reconcile-settlement-record",
  displayName: "Reconcile Settlement Record",
  description: "Reconciles a settlement record by verifying gross amount against platform fee and OEM payout components, then marking isReconciled as true. Triggers tithe allocation computation on",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    settlementBatchId: reqStr(),
    grossAmountYen: reqDbl(),
    platformFeeYen: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionComputeTitheAllocation = defineCreateObjectAction({
  objectType: objTitheAllocation,
  apiName: "compute-tithe-allocation",
  displayName: "Compute Tithe Allocation",
  description: "Computes the tithe amount from a settlement record's net OEM payout using the configured titheRateBasisPoints, creating a new TitheAllocation linked to the source SettlementRecord.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    allocationBatchId: reqStr(),
    titheRateBasisPoints: reqInt(),
    titheAmountYen: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRestockInventoryItem = defineCreateObjectAction({
  objectType: objInventoryItem,
  apiName: "restock-inventory-item",
  displayName: "Restock Inventory Item",
  description: "Updates the quantityOnHand for an inventory item after a restock event, recording the lastRestockedAt timestamp and recalculating the isLowStock flag against the reorderThreshold.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    skuCode: reqStr(),
    warehouseCode: reqStr(),
    quantityOnHand: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
