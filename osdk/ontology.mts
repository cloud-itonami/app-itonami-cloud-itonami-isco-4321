import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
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

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-4321 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objStockItem = defineObject({
  apiName: "StockItem",
  displayName: "Stock Item",
  pluralDisplayName: "Stock Items",
  description: "A trackable inventory unit managed in the warehouse, identified by SKU and bin location.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sku: str(),
    binLocation: str(),
    quantityOnHand: int(),
    unitWeightKg: dbl(),
    lastCountedAt: ts(),
    isHazardous: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPalletMovement = defineObject({
  apiName: "PalletMovement",
  displayName: "Pallet Movement",
  pluralDisplayName: "Pallet Movements",
  description: "A record of a pallet-mover robot transporting goods between locations within the warehouse.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceLocation: str(),
    destinationLocation: str(),
    startedAt: ts(),
    completedAt: ts(),
    carriedWeightKg: dbl(),
    isSafetyHold: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCycleCount = defineObject({
  apiName: "CycleCount",
  displayName: "Cycle Count",
  pluralDisplayName: "Cycle Counts",
  description: "An inventory-scanning robot's count of items in a designated zone, compared against system records.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    zoneCode: str(),
    expectedCount: int(),
    scannedCount: int(),
    discrepancy: int(),
    countedAt: ts(),
    isResolved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorDecision = defineObject({
  apiName: "GovernorDecision",
  displayName: "Governor Decision",
  pluralDisplayName: "Governor Decisions",
  description: "An approval or rejection issued by the Warehouse Stock Governor for a proposed robot action.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionCode: str(),
    riskLevel: str(),
    rationale: str(),
    decidedAt: ts(),
    requiresHumanSignoff: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An append-only immutable record of a state transition in the warehouse stock operations pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    eventType: str(),
    actorId: str(),
    payloadHash: str(),
    recordedAt: ts(),
    isImmutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRobotUnit = defineObject({
  apiName: "RobotUnit",
  displayName: "Robot Unit",
  pluralDisplayName: "Robot Units",
  description: "A physical robot (pallet-mover or inventory-scanner) registered in the warehouse fleet.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    robotType: str(),
    batteryLevelPct: int(),
    isOperational: bool(),
    lastMaintenanceAt: ts(),
    maxPayloadKg: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkStockItemMovement = defineLink({
  apiName: "stockItemMovement",
  one: {
    object: objStockItem,
    metadata: {
      apiName: "movements",
      displayName: "movements",
      pluralDisplayName: "movements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPalletMovement,
    metadata: {
      apiName: "item",
      displayName: "item",
      pluralDisplayName: "item",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCycleCountItem = defineLink({
  apiName: "cycleCountItem",
  one: {
    object: objCycleCount,
    metadata: {
      apiName: "countedItems",
      displayName: "countedItems",
      pluralDisplayName: "countedItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStockItem,
    metadata: {
      apiName: "count",
      displayName: "count",
      pluralDisplayName: "count",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorDecisionLedger = defineLink({
  apiName: "governorDecisionLedger",
  one: {
    object: objGovernorDecision,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "decision",
      displayName: "decision",
      pluralDisplayName: "decision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRobotUnitMovement = defineLink({
  apiName: "robotUnitMovement",
  one: {
    object: objRobotUnit,
    metadata: {
      apiName: "executedMovements",
      displayName: "executedMovements",
      pluralDisplayName: "executedMovements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPalletMovement,
    metadata: {
      apiName: "robot",
      displayName: "robot",
      pluralDisplayName: "robot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRobotUnitCycleCount = defineLink({
  apiName: "robotUnitCycleCount",
  one: {
    object: objRobotUnit,
    metadata: {
      apiName: "performedCounts",
      displayName: "performedCounts",
      pluralDisplayName: "performedCounts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCycleCount,
    metadata: {
      apiName: "robot",
      displayName: "robot",
      pluralDisplayName: "robot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterStockItem = defineCreateObjectAction({
  objectType: objStockItem,
  apiName: "register-stock-item",
  displayName: "Register Stock Item",
  description: "Create a new stock item record with SKU, bin location, and initial quantity.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sku: reqStr(),
    binLocation: reqStr(),
    quantityOnHand: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionInitiatePalletMovement = defineCreateObjectAction({
  objectType: objPalletMovement,
  apiName: "initiate-pallet-movement",
  displayName: "Initiate Pallet Movement",
  description: "Start a pallet-mover robot transport between source and destination locations.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceLocation: reqStr(),
    destinationLocation: reqStr(),
    startedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionExecuteCycleCount = defineCreateObjectAction({
  objectType: objCycleCount,
  apiName: "execute-cycle-count",
  displayName: "Execute Cycle Count",
  description: "Trigger an inventory-scanning robot to count items in a designated warehouse zone.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    zoneCode: reqStr(),
    expectedCount: reqInt(),
    scannedCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitGovernorDecision = defineCreateObjectAction({
  objectType: objGovernorDecision,
  apiName: "submit-governor-decision",
  displayName: "Submit Governor Decision",
  description: "Record the Warehouse Stock Governor's approval, rejection, or hold on a proposed action.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionCode: reqStr(),
    riskLevel: reqStr(),
    rationale: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-entry",
  displayName: "Append Audit Entry",
  description: "Add an immutable event record to the append-only audit ledger.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    eventType: reqStr(),
    actorId: reqStr(),
    payloadHash: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagRobotMaintenance = defineCreateObjectAction({
  objectType: objRobotUnit,
  apiName: "flag-robot-maintenance",
  displayName: "Flag Robot Maintenance",
  description: "Mark a robot unit as requiring maintenance and update its operational status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    robotType: reqStr(),
    batteryLevelPct: reqInt(),
    isOperational: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
