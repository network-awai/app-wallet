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
  description: "Common governed interface for network-awai/app-wallet under ADR-2608130100 and ADR-0093.",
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

export const objWalletAccount = defineObject({
  apiName: "WalletAccount",
  displayName: "Wallet Account",
  pluralDisplayName: "Wallet Accounts",
  description: "A derived account from the BIP-39 mnemonic seed, scoped to a specific chain derivation path.",
  primaryKeyPropertyApiName: "accountId",
  titlePropertyApiName: "accountId",
  implementsInterfaces: interfaceMapping,
  properties: {
    accountId: str(),
    chainId: str(),
    derivationPath: str(),
    publicAddress: str(),
    balanceWei: dbl(),
    isReceivingOnly: bool(),
    lastSyncedAt: ts(),
    utxoId: str(),
    refId: str(),
    judgmentId: str(),
    sessionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objChainDefinition = defineObject({
  apiName: "ChainDefinition",
  displayName: "Chain Definition",
  pluralDisplayName: "Chain Definitions",
  description: "Metadata for a supported blockchain including derivation rules, fee model, and readiness status.",
  primaryKeyPropertyApiName: "chainId",
  titlePropertyApiName: "chainId",
  implementsInterfaces: interfaceMapping,
  properties: {
    chainId: str(),
    chainName: str(),
    isEvmCompatible: bool(),
    isUtxoBased: bool(),
    isReady: bool(),
    missingCapabilities: str(),
    fiatDisplayCurrency: str(),
    accountId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objUtxoRecord = defineObject({
  apiName: "UtxoRecord",
  displayName: "UTXO Record",
  pluralDisplayName: "UTXO Records",
  description: "An unspent transaction output tracked for BTC, LTC, and DOGE chains.",
  primaryKeyPropertyApiName: "utxoId",
  titlePropertyApiName: "utxoId",
  implementsInterfaces: interfaceMapping,
  properties: {
    utxoId: str(),
    chainId: str(),
    amountSatoshi: int(),
    isSpent: bool(),
    confirmations: int(),
    isRbfEligible: bool(),
    capturedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIngaRefRecord = defineObject({
  apiName: "IngaRefRecord",
  displayName: "Inga Ref Record",
  pluralDisplayName: "Inga Ref Records",
  description: "An inga.ref-record/v2 entry signed by the wallet's Ed25519 did:key for Kotoba L1 governance.",
  primaryKeyPropertyApiName: "refId",
  titlePropertyApiName: "refId",
  implementsInterfaces: interfaceMapping,
  properties: {
    refId: str(),
    didKey: str(),
    refPayload: str(),
    signatureHex: str(),
    submittedAt: ts(),
    isAccepted: bool(),
    writerPolicyRegistered: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objJudgmentArtifact = defineObject({
  apiName: "JudgmentArtifact",
  displayName: "Judgment Artifact",
  pluralDisplayName: "Judgment Artifacts",
  description: "A compiled WASM judgment module (wallet_judgment.wasm) with provenance and publication metadata for byte-identical verification.",
  primaryKeyPropertyApiName: "judgmentId",
  titlePropertyApiName: "judgmentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    judgmentId: str(),
    wasmHash: str(),
    sourceEdnHash: str(),
    provenanceEdnHash: str(),
    publicationEdnHash: str(),
    parityVerified: bool(),
    compiledAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKeyDerivationSession = defineObject({
  apiName: "KeyDerivationSession",
  displayName: "Key Derivation Session",
  pluralDisplayName: "Key Derivation Sessions",
  description: "An ephemeral session tracking mnemonic unlock, PBKDF2+AES-256-GCM decryption, and in-memory public-account exposure.",
  primaryKeyPropertyApiName: "sessionId",
  titlePropertyApiName: "sessionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    sessionId: str(),
    mnemonicHash: str(),
    passcodeHash: str(),
    pbkdf2Iterations: int(),
    isUnlocked: bool(),
    exposedPublicAccounts: int(),
    unlockedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkAccountBelongsToChain = defineLink({
  apiName: "accountBelongsToChain",
  one: {
    object: objWalletAccount,
    metadata: {
      apiName: "accounts",
      displayName: "accounts",
      pluralDisplayName: "accounts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objChainDefinition,
    metadata: {
      apiName: "chain",
      displayName: "chain",
      pluralDisplayName: "chain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "accountId",
});

export const linkUtxoBelongsToAccount = defineLink({
  apiName: "utxoBelongsToAccount",
  one: {
    object: objUtxoRecord,
    metadata: {
      apiName: "utxos",
      displayName: "utxos",
      pluralDisplayName: "utxos",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWalletAccount,
    metadata: {
      apiName: "account",
      displayName: "account",
      pluralDisplayName: "account",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "utxoId",
});

export const linkIngaRefSignedByAccount = defineLink({
  apiName: "ingaRefSignedByAccount",
  one: {
    object: objIngaRefRecord,
    metadata: {
      apiName: "refRecords",
      displayName: "refRecords",
      pluralDisplayName: "refRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWalletAccount,
    metadata: {
      apiName: "signingAccount",
      displayName: "signingAccount",
      pluralDisplayName: "signingAccount",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "refId",
});

export const linkJudgmentVerifiesDerivation = defineLink({
  apiName: "judgmentVerifiesDerivation",
  one: {
    object: objJudgmentArtifact,
    metadata: {
      apiName: "verifiedAccounts",
      displayName: "verifiedAccounts",
      pluralDisplayName: "verifiedAccounts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWalletAccount,
    metadata: {
      apiName: "judgment",
      displayName: "judgment",
      pluralDisplayName: "judgment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "judgmentId",
});

export const linkSessionDerivesAccounts = defineLink({
  apiName: "sessionDerivesAccounts",
  one: {
    object: objKeyDerivationSession,
    metadata: {
      apiName: "derivedAccounts",
      displayName: "derivedAccounts",
      pluralDisplayName: "derivedAccounts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWalletAccount,
    metadata: {
      apiName: "session",
      displayName: "session",
      pluralDisplayName: "session",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "sessionId",
});

export const actionDeriveAccount = defineCreateObjectAction({
  objectType: objWalletAccount,
  apiName: "derive-account",
  displayName: "Derive Account",
  description: "Derive a new account from the mnemonic seed for a specified chain using BIP-44 path.",
  status: "active",
  parameterConfiguration: {
    accountId: reqStr(),
    chainId: reqStr(),
    derivationPath: reqStr(),
    publicAddress: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSyncBalance = defineCreateObjectAction({
  objectType: objWalletAccount,
  apiName: "sync-balance",
  displayName: "Sync Balance",
  description: "Fetch latest on-chain balance and update the account's balanceWei and lastSyncedAt fields.",
  status: "active",
  parameterConfiguration: {
    accountId: reqStr(),
    chainId: reqStr(),
    derivationPath: reqStr(),
    publicAddress: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitIngaRef = defineCreateObjectAction({
  objectType: objIngaRefRecord,
  apiName: "submit-inga-ref",
  displayName: "Submit Inga Ref",
  description: "Sign an inga.ref-record/v2 payload with the account's Ed25519 did:key and submit to inga-node.",
  status: "active",
  parameterConfiguration: {
    refId: reqStr(),
    didKey: reqStr(),
    refPayload: reqStr(),
    signatureHex: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyJudgmentParity = defineCreateObjectAction({
  objectType: objJudgmentArtifact,
  apiName: "verify-judgment-parity",
  displayName: "Verify Judgment Parity",
  description: "Run byte-identical comparison between compiled WASM and kotoba-lang/wallet reference output.",
  status: "active",
  parameterConfiguration: {
    judgmentId: reqStr(),
    wasmHash: reqStr(),
    sourceEdnHash: reqStr(),
    provenanceEdnHash: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUnlockKeystore = defineCreateObjectAction({
  objectType: objKeyDerivationSession,
  apiName: "unlock-keystore",
  displayName: "Unlock Keystore",
  description: "Decrypt the mnemonic using PBKDF2+AES-256-GCM with user passcode and expose public accounts in memory.",
  status: "active",
  parameterConfiguration: {
    sessionId: reqStr(),
    mnemonicHash: reqStr(),
    passcodeHash: reqStr(),
    pbkdf2Iterations: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterWriterPolicy = defineCreateObjectAction({
  objectType: objIngaRefRecord,
  apiName: "register-writer-policy",
  displayName: "Register Writer Policy",
  description: "Register the account's did:key in the inga-node INGA_WRITER_POLICY to authorize ref advancement.",
  status: "active",
  parameterConfiguration: {
    refId: reqStr(),
    didKey: reqStr(),
    refPayload: reqStr(),
    signatureHex: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
