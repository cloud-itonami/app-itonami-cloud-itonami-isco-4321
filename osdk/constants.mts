export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-4321" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-432-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.warehousestockisco4321" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco4321" as const;
export const ONTOLOGY_DISPLAY_NAME = "Warehouse Stock Operations" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISCO-08 4321 stock clerk operations where a pallet-mover and inventory-scanning robot performs receiving, shelving, picking and cycle counts under a governor-gated actor with an append-on" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/warehouse-stock-isco-4321-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "StockItem": "entityId",
  "PalletMovement": "entityId",
  "CycleCount": "entityId",
  "GovernorDecision": "entityId",
  "AuditLedgerEntry": "entityId",
  "RobotUnit": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-stock-item": {
    "objectType": "StockItem",
    "primaryKey": "entityId"
  },
  "initiate-pallet-movement": {
    "objectType": "PalletMovement",
    "primaryKey": "entityId"
  },
  "execute-cycle-count": {
    "objectType": "CycleCount",
    "primaryKey": "entityId"
  },
  "submit-governor-decision": {
    "objectType": "GovernorDecision",
    "primaryKey": "entityId"
  },
  "append-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  },
  "flag-robot-maintenance": {
    "objectType": "RobotUnit",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
