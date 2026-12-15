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

export namespace KeyDerivationSession {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'exposedPublicAccounts'
    | 'governanceStatus'
    | 'isUnlocked'
    | 'mnemonicHash'
    | 'passcodeHash'
    | 'pbkdf2Iterations'
    | 'sessionId'
    | 'unlockedAt'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly derivedAccounts: WalletAccount.ObjectSet;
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
     *   display name: 'ExposedPublicAccounts'
     */
    readonly exposedPublicAccounts: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsUnlocked'
     */
    readonly isUnlocked: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MnemonicHash'
     */
    readonly mnemonicHash: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PasscodeHash'
     */
    readonly passcodeHash: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Pbkdf2Iterations'
     */
    readonly pbkdf2Iterations: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SessionId'
     */
    readonly sessionId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'UnlockedAt'
     */
    readonly unlockedAt: $PropType['timestamp'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<KeyDerivationSession, KeyDerivationSession.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof KeyDerivationSession.Props = keyof KeyDerivationSession.Props,
  > = $Osdk.Instance<KeyDerivationSession, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof KeyDerivationSession.Props = keyof KeyDerivationSession.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface KeyDerivationSession extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'KeyDerivationSession';
  primaryKeyApiName: 'sessionId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: KeyDerivationSession.ObjectSet;
    props: KeyDerivationSession.Props;
    linksType: KeyDerivationSession.Links;
    strictProps: KeyDerivationSession.StrictProps;
    requiredProps: 'sessionId';
    apiName: 'KeyDerivationSession';
    description: 'An ephemeral session tracking mnemonic unlock, PBKDF2+AES-256-GCM decryption, and in-memory public-account exposure.';
    displayName: 'Key Derivation Session';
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
      derivedAccounts: $ObjectMetadata.Link<WalletAccount, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'sessionId';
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
       *   display name: 'ExposedPublicAccounts'
       */
      exposedPublicAccounts: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsUnlocked'
       */
      isUnlocked: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MnemonicHash'
       */
      mnemonicHash: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PasscodeHash'
       */
      passcodeHash: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Pbkdf2Iterations'
       */
      pbkdf2Iterations: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SessionId'
       */
      sessionId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UnlockedAt'
       */
      unlockedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
    rid: 'ri.KeyDerivationSession';
    status: 'ACTIVE';
    titleProperty: 'sessionId';
    type: 'object';
    visibility: undefined;
  };
}

export const KeyDerivationSession = {
  type: 'object',
  apiName: 'KeyDerivationSession',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'sessionId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.KeyDerivationSession',
  },
} satisfies KeyDerivationSession & { internalDoNotUseMetadata: { rid: string } } as KeyDerivationSession;
