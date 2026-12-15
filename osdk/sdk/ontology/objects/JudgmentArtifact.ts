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

export namespace JudgmentArtifact {
  export type PropertyKeys =
    | 'compiledAt'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'judgmentId'
    | 'parityVerified'
    | 'provenanceEdnHash'
    | 'publicationEdnHash'
    | 'sourceEdnHash'
    | 'updatedAt'
    | 'validationDigest'
    | 'wasmHash';

  export interface Links {
    readonly verifiedAccounts: WalletAccount.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CompiledAt'
     */
    readonly compiledAt: $PropType['timestamp'] | undefined;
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
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'JudgmentId'
     */
    readonly judgmentId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ParityVerified'
     */
    readonly parityVerified: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProvenanceEdnHash'
     */
    readonly provenanceEdnHash: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PublicationEdnHash'
     */
    readonly publicationEdnHash: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SourceEdnHash'
     */
    readonly sourceEdnHash: $PropType['string'] | undefined;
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
    /**
     *   property status: active
     *
     *   display name: 'WasmHash'
     */
    readonly wasmHash: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<JudgmentArtifact, JudgmentArtifact.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof JudgmentArtifact.Props = keyof JudgmentArtifact.Props,
  > = $Osdk.Instance<JudgmentArtifact, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof JudgmentArtifact.Props = keyof JudgmentArtifact.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface JudgmentArtifact extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'JudgmentArtifact';
  primaryKeyApiName: 'judgmentId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: JudgmentArtifact.ObjectSet;
    props: JudgmentArtifact.Props;
    linksType: JudgmentArtifact.Links;
    strictProps: JudgmentArtifact.StrictProps;
    requiredProps: 'judgmentId';
    apiName: 'JudgmentArtifact';
    description: 'A compiled WASM judgment module (wallet_judgment.wasm) with provenance and publication metadata for byte-identical verification.';
    displayName: 'Judgment Artifact';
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
      verifiedAccounts: $ObjectMetadata.Link<WalletAccount, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'judgmentId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CompiledAt'
       */
      compiledAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'JudgmentId'
       */
      judgmentId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ParityVerified'
       */
      parityVerified: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProvenanceEdnHash'
       */
      provenanceEdnHash: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PublicationEdnHash'
       */
      publicationEdnHash: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SourceEdnHash'
       */
      sourceEdnHash: $PropertyDef<'string', 'nullable', 'single'>;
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
      /**
       *   property status: active
       *
       *   display name: 'WasmHash'
       */
      wasmHash: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.JudgmentArtifact';
    status: 'ACTIVE';
    titleProperty: 'judgmentId';
    type: 'object';
    visibility: undefined;
  };
}

export const JudgmentArtifact = {
  type: 'object',
  apiName: 'JudgmentArtifact',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'judgmentId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.JudgmentArtifact',
  },
} satisfies JudgmentArtifact & { internalDoNotUseMetadata: { rid: string } } as JudgmentArtifact;
