import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace unlockKeystore {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    exposedPublicAccounts: {
      displayName: 'ExposedPublicAccounts';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isUnlocked: {
      displayName: 'IsUnlocked';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    mnemonicHash: {
      displayName: 'MnemonicHash';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    passcodeHash: {
      displayName: 'PasscodeHash';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    pbkdf2Iterations: {
      displayName: 'Pbkdf2Iterations';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    sessionId: {
      displayName: 'SessionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    unlockedAt: {
      displayName: 'UnlockedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Decrypt the mnemonic using PBKDF2+AES-256-GCM with user passcode and expose public accounts in memory.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly exposedPublicAccounts?: ActionParam.PrimitiveType<'integer'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isUnlocked?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly mnemonicHash: ActionParam.PrimitiveType<'string'>;

    readonly passcodeHash: ActionParam.PrimitiveType<'string'>;

    readonly pbkdf2Iterations: ActionParam.PrimitiveType<'integer'>;

    readonly sessionId: ActionParam.PrimitiveType<'string'>;

    readonly unlockedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Decrypt the mnemonic using PBKDF2+AES-256-GCM with user passcode and expose public accounts in memory.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: unlockKeystore.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<unlockKeystore.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Decrypt the mnemonic using PBKDF2+AES-256-GCM with user passcode and expose public accounts in memory.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"integer">} [exposedPublicAccounts]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isUnlocked]
 * @param {ActionParam.PrimitiveType<"string">} mnemonicHash
 * @param {ActionParam.PrimitiveType<"string">} passcodeHash
 * @param {ActionParam.PrimitiveType<"integer">} pbkdf2Iterations
 * @param {ActionParam.PrimitiveType<"string">} sessionId
 * @param {ActionParam.PrimitiveType<"timestamp">} [unlockedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface unlockKeystore extends ActionDefinition<unlockKeystore.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'unlockKeystore';
    description: 'Decrypt the mnemonic using PBKDF2+AES-256-GCM with user passcode and expose public accounts in memory.';
    displayName: 'Unlock Keystore';
    modifiedEntities: {
      KeyDerivationSession: {
        created: true;
        modified: false;
      };
    };
    parameters: unlockKeystore.ParamsDefinition;
    rid: 'ri.action.unlock-keystore';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'unlock-keystore';

    signatures: unlockKeystore.Signatures;
  };
  apiName: 'unlockKeystore';
  type: 'action';
  unsanitizedApiName: 'unlock-keystore';
  osdkMetadata: typeof $osdkMetadata;
}

export const unlockKeystore: unlockKeystore = {
  apiName: 'unlockKeystore',
  type: 'action',
  unsanitizedApiName: 'unlock-keystore',
  osdkMetadata: $osdkMetadata,
};
