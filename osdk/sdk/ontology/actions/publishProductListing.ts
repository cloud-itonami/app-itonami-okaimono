import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace publishProductListing {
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
    isPublished: {
      displayName: 'IsPublished';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    oemBrand: {
      displayName: 'OemBrand';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    priceYen: {
      displayName: 'PriceYen';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    skuCode: {
      displayName: 'SkuCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    title: {
      displayName: 'Title';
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
   * Sets isPublished to true, making the OEM product listing visible to shoppers on the marketplace.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPublished?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly oemBrand?: ActionParam.PrimitiveType<'string'> | null;

    readonly priceYen: ActionParam.PrimitiveType<'integer'>;

    readonly skuCode: ActionParam.PrimitiveType<'string'>;

    readonly title: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Sets isPublished to true, making the OEM product listing visible to shoppers on the marketplace.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: publishProductListing.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<publishProductListing.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Sets isPublished to true, making the OEM product listing visible to shoppers on the marketplace.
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
 * @param {ActionParam.PrimitiveType<"boolean">} [isPublished]
 * @param {ActionParam.PrimitiveType<"string">} [oemBrand]
 * @param {ActionParam.PrimitiveType<"integer">} priceYen
 * @param {ActionParam.PrimitiveType<"string">} skuCode
 * @param {ActionParam.PrimitiveType<"string">} title
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface publishProductListing extends ActionDefinition<publishProductListing.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'publishProductListing';
    description: 'Sets isPublished to true, making the OEM product listing visible to shoppers on the marketplace.';
    displayName: 'Publish Product Listing';
    modifiedEntities: {
      ProductListing: {
        created: true;
        modified: false;
      };
    };
    parameters: publishProductListing.ParamsDefinition;
    rid: 'ri.action.publish-product-listing';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'publish-product-listing';

    signatures: publishProductListing.Signatures;
  };
  apiName: 'publishProductListing';
  type: 'action';
  unsanitizedApiName: 'publish-product-listing';
  osdkMetadata: typeof $osdkMetadata;
}

export const publishProductListing: publishProductListing = {
  apiName: 'publishProductListing',
  type: 'action',
  unsanitizedApiName: 'publish-product-listing',
  osdkMetadata: $osdkMetadata,
};
