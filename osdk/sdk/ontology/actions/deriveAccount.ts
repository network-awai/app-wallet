import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace deriveAccount {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    accountId: {
      displayName: 'AccountId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    balanceWei: {
      displayName: 'BalanceWei';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    chainId: {
      displayName: 'ChainId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    derivationPath: {
      displayName: 'DerivationPath';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isReceivingOnly: {
      displayName: 'IsReceivingOnly';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    judgmentId: {
      displayName: 'JudgmentId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    lastSyncedAt: {
      displayName: 'LastSyncedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    publicAddress: {
      displayName: 'PublicAddress';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    refId: {
      displayName: 'RefId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sessionId: {
      displayName: 'SessionId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    utxoId: {
      displayName: 'UtxoId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Derive a new account from the mnemonic seed for a specified chain using BIP-44 path.
   */
  export interface Params {
    readonly accountId: ActionParam.PrimitiveType<'string'>;

    readonly balanceWei?: ActionParam.PrimitiveType<'double'> | null;

    readonly chainId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly derivationPath: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isReceivingOnly?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly judgmentId?: ActionParam.PrimitiveType<'string'> | null;

    readonly lastSyncedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly publicAddress: ActionParam.PrimitiveType<'string'>;

    readonly refId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sessionId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly utxoId?: ActionParam.PrimitiveType<'string'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Derive a new account from the mnemonic seed for a specified chain using BIP-44 path.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: deriveAccount.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<deriveAccount.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Derive a new account from the mnemonic seed for a specified chain using BIP-44 path.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} accountId
 * @param {ActionParam.PrimitiveType<"double">} [balanceWei]
 * @param {ActionParam.PrimitiveType<"string">} chainId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} derivationPath
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isReceivingOnly]
 * @param {ActionParam.PrimitiveType<"string">} [judgmentId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastSyncedAt]
 * @param {ActionParam.PrimitiveType<"string">} publicAddress
 * @param {ActionParam.PrimitiveType<"string">} [refId]
 * @param {ActionParam.PrimitiveType<"string">} [sessionId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} [utxoId]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface deriveAccount extends ActionDefinition<deriveAccount.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'deriveAccount';
    description: 'Derive a new account from the mnemonic seed for a specified chain using BIP-44 path.';
    displayName: 'Derive Account';
    modifiedEntities: {
      WalletAccount: {
        created: true;
        modified: false;
      };
    };
    parameters: deriveAccount.ParamsDefinition;
    rid: 'ri.action.derive-account';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'derive-account';

    signatures: deriveAccount.Signatures;
  };
  apiName: 'deriveAccount';
  type: 'action';
  unsanitizedApiName: 'derive-account';
  osdkMetadata: typeof $osdkMetadata;
}

export const deriveAccount: deriveAccount = {
  apiName: 'deriveAccount',
  type: 'action',
  unsanitizedApiName: 'derive-account',
  osdkMetadata: $osdkMetadata,
};
