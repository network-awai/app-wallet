export const REPO_FULL_NAME = "network-awai/app-wallet" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.network-awai-app-wallet-v1" as const;
export const ONTOLOGY_NAMESPACE = "network.awai.kotobawalletontology" as const;
export const ONTOLOGY_API_NAME = "networkAwaiAppWallet" as const;
export const ONTOLOGY_DISPLAY_NAME = "Kotoba Wallet Domain Ontology" as const;
export const ONTOLOGY_SUMMARY = "Non-custodial multi-chain wallet domain covering account derivation, UTXO tracking, inga write-policy governance, and judgment artifact verification." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "kotobaWalletOntologyToRepositoryAnchor",
    "fromObject": "WalletAccount",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "kotobaWalletOntologyToCanonicalParent",
    "fromObject": "WalletAccount",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 4 as const;
export const SDK_PACKAGE_NAME = "@itonami/kotoba-wallet-ontology-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "WalletAccount": "entityId",
  "ChainDefinition": "entityId",
  "UtxoRecord": "entityId",
  "IngaRefRecord": "entityId",
  "JudgmentArtifact": "entityId",
  "KeyDerivationSession": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "derive-account": {
    "objectType": "WalletAccount",
    "primaryKey": "entityId"
  },
  "sync-balance": {
    "objectType": "WalletAccount",
    "primaryKey": "entityId"
  },
  "submit-inga-ref": {
    "objectType": "IngaRefRecord",
    "primaryKey": "entityId"
  },
  "verify-judgment-parity": {
    "objectType": "JudgmentArtifact",
    "primaryKey": "entityId"
  },
  "unlock-keystore": {
    "objectType": "KeyDerivationSession",
    "primaryKey": "entityId"
  },
  "register-writer-policy": {
    "objectType": "IngaRefRecord",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
