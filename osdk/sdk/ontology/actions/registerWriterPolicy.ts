import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerWriterPolicy {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    didKey: {
      displayName: 'DidKey';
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
    isAccepted: {
      displayName: 'IsAccepted';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    refId: {
      displayName: 'RefId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    refPayload: {
      displayName: 'RefPayload';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    signatureHex: {
      displayName: 'SignatureHex';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    submittedAt: {
      displayName: 'SubmittedAt';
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
    writerPolicyRegistered: {
      displayName: 'WriterPolicyRegistered';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
  };

  /**
   * Register the account's did:key in the inga-node INGA_WRITER_POLICY to authorize ref advancement.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly didKey: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isAccepted?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly refId: ActionParam.PrimitiveType<'string'>;

    readonly refPayload: ActionParam.PrimitiveType<'string'>;

    readonly signatureHex: ActionParam.PrimitiveType<'string'>;

    readonly submittedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly writerPolicyRegistered?: ActionParam.PrimitiveType<'boolean'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Register the account's did:key in the inga-node INGA_WRITER_POLICY to authorize ref advancement.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerWriterPolicy.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerWriterPolicy.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Register the account's did:key in the inga-node INGA_WRITER_POLICY to authorize ref advancement.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} didKey
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isAccepted]
 * @param {ActionParam.PrimitiveType<"string">} refId
 * @param {ActionParam.PrimitiveType<"string">} refPayload
 * @param {ActionParam.PrimitiveType<"string">} signatureHex
 * @param {ActionParam.PrimitiveType<"timestamp">} [submittedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"boolean">} [writerPolicyRegistered]
 */
export interface registerWriterPolicy extends ActionDefinition<registerWriterPolicy.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerWriterPolicy';
    description: "Register the account's did:key in the inga-node INGA_WRITER_POLICY to authorize ref advancement.";
    displayName: 'Register Writer Policy';
    modifiedEntities: {
      IngaRefRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: registerWriterPolicy.ParamsDefinition;
    rid: 'ri.action.register-writer-policy';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-writer-policy';

    signatures: registerWriterPolicy.Signatures;
  };
  apiName: 'registerWriterPolicy';
  type: 'action';
  unsanitizedApiName: 'register-writer-policy';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerWriterPolicy: registerWriterPolicy = {
  apiName: 'registerWriterPolicy',
  type: 'action',
  unsanitizedApiName: 'register-writer-policy',
  osdkMetadata: $osdkMetadata,
};
