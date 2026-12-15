import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerStockItem {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    binLocation: {
      displayName: 'BinLocation';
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
    isHazardous: {
      displayName: 'IsHazardous';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastCountedAt: {
      displayName: 'LastCountedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    quantityOnHand: {
      displayName: 'QuantityOnHand';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    sku: {
      displayName: 'Sku';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    unitWeightKg: {
      displayName: 'UnitWeightKg';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
   * Create a new stock item record with SKU, bin location, and initial quantity.
   */
  export interface Params {
    readonly binLocation: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isHazardous?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastCountedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly quantityOnHand: ActionParam.PrimitiveType<'integer'>;

    readonly sku: ActionParam.PrimitiveType<'string'>;

    readonly unitWeightKg?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new stock item record with SKU, bin location, and initial quantity.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerStockItem.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerStockItem.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a new stock item record with SKU, bin location, and initial quantity.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} binLocation
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isHazardous]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastCountedAt]
 * @param {ActionParam.PrimitiveType<"integer">} quantityOnHand
 * @param {ActionParam.PrimitiveType<"string">} sku
 * @param {ActionParam.PrimitiveType<"double">} [unitWeightKg]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerStockItem extends ActionDefinition<registerStockItem.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerStockItem';
    description: 'Create a new stock item record with SKU, bin location, and initial quantity.';
    displayName: 'Register Stock Item';
    modifiedEntities: {
      StockItem: {
        created: true;
        modified: false;
      };
    };
    parameters: registerStockItem.ParamsDefinition;
    rid: 'ri.action.register-stock-item';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-stock-item';

    signatures: registerStockItem.Signatures;
  };
  apiName: 'registerStockItem';
  type: 'action';
  unsanitizedApiName: 'register-stock-item';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerStockItem: registerStockItem = {
  apiName: 'registerStockItem',
  type: 'action',
  unsanitizedApiName: 'register-stock-item',
  osdkMetadata: $osdkMetadata,
};
