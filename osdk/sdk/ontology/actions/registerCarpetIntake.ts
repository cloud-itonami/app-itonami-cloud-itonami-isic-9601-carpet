import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerCarpetIntake {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dimensionsCm: {
      displayName: 'DimensionsCm';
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
    fiberComposition: {
      displayName: 'FiberComposition';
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
      nullable: false;
      type: 'string';
    };
    intakeTimestamp: {
      displayName: 'IntakeTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    isOffPremises: {
      displayName: 'IsOffPremises';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    rugType: {
      displayName: 'RugType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    soilingLevel: {
      displayName: 'SoilingLevel';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
   * Create a new carpet intake record when a rug is collected for off-premises cleaning.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dimensionsCm: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fiberComposition: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly intakeId: ActionParam.PrimitiveType<'string'>;

    readonly intakeTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly isOffPremises?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly rugType: ActionParam.PrimitiveType<'string'>;

    readonly soilingLevel?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new carpet intake record when a rug is collected for off-premises cleaning.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerCarpetIntake.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerCarpetIntake.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a new carpet intake record when a rug is collected for off-premises cleaning.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} dimensionsCm
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} fiberComposition
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} intakeId
 * @param {ActionParam.PrimitiveType<"timestamp">} [intakeTimestamp]
 * @param {ActionParam.PrimitiveType<"boolean">} [isOffPremises]
 * @param {ActionParam.PrimitiveType<"string">} rugType
 * @param {ActionParam.PrimitiveType<"integer">} [soilingLevel]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerCarpetIntake extends ActionDefinition<registerCarpetIntake.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerCarpetIntake';
    description: 'Create a new carpet intake record when a rug is collected for off-premises cleaning.';
    displayName: 'Register Carpet Intake';
    modifiedEntities: {
      CarpetIntake: {
        created: true;
        modified: false;
      };
    };
    parameters: registerCarpetIntake.ParamsDefinition;
    rid: 'ri.action.register-carpet-intake';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-carpet-intake';

    signatures: registerCarpetIntake.Signatures;
  };
  apiName: 'registerCarpetIntake';
  type: 'action';
  unsanitizedApiName: 'register-carpet-intake';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerCarpetIntake: registerCarpetIntake = {
  apiName: 'registerCarpetIntake',
  type: 'action',
  unsanitizedApiName: 'register-carpet-intake',
  osdkMetadata: $osdkMetadata,
};
