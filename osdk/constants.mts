export const REPO_FULL_NAME = "cloud-itonami/app-itonami-okaimono" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-okaimono-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.okaimonod2cmarketplace" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiOkaimono" as const;
export const ONTOLOGY_DISPLAY_NAME = "Okaimono D2C OEM Marketplace Ontology" as const;
export const ONTOLOGY_SUMMARY = "Palantir Foundry ontology governing the okaimono AI-operated D2C OEM-only e-commerce marketplace across product catalog, purchasing, fulfillment, settlement, and tithe allocation lifecycles." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "okaimonoD2cMarketplaceToRepositoryAnchor",
    "fromObject": "ProductListing",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "okaimonoD2cMarketplaceToCanonicalParent",
    "fromObject": "ProductListing",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 8 as const;
export const SDK_PACKAGE_NAME = "@itonami/okaimono-d2c-marketplace-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ProductListing": "entityId",
  "PurchaseOrder": "entityId",
  "FulfillmentShipment": "entityId",
  "SettlementRecord": "entityId",
  "TitheAllocation": "entityId",
  "InventoryItem": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "publish-product-listing": {
    "objectType": "ProductListing",
    "primaryKey": "entityId"
  },
  "confirm-purchase-order": {
    "objectType": "PurchaseOrder",
    "primaryKey": "entityId"
  },
  "dispatch-fulfillment-shipment": {
    "objectType": "FulfillmentShipment",
    "primaryKey": "entityId"
  },
  "reconcile-settlement-record": {
    "objectType": "SettlementRecord",
    "primaryKey": "entityId"
  },
  "compute-tithe-allocation": {
    "objectType": "TitheAllocation",
    "primaryKey": "entityId"
  },
  "restock-inventory-item": {
    "objectType": "InventoryItem",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
