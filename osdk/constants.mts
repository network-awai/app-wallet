export const REPO_FULL_NAME = "network-awai/app-wallet" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.network-awai-app-wallet-v1" as const;
export const ONTOLOGY_NAMESPACE = "network.awai.kotobawalletontology" as const;
export const ONTOLOGY_API_NAME = "networkAwaiAppWallet" as const;
export const ONTOLOGY_DISPLAY_NAME = "Kotoba Wallet Domain Ontology" as const;
export const ONTOLOGY_SUMMARY = "Non-custodial multi-chain wallet ontology covering key derivation, chain balances, UTXO tracking, inga ref-record governance, and judgment verification for the Kotoba Wallet application." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/kotoba-wallet-ontology-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "WalletAccount": "accountId",
  "ChainDefinition": "chainId",
  "UtxoRecord": "utxoId",
  "IngaRefRecord": "refId",
  "JudgmentArtifact": "judgmentId",
  "KeyDerivationSession": "sessionId"
} as const;
export const ACTION_BINDINGS = {
  "derive-account": {
    "objectType": "WalletAccount",
    "primaryKey": "accountId"
  },
  "sync-balance": {
    "objectType": "WalletAccount",
    "primaryKey": "accountId"
  },
  "submit-inga-ref": {
    "objectType": "IngaRefRecord",
    "primaryKey": "refId"
  },
  "verify-judgment-parity": {
    "objectType": "JudgmentArtifact",
    "primaryKey": "judgmentId"
  },
  "unlock-keystore": {
    "objectType": "KeyDerivationSession",
    "primaryKey": "sessionId"
  },
  "register-writer-policy": {
    "objectType": "IngaRefRecord",
    "primaryKey": "refId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
