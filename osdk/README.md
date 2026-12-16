<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# network-awai/app-wallet — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.network-awai-app-wallet-v1`
- **Display Name**: Kotoba Wallet Domain Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `kotobaWalletOntologyToRepositoryAnchor` -> `gov.RepositoryAnchor`, `kotobaWalletOntologyToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 4 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `WalletAccount` (PK: `entityId`) — A derived account from the BIP-39 mnemonic seed, scoped to a specific chain derivation path.
- `ChainDefinition` (PK: `entityId`) — Static metadata for a supported blockchain network including derivation rules and readiness status.
- `UtxoRecord` (PK: `entityId`) — An individual unspent transaction output tracked for BTC-family chains.
- `IngaRefRecord` (PK: `entityId`) — A signed inga.ref-record/v2 entry granting write permission to the Kotoba L1 ledger.
- `JudgmentArtifact` (PK: `entityId`) — A WASM-compiled judgment module with provenance metadata used for derivation parity verification.
- `KeyDerivationSession` (PK: `entityId`) — An ephemeral session tracking mnemonic unlock, PBKDF2 decryption, and in-memory key material lifecycle.
