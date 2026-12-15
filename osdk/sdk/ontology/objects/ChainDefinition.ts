import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { WalletAccount } from './WalletAccount.js';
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

export namespace ChainDefinition {
  export type PropertyKeys =
    | 'accountId'
    | 'chainId'
    | 'chainName'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'fiatDisplayCurrency'
    | 'governanceStatus'
    | 'isEvmCompatible'
    | 'isReady'
    | 'isUtxoBased'
    | 'missingCapabilities'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly chain: $SingleLinkAccessor<WalletAccount>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AccountId'
     */
    readonly accountId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ChainId'
     */
    readonly chainId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ChainName'
     */
    readonly chainName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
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
     *   display name: 'FiatDisplayCurrency'
     */
    readonly fiatDisplayCurrency: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsEvmCompatible'
     */
    readonly isEvmCompatible: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsReady'
     */
    readonly isReady: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsUtxoBased'
     */
    readonly isUtxoBased: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MissingCapabilities'
     */
    readonly missingCapabilities: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ChainDefinition, ChainDefinition.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ChainDefinition.Props = keyof ChainDefinition.Props,
  > = $Osdk.Instance<ChainDefinition, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ChainDefinition.Props = keyof ChainDefinition.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ChainDefinition extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ChainDefinition';
  primaryKeyApiName: 'chainId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ChainDefinition.ObjectSet;
    props: ChainDefinition.Props;
    linksType: ChainDefinition.Links;
    strictProps: ChainDefinition.StrictProps;
    requiredProps: 'chainId';
    apiName: 'ChainDefinition';
    description: 'Metadata for a supported blockchain including derivation rules, fee model, and readiness status.';
    displayName: 'Chain Definition';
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
      chain: $ObjectMetadata.Link<WalletAccount, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'chainId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AccountId'
       */
      accountId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ChainId'
       */
      chainId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ChainName'
       */
      chainName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'FiatDisplayCurrency'
       */
      fiatDisplayCurrency: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsEvmCompatible'
       */
      isEvmCompatible: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsReady'
       */
      isReady: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsUtxoBased'
       */
      isUtxoBased: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MissingCapabilities'
       */
      missingCapabilities: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.ChainDefinition';
    status: 'ACTIVE';
    titleProperty: 'chainId';
    type: 'object';
    visibility: undefined;
  };
}

export const ChainDefinition = {
  type: 'object',
  apiName: 'ChainDefinition',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'chainId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ChainDefinition',
  },
} satisfies ChainDefinition & { internalDoNotUseMetadata: { rid: string } } as ChainDefinition;
