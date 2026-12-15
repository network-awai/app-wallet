import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitIngaRef {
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
   * Sign an inga.ref-record/v2 payload with the account's Ed25519 did:key and submit to inga-node.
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
     * Sign an inga.ref-record/v2 payload with the account's Ed25519 did:key and submit to inga-node.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitIngaRef.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitIngaRef.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Sign an inga.ref-record/v2 payload with the account's Ed25519 did:key and submit to inga-node.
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
export interface submitIngaRef extends ActionDefinition<submitIngaRef.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitIngaRef';
    description: "Sign an inga.ref-record/v2 payload with the account's Ed25519 did:key and submit to inga-node.";
    displayName: 'Submit Inga Ref';
    modifiedEntities: {
      IngaRefRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: submitIngaRef.ParamsDefinition;
    rid: 'ri.action.submit-inga-ref';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-inga-ref';

    signatures: submitIngaRef.Signatures;
  };
  apiName: 'submitIngaRef';
  type: 'action';
  unsanitizedApiName: 'submit-inga-ref';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitIngaRef: submitIngaRef = {
  apiName: 'submitIngaRef',
  type: 'action',
  unsanitizedApiName: 'submit-inga-ref',
  osdkMetadata: $osdkMetadata,
};
