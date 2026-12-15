import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace computeTitheAllocation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    allocatedAt: {
      displayName: 'AllocatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    allocationPercent: {
      displayName: 'AllocationPercent';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    amountYen: {
      displayName: 'AmountYen';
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
    recipientCode: {
      displayName: 'RecipientCode';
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
   * Calculates the tithe amount based on allocationPercent and the parent settlement's grossAmountYen.
   */
  export interface Params {
    readonly allocatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly allocationPercent: ActionParam.PrimitiveType<'double'>;

    readonly amountYen: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly recipientCode: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Calculates the tithe amount based on allocationPercent and the parent settlement's grossAmountYen.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: computeTitheAllocation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<computeTitheAllocation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Calculates the tithe amount based on allocationPercent and the parent settlement's grossAmountYen.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [allocatedAt]
 * @param {ActionParam.PrimitiveType<"double">} allocationPercent
 * @param {ActionParam.PrimitiveType<"integer">} amountYen
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} recipientCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface computeTitheAllocation extends ActionDefinition<computeTitheAllocation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'computeTitheAllocation';
    description: "Calculates the tithe amount based on allocationPercent and the parent settlement's grossAmountYen.";
    displayName: 'Compute Tithe Allocation';
    modifiedEntities: {
      TitheAllocation: {
        created: true;
        modified: false;
      };
    };
    parameters: computeTitheAllocation.ParamsDefinition;
    rid: 'ri.action.compute-tithe-allocation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'compute-tithe-allocation';

    signatures: computeTitheAllocation.Signatures;
  };
  apiName: 'computeTitheAllocation';
  type: 'action';
  unsanitizedApiName: 'compute-tithe-allocation';
  osdkMetadata: typeof $osdkMetadata;
}

export const computeTitheAllocation: computeTitheAllocation = {
  apiName: 'computeTitheAllocation',
  type: 'action',
  unsanitizedApiName: 'compute-tithe-allocation',
  osdkMetadata: $osdkMetadata,
};
