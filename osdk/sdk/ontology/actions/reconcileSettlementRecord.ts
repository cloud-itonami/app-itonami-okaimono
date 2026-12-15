import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace reconcileSettlementRecord {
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
    grossAmountYen: {
      displayName: 'GrossAmountYen';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    isReconciled: {
      displayName: 'IsReconciled';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    netAmountYen: {
      displayName: 'NetAmountYen';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    settledAt: {
      displayName: 'SettledAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    settlementBatchId: {
      displayName: 'SettlementBatchId';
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
   * Marks the settlement record as reconciled after matching against payment gateway statements.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly grossAmountYen: ActionParam.PrimitiveType<'integer'>;

    readonly isReconciled?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly netAmountYen: ActionParam.PrimitiveType<'integer'>;

    readonly settledAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly settlementBatchId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks the settlement record as reconciled after matching against payment gateway statements.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: reconcileSettlementRecord.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<reconcileSettlementRecord.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks the settlement record as reconciled after matching against payment gateway statements.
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
 * @param {ActionParam.PrimitiveType<"integer">} grossAmountYen
 * @param {ActionParam.PrimitiveType<"boolean">} [isReconciled]
 * @param {ActionParam.PrimitiveType<"integer">} netAmountYen
 * @param {ActionParam.PrimitiveType<"timestamp">} [settledAt]
 * @param {ActionParam.PrimitiveType<"string">} settlementBatchId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface reconcileSettlementRecord extends ActionDefinition<reconcileSettlementRecord.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'reconcileSettlementRecord';
    description: 'Marks the settlement record as reconciled after matching against payment gateway statements.';
    displayName: 'Reconcile Settlement';
    modifiedEntities: {
      SettlementRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: reconcileSettlementRecord.ParamsDefinition;
    rid: 'ri.action.reconcile-settlement-record';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'reconcile-settlement-record';

    signatures: reconcileSettlementRecord.Signatures;
  };
  apiName: 'reconcileSettlementRecord';
  type: 'action';
  unsanitizedApiName: 'reconcile-settlement-record';
  osdkMetadata: typeof $osdkMetadata;
}

export const reconcileSettlementRecord: reconcileSettlementRecord = {
  apiName: 'reconcileSettlementRecord',
  type: 'action',
  unsanitizedApiName: 'reconcile-settlement-record',
  osdkMetadata: $osdkMetadata,
};
