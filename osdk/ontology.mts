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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-9601-carpet under ADR-2608130100 and ADR-0093.",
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

export const objCarpetIntake = defineObject({
  apiName: "CarpetIntake",
  displayName: "Carpet Intake Record",
  pluralDisplayName: "Carpet Intake Records",
  description: "A single carpet or rug collected for off-premises cleaning, representing the initial intake event.",
  primaryKeyPropertyApiName: "intakeId",
  titlePropertyApiName: "intakeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    intakeId: str(),
    rugType: str(),
    dimensionsCm: str(),
    fiberComposition: str(),
    soilingLevel: int(),
    intakeTimestamp: ts(),
    isOffPremises: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCleaningPhase = defineObject({
  apiName: "CleaningPhase",
  displayName: "Cleaning Phase",
  pluralDisplayName: "Cleaning Phases",
  description: "A discrete phase in the carpet cleaning workflow (pre-treatment, wash, rinse, extract, dry).",
  primaryKeyPropertyApiName: "phaseId",
  titlePropertyApiName: "phaseId",
  implementsInterfaces: interfaceMapping,
  properties: {
    phaseId: str(),
    phaseName: str(),
    durationMinutes: int(),
    startedAt: ts(),
    completedAt: ts(),
    isApproved: bool(),
    operationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCareOperation = defineObject({
  apiName: "CareOperation",
  displayName: "Care Operation",
  pluralDisplayName: "Care Operations",
  description: "The top-level operation actor that orchestrates the full cleaning lifecycle for one intake.",
  primaryKeyPropertyApiName: "operationId",
  titlePropertyApiName: "operationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    operationId: str(),
    status: str(),
    priority: int(),
    roboticsEnabled: bool(),
    intakeId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorPolicy = defineObject({
  apiName: "GovernorPolicy",
  displayName: "Governor Policy",
  pluralDisplayName: "Governor Policys",
  description: "A governance rule enforced by the carpet-care-governor to validate operations and phases.",
  primaryKeyPropertyApiName: "policyId",
  titlePropertyApiName: "policyId",
  implementsInterfaces: interfaceMapping,
  properties: {
    policyId: str(),
    policyName: str(),
    ruleExpression: str(),
    isActive: bool(),
    severity: str(),
    lastEvaluatedAt: ts(),
    phaseId: str(),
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
  description: "An immutable, append-only record in the audit ledger for transparency and data sovereignty.",
  primaryKeyPropertyApiName: "entryId",
  titlePropertyApiName: "entryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entryId: str(),
    eventType: str(),
    payloadHash: str(),
    occurredAt: ts(),
    isVerified: bool(),
    operationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objServiceRegistry = defineObject({
  apiName: "ServiceRegistry",
  displayName: "Service Registry",
  pluralDisplayName: "Service Registrys",
  description: "Registry of available cleaning services and their capabilities under the ISIC 9601 satellite model.",
  primaryKeyPropertyApiName: "serviceId",
  titlePropertyApiName: "serviceId",
  implementsInterfaces: interfaceMapping,
  properties: {
    serviceId: str(),
    serviceName: str(),
    isicClass: str(),
    capacityPerDay: int(),
    isicAttributionNote: str(),
    isActive: bool(),
    intakeId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkIntakeHasOperation = defineLink({
  apiName: "intakeHasOperation",
  one: {
    object: objCarpetIntake,
    metadata: {
      apiName: "operations",
      displayName: "operations",
      pluralDisplayName: "operations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCareOperation,
    metadata: {
      apiName: "intakeRecord",
      displayName: "intakeRecord",
      pluralDisplayName: "intakeRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "intakeId",
});

export const linkOperationContainsPhase = defineLink({
  apiName: "operationContainsPhase",
  one: {
    object: objCareOperation,
    metadata: {
      apiName: "phases",
      displayName: "phases",
      pluralDisplayName: "phases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCleaningPhase,
    metadata: {
      apiName: "parentOperation",
      displayName: "parentOperation",
      pluralDisplayName: "parentOperation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "operationId",
});

export const linkPhaseEvaluatedByPolicy = defineLink({
  apiName: "phaseEvaluatedByPolicy",
  one: {
    object: objCleaningPhase,
    metadata: {
      apiName: "applicablePolicies",
      displayName: "applicablePolicies",
      pluralDisplayName: "applicablePolicies",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorPolicy,
    metadata: {
      apiName: "evaluatedPhase",
      displayName: "evaluatedPhase",
      pluralDisplayName: "evaluatedPhase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "phaseId",
});

export const linkOperationLoggedInLedger = defineLink({
  apiName: "operationLoggedInLedger",
  one: {
    object: objCareOperation,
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
      apiName: "sourceOperation",
      displayName: "sourceOperation",
      pluralDisplayName: "sourceOperation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "operationId",
});

export const linkIntakeRoutedToService = defineLink({
  apiName: "intakeRoutedToService",
  one: {
    object: objCarpetIntake,
    metadata: {
      apiName: "routedServices",
      displayName: "routedServices",
      pluralDisplayName: "routedServices",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objServiceRegistry,
    metadata: {
      apiName: "servedIntake",
      displayName: "servedIntake",
      pluralDisplayName: "servedIntake",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "intakeId",
});

export const actionRegisterCarpetIntake = defineCreateObjectAction({
  objectType: objCarpetIntake,
  apiName: "register-carpet-intake",
  displayName: "Register Carpet Intake",
  description: "Create a new carpet intake record when a rug is collected for off-premises cleaning.",
  status: "active",
  parameterConfiguration: {
    intakeId: reqStr(),
    rugType: reqStr(),
    dimensionsCm: reqStr(),
    fiberComposition: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionStartCleaningPhase = defineCreateObjectAction({
  objectType: objCleaningPhase,
  apiName: "start-cleaning-phase",
  displayName: "Start Cleaning Phase",
  description: "Initiate a new cleaning phase within an active care operation.",
  status: "active",
  parameterConfiguration: {
    phaseId: reqStr(),
    phaseName: reqStr(),
    durationMinutes: reqInt(),
    startedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApprovePhaseCompletion = defineCreateObjectAction({
  objectType: objCleaningPhase,
  apiName: "approve-phase-completion",
  displayName: "Approve Phase Completion",
  description: "Mark a cleaning phase as completed and approved by the governor.",
  status: "active",
  parameterConfiguration: {
    phaseId: reqStr(),
    phaseName: reqStr(),
    durationMinutes: reqInt(),
    startedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "record-audit-entry",
  displayName: "Record Audit Entry",
  description: "Append an immutable entry to the audit ledger for transparency.",
  status: "active",
  parameterConfiguration: {
    entryId: reqStr(),
    eventType: reqStr(),
    payloadHash: reqStr(),
    occurredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateGovernorPolicy = defineCreateObjectAction({
  objectType: objGovernorPolicy,
  apiName: "activate-governor-policy",
  displayName: "Activate Governor Policy",
  description: "Enable or disable a governance policy for enforcement.",
  status: "active",
  parameterConfiguration: {
    policyId: reqStr(),
    policyName: reqStr(),
    ruleExpression: reqStr(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterCleaningService = defineCreateObjectAction({
  objectType: objServiceRegistry,
  apiName: "register-cleaning-service",
  displayName: "Register Cleaning Service",
  description: "Add a new cleaning service to the registry with ISIC attribution.",
  status: "active",
  parameterConfiguration: {
    serviceId: reqStr(),
    serviceName: reqStr(),
    isicClass: reqStr(),
    capacityPerDay: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
