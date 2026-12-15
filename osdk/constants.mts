export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-1323" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-132-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.communityconstructionmanagement" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco1323" as const;
export const ONTOLOGY_DISPLAY_NAME = "Community Construction Manager Ontology" as const;
export const ONTOLOGY_SUMMARY = "ISCO-08 1323 Construction Managers domain ontology covering site permits, inspections, governance decisions, and audit-ledger records for community-level construction management." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/community-construction-management-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ConstructionSite": "siteId",
  "PermitRecord": "permitId",
  "InspectionRecord": "inspectionId",
  "GovernanceDecision": "decisionId",
  "AuditLedgerEntry": "ledgerEntryId",
  "ConstructionAdvisor": "advisorId"
} as const;
export const ACTION_BINDINGS = {
  "register-construction-site": {
    "objectType": "ConstructionSite",
    "primaryKey": "siteId"
  },
  "record-inspection-result": {
    "objectType": "InspectionRecord",
    "primaryKey": "inspectionId"
  },
  "submit-governance-decision": {
    "objectType": "GovernanceDecision",
    "primaryKey": "decisionId"
  },
  "append-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "ledgerEntryId"
  },
  "run-advisor-evaluation": {
    "objectType": "ConstructionAdvisor",
    "primaryKey": "advisorId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
