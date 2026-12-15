import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace initiatePalletMovement {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    carriedWeightKg: {
      displayName: 'CarriedWeightKg';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    completedAt: {
      displayName: 'CompletedAt';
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
    destinationLocation: {
      displayName: 'DestinationLocation';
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isSafetyHold: {
      displayName: 'IsSafetyHold';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    sourceLocation: {
      displayName: 'SourceLocation';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    startedAt: {
      displayName: 'StartedAt';
      multiplicity: false;
      nullable: false;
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
   * Start a pallet-mover robot transport between source and destination locations.
   */
  export interface Params {
    readonly carriedWeightKg?: ActionParam.PrimitiveType<'double'> | null;

    readonly completedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly destinationLocation: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isSafetyHold?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly sourceLocation: ActionParam.PrimitiveType<'string'>;

    readonly startedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Start a pallet-mover robot transport between source and destination locations.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: initiatePalletMovement.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<initiatePalletMovement.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Start a pallet-mover robot transport between source and destination locations.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [carriedWeightKg]
 * @param {ActionParam.PrimitiveType<"timestamp">} [completedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} destinationLocation
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isSafetyHold]
 * @param {ActionParam.PrimitiveType<"string">} sourceLocation
 * @param {ActionParam.PrimitiveType<"timestamp">} startedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface initiatePalletMovement extends ActionDefinition<initiatePalletMovement.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'initiatePalletMovement';
    description: 'Start a pallet-mover robot transport between source and destination locations.';
    displayName: 'Initiate Pallet Movement';
    modifiedEntities: {
      PalletMovement: {
        created: true;
        modified: false;
      };
    };
    parameters: initiatePalletMovement.ParamsDefinition;
    rid: 'ri.action.initiate-pallet-movement';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'initiate-pallet-movement';

    signatures: initiatePalletMovement.Signatures;
  };
  apiName: 'initiatePalletMovement';
  type: 'action';
  unsanitizedApiName: 'initiate-pallet-movement';
  osdkMetadata: typeof $osdkMetadata;
}

export const initiatePalletMovement: initiatePalletMovement = {
  apiName: 'initiatePalletMovement',
  type: 'action',
  unsanitizedApiName: 'initiate-pallet-movement',
  osdkMetadata: $osdkMetadata,
};
