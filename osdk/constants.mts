export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-9601-carpet" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-960-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.carpetcareoperations" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic9601Carpet" as const;
export const ONTOLOGY_DISPLAY_NAME = "Carpet & Rug Cleaning Operations" as const;
export const ONTOLOGY_SUMMARY = "Ontology for off-premises carpet and rug cleaning operations under ISIC 9601, covering intake, processing phases, governance, and audit." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/carpet-care-operations-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CarpetIntake": "intakeId",
  "CleaningPhase": "phaseId",
  "CareOperation": "operationId",
  "GovernorPolicy": "policyId",
  "AuditLedgerEntry": "entryId",
  "ServiceRegistry": "serviceId"
} as const;
export const ACTION_BINDINGS = {
  "register-carpet-intake": {
    "objectType": "CarpetIntake",
    "primaryKey": "intakeId"
  },
  "start-cleaning-phase": {
    "objectType": "CleaningPhase",
    "primaryKey": "phaseId"
  },
  "approve-phase-completion": {
    "objectType": "CleaningPhase",
    "primaryKey": "phaseId"
  },
  "record-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entryId"
  },
  "activate-governor-policy": {
    "objectType": "GovernorPolicy",
    "primaryKey": "policyId"
  },
  "register-cleaning-service": {
    "objectType": "ServiceRegistry",
    "primaryKey": "serviceId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
