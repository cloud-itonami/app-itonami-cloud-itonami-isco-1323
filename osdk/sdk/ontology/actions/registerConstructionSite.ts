import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerConstructionSite {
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    permitExpiryDate: {
      displayName: 'PermitExpiryDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    permitIssuedDate: {
      displayName: 'PermitIssuedDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    requiredInspections: {
      displayName: 'RequiredInspections';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    siteId: {
      displayName: 'SiteId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    siteName: {
      displayName: 'SiteName';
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
   * Register a new construction site with permit window and required-inspection set.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly permitExpiryDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly permitIssuedDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly requiredInspections?: ActionParam.PrimitiveType<'string'> | null;

    readonly siteId: ActionParam.PrimitiveType<'string'>;

    readonly siteName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Register a new construction site with permit window and required-inspection set.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerConstructionSite.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerConstructionSite.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Register a new construction site with permit window and required-inspection set.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"timestamp">} permitExpiryDate
 * @param {ActionParam.PrimitiveType<"timestamp">} permitIssuedDate
 * @param {ActionParam.PrimitiveType<"string">} [requiredInspections]
 * @param {ActionParam.PrimitiveType<"string">} siteId
 * @param {ActionParam.PrimitiveType<"string">} siteName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerConstructionSite extends ActionDefinition<registerConstructionSite.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerConstructionSite';
    description: 'Register a new construction site with permit window and required-inspection set.';
    displayName: 'Register Construction Site';
    modifiedEntities: {
      ConstructionSite: {
        created: true;
        modified: false;
      };
    };
    parameters: registerConstructionSite.ParamsDefinition;
    rid: 'ri.action.register-construction-site';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-construction-site';

    signatures: registerConstructionSite.Signatures;
  };
  apiName: 'registerConstructionSite';
  type: 'action';
  unsanitizedApiName: 'register-construction-site';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerConstructionSite: registerConstructionSite = {
  apiName: 'registerConstructionSite',
  type: 'action',
  unsanitizedApiName: 'register-construction-site',
  osdkMetadata: $osdkMetadata,
};
