import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace runAdvisorEvaluation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    advisorId: {
      displayName: 'AdvisorId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    advisorRole: {
      displayName: 'AdvisorRole';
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
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    evaluationScore: {
      displayName: 'EvaluationScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    evaluationTimestamp: {
      displayName: 'EvaluationTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    recommendation: {
      displayName: 'Recommendation';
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
  };

  /**
   * Execute the advisor node to evaluate site readiness for permit advance.
   */
  export interface Params {
    readonly advisorId: ActionParam.PrimitiveType<'string'>;

    readonly advisorRole: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly evaluationScore: ActionParam.PrimitiveType<'double'>;

    readonly evaluationTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly recommendation: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Execute the advisor node to evaluate site readiness for permit advance.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: runAdvisorEvaluation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<runAdvisorEvaluation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Execute the advisor node to evaluate site readiness for permit advance.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} advisorId
 * @param {ActionParam.PrimitiveType<"string">} advisorRole
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"double">} evaluationScore
 * @param {ActionParam.PrimitiveType<"timestamp">} [evaluationTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} recommendation
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface runAdvisorEvaluation extends ActionDefinition<runAdvisorEvaluation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'runAdvisorEvaluation';
    description: 'Execute the advisor node to evaluate site readiness for permit advance.';
    displayName: 'Run Advisor Evaluation';
    modifiedEntities: {
      ConstructionAdvisor: {
        created: true;
        modified: false;
      };
    };
    parameters: runAdvisorEvaluation.ParamsDefinition;
    rid: 'ri.action.run-advisor-evaluation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'run-advisor-evaluation';

    signatures: runAdvisorEvaluation.Signatures;
  };
  apiName: 'runAdvisorEvaluation';
  type: 'action';
  unsanitizedApiName: 'run-advisor-evaluation';
  osdkMetadata: typeof $osdkMetadata;
}

export const runAdvisorEvaluation: runAdvisorEvaluation = {
  apiName: 'runAdvisorEvaluation',
  type: 'action',
  unsanitizedApiName: 'run-advisor-evaluation',
  osdkMetadata: $osdkMetadata,
};
