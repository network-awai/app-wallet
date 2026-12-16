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

export const objWalletAccount = defineObject({
  apiName: "WalletAccount",
  displayName: "Wallet Account",
  pluralDisplayName: "Wallet Accounts",
  description: "A derived account from the BIP-39 mnemonic seed, scoped to a specific chain derivation path.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    chainId: str(),
    derivationPath: str(),
    publicKeyHex: str(),
    address: str(),
    balanceSat: int(),
    fiatBalanceUsd: dbl(),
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

export const objChainDefinition = defineObject({
  apiName: "ChainDefinition",
  displayName: "Chain Definition",
  pluralDisplayName: "Chain Definitions",
  description: "Static metadata for a supported blockchain network including derivation rules and readiness status.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    chainId: str(),
    displayName: str(),
    isReady: bool(),
    supportsSend: bool(),
    supportsReceive: bool(),
    utxoBased: bool(),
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

export const objUtxoRecord = defineObject({
  apiName: "UtxoRecord",
  displayName: "UTXO Record",
  pluralDisplayName: "UTXO Records",
  description: "An individual unspent transaction output tracked for BTC-family chains.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    txId: str(),
    outputIndex: int(),
    amountSat: int(),
    isSpent: bool(),
    confirmations: int(),
    scriptType: str(),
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

export const objIngaRefRecord = defineObject({
  apiName: "IngaRefRecord",
  displayName: "Inga Ref Record",
  pluralDisplayName: "Inga Ref Records",
  description: "A signed inga.ref-record/v2 entry granting write permission to the Kotoba L1 ledger.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    didKey: str(),
    refId: str(),
    signatureHex: str(),
    submittedAt: ts(),
    isSubmitted: bool(),
    writerPolicyRegistered: bool(),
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

export const objJudgmentArtifact = defineObject({
  apiName: "JudgmentArtifact",
  displayName: "Judgment Artifact",
  pluralDisplayName: "Judgment Artifacts",
  description: "A WASM-compiled judgment module with provenance metadata used for derivation parity verification.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    artifactName: str(),
    wasmDigest: str(),
    provenanceDigest: str(),
    publicationDigest: str(),
    parityVerified: bool(),
    verifiedAt: ts(),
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

export const objKeyDerivationSession = defineObject({
  apiName: "KeyDerivationSession",
  displayName: "Key Derivation Session",
  pluralDisplayName: "Key Derivation Sessions",
  description: "An ephemeral session tracking mnemonic unlock, PBKDF2 decryption, and in-memory key material lifecycle.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    startedAt: ts(),
    endedAt: ts(),
    isActive: bool(),
    keystoreProvider: str(),
    cipherSuite: str(),
    chainsDerived: int(),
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

export const linkAccountBelongsToChain = defineLink({
  apiName: "accountBelongsToChain",
  one: {
    object: objWalletAccount,
    metadata: {
      apiName: "chainDefinition",
      displayName: "chainDefinition",
      pluralDisplayName: "chainDefinition",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objChainDefinition,
    metadata: {
      apiName: "accounts",
      displayName: "accounts",
      pluralDisplayName: "accounts",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkUtxoBelongsToAccount = defineLink({
  apiName: "utxoBelongsToAccount",
  one: {
    object: objUtxoRecord,
    metadata: {
      apiName: "walletAccount",
      displayName: "walletAccount",
      pluralDisplayName: "walletAccount",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWalletAccount,
    metadata: {
      apiName: "utxoRecords",
      displayName: "utxoRecords",
      pluralDisplayName: "utxoRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkIngaRefSignedByAccount = defineLink({
  apiName: "ingaRefSignedByAccount",
  one: {
    object: objIngaRefRecord,
    metadata: {
      apiName: "signingAccount",
      displayName: "signingAccount",
      pluralDisplayName: "signingAccount",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWalletAccount,
    metadata: {
      apiName: "ingaRefRecords",
      displayName: "ingaRefRecords",
      pluralDisplayName: "ingaRefRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkJudgmentVerifiesDerivation = defineLink({
  apiName: "judgmentVerifiesDerivation",
  one: {
    object: objJudgmentArtifact,
    metadata: {
      apiName: "verifiedAccount",
      displayName: "verifiedAccount",
      pluralDisplayName: "verifiedAccount",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWalletAccount,
    metadata: {
      apiName: "judgmentArtifacts",
      displayName: "judgmentArtifacts",
      pluralDisplayName: "judgmentArtifacts",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSessionDerivesAccount = defineLink({
  apiName: "sessionDerivesAccount",
  one: {
    object: objKeyDerivationSession,
    metadata: {
      apiName: "derivedAccount",
      displayName: "derivedAccount",
      pluralDisplayName: "derivedAccount",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWalletAccount,
    metadata: {
      apiName: "derivationSessions",
      displayName: "derivationSessions",
      pluralDisplayName: "derivationSessions",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "kotobaWalletOntologyToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "kotobaWalletOntologyGovernedRecords",
      displayName: "kotobaWalletOntologyGovernedRecords",
      pluralDisplayName: "kotobaWalletOntologyGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWalletAccount,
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
  apiName: "kotobaWalletOntologyToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "kotobaWalletOntologyDomainItems",
      displayName: "kotobaWalletOntologyDomainItems",
      pluralDisplayName: "kotobaWalletOntologyDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWalletAccount,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionDeriveAccount = defineCreateObjectAction({
  objectType: objWalletAccount,
  apiName: "derive-account",
  displayName: "Derive Account",
  description: "Derive a new account from the mnemonic seed for a specified chain using BIP-44 path.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    chainId: reqStr(),
    derivationPath: reqStr(),
    publicKeyHex: reqStr(),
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
  description: "Fetch on-chain balance and UTXO state for the account, updating balanceSat and lastSyncedAt.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    chainId: reqStr(),
    derivationPath: reqStr(),
    publicKeyHex: reqStr(),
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
  description: "Sign and submit an inga.ref-record/v2 entry to the inga-node for write-policy registration.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    didKey: reqStr(),
    refId: reqStr(),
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
  description: "Run byte-level comparison between the WASM judgment and kotoba-lang/wallet reference output.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    artifactName: reqStr(),
    wasmDigest: reqStr(),
    provenanceDigest: reqStr(),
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
  description: "Decrypt the mnemonic from OS keychain using PBKDF2 + AES-256-GCM and open a derivation session.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    startedAt: reqTs(),
    endedAt: reqTs(),
    isActive: reqBool(),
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
    entityId: reqStr(),
    didKey: reqStr(),
    refId: reqStr(),
    signatureHex: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
