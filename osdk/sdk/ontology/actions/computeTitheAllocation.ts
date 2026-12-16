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
    allocationBatchId: {
      displayName: 'AllocationBatchId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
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
    isRemitted: {
      displayName: 'IsRemitted';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sourceRevenueYen: {
      displayName: 'SourceRevenueYen';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    titheAmountYen: {
      displayName: 'TitheAmountYen';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    titheRateBasisPoints: {
      displayName: 'TitheRateBasisPoints';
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
   * Computes the tithe amount from a settlement record's net OEM payout using the configured titheRateBasisPoints, creating a new TitheAllocation linked to the source SettlementRecord.
   */
  export interface Params {
    readonly allocatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly allocationBatchId: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isRemitted?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sourceRevenueYen?: ActionParam.PrimitiveType<'double'> | null;

    readonly titheAmountYen: ActionParam.PrimitiveType<'double'>;

    readonly titheRateBasisPoints: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Computes the tithe amount from a settlement record's net OEM payout using the configured titheRateBasisPoints, creating a new TitheAllocation linked to the source SettlementRecord.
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
 * Computes the tithe amount from a settlement record's net OEM payout using the configured titheRateBasisPoints, creating a new TitheAllocation linked to the source SettlementRecord.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [allocatedAt]
 * @param {ActionParam.PrimitiveType<"string">} allocationBatchId
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isRemitted]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"double">} [sourceRevenueYen]
 * @param {ActionParam.PrimitiveType<"double">} titheAmountYen
 * @param {ActionParam.PrimitiveType<"integer">} titheRateBasisPoints
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface computeTitheAllocation extends ActionDefinition<computeTitheAllocation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'computeTitheAllocation';
    description: "Computes the tithe amount from a settlement record's net OEM payout using the configured titheRateBasisPoints, creating a new TitheAllocation linked to the source SettlementRecord.";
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
