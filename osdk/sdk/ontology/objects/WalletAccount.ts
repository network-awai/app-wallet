import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ChainDefinition } from './ChainDefinition.js';
import type { UtxoRecord } from './UtxoRecord.js';
import type { IngaRefRecord } from './IngaRefRecord.js';
import type { JudgmentArtifact } from './JudgmentArtifact.js';
import type { KeyDerivationSession } from './KeyDerivationSession.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace WalletAccount {
  export type PropertyKeys =
    | 'accountId'
    | 'balanceWei'
    | 'chainId'
    | 'createdAt'
    | 'derivationPath'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isReceivingOnly'
    | 'judgmentId'
    | 'lastSyncedAt'
    | 'publicAddress'
    | 'refId'
    | 'sessionId'
    | 'updatedAt'
    | 'utxoId'
    | 'validationDigest';

  export interface Links {
    readonly account: $SingleLinkAccessor<UtxoRecord>;
    readonly accounts: ChainDefinition.ObjectSet;
    readonly judgment: $SingleLinkAccessor<JudgmentArtifact>;
    readonly session: $SingleLinkAccessor<KeyDerivationSession>;
    readonly signingAccount: $SingleLinkAccessor<IngaRefRecord>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AccountId'
     */
    readonly accountId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'BalanceWei'
     */
    readonly balanceWei: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ChainId'
     */
    readonly chainId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DerivationPath'
     */
    readonly derivationPath: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsReceivingOnly'
     */
    readonly isReceivingOnly: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'JudgmentId'
     */
    readonly judgmentId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastSyncedAt'
     */
    readonly lastSyncedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PublicAddress'
     */
    readonly publicAddress: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RefId'
     */
    readonly refId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SessionId'
     */
    readonly sessionId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UtxoId'
     */
    readonly utxoId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<WalletAccount, WalletAccount.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof WalletAccount.Props = keyof WalletAccount.Props,
  > = $Osdk.Instance<WalletAccount, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof WalletAccount.Props = keyof WalletAccount.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface WalletAccount extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'WalletAccount';
  primaryKeyApiName: 'accountId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: WalletAccount.ObjectSet;
    props: WalletAccount.Props;
    linksType: WalletAccount.Links;
    strictProps: WalletAccount.StrictProps;
    requiredProps: 'accountId';
    apiName: 'WalletAccount';
    description: 'A derived account from the BIP-39 mnemonic seed, scoped to a specific chain derivation path.';
    displayName: 'Wallet Account';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      account: $ObjectMetadata.Link<UtxoRecord, false>;
      accounts: $ObjectMetadata.Link<ChainDefinition, true>;
      judgment: $ObjectMetadata.Link<JudgmentArtifact, false>;
      session: $ObjectMetadata.Link<KeyDerivationSession, false>;
      signingAccount: $ObjectMetadata.Link<IngaRefRecord, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'accountId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AccountId'
       */
      accountId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BalanceWei'
       */
      balanceWei: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ChainId'
       */
      chainId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DerivationPath'
       */
      derivationPath: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsReceivingOnly'
       */
      isReceivingOnly: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'JudgmentId'
       */
      judgmentId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastSyncedAt'
       */
      lastSyncedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PublicAddress'
       */
      publicAddress: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RefId'
       */
      refId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SessionId'
       */
      sessionId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UtxoId'
       */
      utxoId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.WalletAccount';
    status: 'ACTIVE';
    titleProperty: 'accountId';
    type: 'object';
    visibility: undefined;
  };
}

export const WalletAccount = {
  type: 'object',
  apiName: 'WalletAccount',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'accountId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.WalletAccount',
  },
} satisfies WalletAccount & { internalDoNotUseMetadata: { rid: string } } as WalletAccount;
