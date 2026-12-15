import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyJudgmentParity {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    compiledAt: {
      displayName: 'CompiledAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    judgmentId: {
      displayName: 'JudgmentId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    parityVerified: {
      displayName: 'ParityVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    provenanceEdnHash: {
      displayName: 'ProvenanceEdnHash';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    publicationEdnHash: {
      displayName: 'PublicationEdnHash';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sourceEdnHash: {
      displayName: 'SourceEdnHash';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    wasmHash: {
      displayName: 'WasmHash';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Run byte-identical comparison between compiled WASM and kotoba-lang/wallet reference output.
   */
  export interface Params {
    readonly compiledAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly judgmentId: ActionParam.PrimitiveType<'string'>;

    readonly parityVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly provenanceEdnHash: ActionParam.PrimitiveType<'string'>;

    readonly publicationEdnHash?: ActionParam.PrimitiveType<'string'> | null;

    readonly sourceEdnHash: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly wasmHash: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Run byte-identical comparison between compiled WASM and kotoba-lang/wallet reference output.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyJudgmentParity.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyJudgmentParity.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Run byte-identical comparison between compiled WASM and kotoba-lang/wallet reference output.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [compiledAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} judgmentId
 * @param {ActionParam.PrimitiveType<"boolean">} [parityVerified]
 * @param {ActionParam.PrimitiveType<"string">} provenanceEdnHash
 * @param {ActionParam.PrimitiveType<"string">} [publicationEdnHash]
 * @param {ActionParam.PrimitiveType<"string">} sourceEdnHash
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} wasmHash
 */
export interface verifyJudgmentParity extends ActionDefinition<verifyJudgmentParity.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyJudgmentParity';
    description: 'Run byte-identical comparison between compiled WASM and kotoba-lang/wallet reference output.';
    displayName: 'Verify Judgment Parity';
    modifiedEntities: {
      JudgmentArtifact: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyJudgmentParity.ParamsDefinition;
    rid: 'ri.action.verify-judgment-parity';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-judgment-parity';

    signatures: verifyJudgmentParity.Signatures;
  };
  apiName: 'verifyJudgmentParity';
  type: 'action';
  unsanitizedApiName: 'verify-judgment-parity';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyJudgmentParity: verifyJudgmentParity = {
  apiName: 'verifyJudgmentParity',
  type: 'action',
  unsanitizedApiName: 'verify-judgment-parity',
  osdkMetadata: $osdkMetadata,
};
