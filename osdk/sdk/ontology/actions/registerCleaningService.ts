import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerCleaningService {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    capacityPerDay: {
      displayName: 'CapacityPerDay';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    intakeId: {
      displayName: 'IntakeId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    isicAttributionNote: {
      displayName: 'IsicAttributionNote';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    isicClass: {
      displayName: 'IsicClass';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    serviceId: {
      displayName: 'ServiceId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    serviceName: {
      displayName: 'ServiceName';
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
   * Add a new cleaning service to the registry with ISIC attribution.
   */
  export interface Params {
    readonly capacityPerDay: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly intakeId?: ActionParam.PrimitiveType<'string'> | null;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly isicAttributionNote?: ActionParam.PrimitiveType<'string'> | null;

    readonly isicClass: ActionParam.PrimitiveType<'string'>;

    readonly serviceId: ActionParam.PrimitiveType<'string'>;

    readonly serviceName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Add a new cleaning service to the registry with ISIC attribution.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerCleaningService.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerCleaningService.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Add a new cleaning service to the registry with ISIC attribution.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} capacityPerDay
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [intakeId]
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} [isicAttributionNote]
 * @param {ActionParam.PrimitiveType<"string">} isicClass
 * @param {ActionParam.PrimitiveType<"string">} serviceId
 * @param {ActionParam.PrimitiveType<"string">} serviceName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerCleaningService extends ActionDefinition<registerCleaningService.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerCleaningService';
    description: 'Add a new cleaning service to the registry with ISIC attribution.';
    displayName: 'Register Cleaning Service';
    modifiedEntities: {
      ServiceRegistry: {
        created: true;
        modified: false;
      };
    };
    parameters: registerCleaningService.ParamsDefinition;
    rid: 'ri.action.register-cleaning-service';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-cleaning-service';

    signatures: registerCleaningService.Signatures;
  };
  apiName: 'registerCleaningService';
  type: 'action';
  unsanitizedApiName: 'register-cleaning-service';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerCleaningService: registerCleaningService = {
  apiName: 'registerCleaningService',
  type: 'action',
  unsanitizedApiName: 'register-cleaning-service',
  osdkMetadata: $osdkMetadata,
};
