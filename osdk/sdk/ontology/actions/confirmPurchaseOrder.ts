import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace confirmPurchaseOrder {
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
    isPaid: {
      displayName: 'IsPaid';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    orderNumber: {
      displayName: 'OrderNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    placedAt: {
      displayName: 'PlacedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    status: {
      displayName: 'Status';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    totalAmountYen: {
      displayName: 'TotalAmountYen';
      multiplicity: false;
      nullable: false;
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
   * Transitions the order status to confirmed and marks isPaid as true upon payment verification.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPaid?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly orderNumber: ActionParam.PrimitiveType<'string'>;

    readonly placedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly status: ActionParam.PrimitiveType<'string'>;

    readonly totalAmountYen: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Transitions the order status to confirmed and marks isPaid as true upon payment verification.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: confirmPurchaseOrder.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<confirmPurchaseOrder.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Transitions the order status to confirmed and marks isPaid as true upon payment verification.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isPaid]
 * @param {ActionParam.PrimitiveType<"string">} orderNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} [placedAt]
 * @param {ActionParam.PrimitiveType<"string">} status
 * @param {ActionParam.PrimitiveType<"integer">} totalAmountYen
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface confirmPurchaseOrder extends ActionDefinition<confirmPurchaseOrder.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'confirmPurchaseOrder';
    description: 'Transitions the order status to confirmed and marks isPaid as true upon payment verification.';
    displayName: 'Confirm Purchase Order';
    modifiedEntities: {
      PurchaseOrder: {
        created: true;
        modified: false;
      };
    };
    parameters: confirmPurchaseOrder.ParamsDefinition;
    rid: 'ri.action.confirm-purchase-order';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'confirm-purchase-order';

    signatures: confirmPurchaseOrder.Signatures;
  };
  apiName: 'confirmPurchaseOrder';
  type: 'action';
  unsanitizedApiName: 'confirm-purchase-order';
  osdkMetadata: typeof $osdkMetadata;
}

export const confirmPurchaseOrder: confirmPurchaseOrder = {
  apiName: 'confirmPurchaseOrder',
  type: 'action',
  unsanitizedApiName: 'confirm-purchase-order',
  osdkMetadata: $osdkMetadata,
};
