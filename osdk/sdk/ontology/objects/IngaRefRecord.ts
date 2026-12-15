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

export namespace IngaRefRecord {
  export type PropertyKeys =
    | 'createdAt'
    | 'didKey'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isAccepted'
    | 'refId'
    | 'refPayload'
    | 'signatureHex'
    | 'submittedAt'
    | 'updatedAt'
    | 'validationDigest'
    | 'writerPolicyRegistered';

  export interface Links {
    readonly refRecords: WalletAccount.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DidKey'
     */
    readonly didKey: $PropType['string'] | undefined;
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
     *   display name: 'IsAccepted'
     */
    readonly isAccepted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RefId'
     */
    readonly refId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'RefPayload'
     */
    readonly refPayload: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SignatureHex'
     */
    readonly signatureHex: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SubmittedAt'
     */
    readonly submittedAt: $PropType['timestamp'] | undefined;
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
     *   display name: 'WriterPolicyRegistered'
     */
    readonly writerPolicyRegistered: $PropType['boolean'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<IngaRefRecord, IngaRefRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof IngaRefRecord.Props = keyof IngaRefRecord.Props,
  > = $Osdk.Instance<IngaRefRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof IngaRefRecord.Props = keyof IngaRefRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface IngaRefRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'IngaRefRecord';
  primaryKeyApiName: 'refId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: IngaRefRecord.ObjectSet;
    props: IngaRefRecord.Props;
    linksType: IngaRefRecord.Links;
    strictProps: IngaRefRecord.StrictProps;
    requiredProps: 'refId';
    apiName: 'IngaRefRecord';
    description: "An inga.ref-record/v2 entry signed by the wallet's Ed25519 did:key for Kotoba L1 governance.";
    displayName: 'Inga Ref Record';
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
      refRecords: $ObjectMetadata.Link<WalletAccount, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'refId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DidKey'
       */
      didKey: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'IsAccepted'
       */
      isAccepted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RefId'
       */
      refId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RefPayload'
       */
      refPayload: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SignatureHex'
       */
      signatureHex: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SubmittedAt'
       */
      submittedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'WriterPolicyRegistered'
       */
      writerPolicyRegistered: $PropertyDef<'boolean', 'nullable', 'single'>;
    };
    rid: 'ri.IngaRefRecord';
    status: 'ACTIVE';
    titleProperty: 'refId';
    type: 'object';
    visibility: undefined;
  };
}

export const IngaRefRecord = {
  type: 'object',
  apiName: 'IngaRefRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'refId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.IngaRefRecord',
  },
} satisfies IngaRefRecord & { internalDoNotUseMetadata: { rid: string } } as IngaRefRecord;
