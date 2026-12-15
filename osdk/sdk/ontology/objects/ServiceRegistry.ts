import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CarpetIntake } from './CarpetIntake.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace ServiceRegistry {
  export type PropertyKeys =
    | 'capacityPerDay'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'intakeId'
    | 'isActive'
    | 'isicAttributionNote'
    | 'isicClass'
    | 'serviceId'
    | 'serviceName'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly servedIntake: $SingleLinkAccessor<CarpetIntake>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CapacityPerDay'
     */
    readonly capacityPerDay: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IntakeId'
     */
    readonly intakeId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsActive'
     */
    readonly isActive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsicAttributionNote'
     */
    readonly isicAttributionNote: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsicClass'
     */
    readonly isicClass: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ServiceId'
     */
    readonly serviceId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ServiceName'
     */
    readonly serviceName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ServiceRegistry, ServiceRegistry.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ServiceRegistry.Props = keyof ServiceRegistry.Props,
  > = $Osdk.Instance<ServiceRegistry, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ServiceRegistry.Props = keyof ServiceRegistry.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ServiceRegistry extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ServiceRegistry';
  primaryKeyApiName: 'serviceId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ServiceRegistry.ObjectSet;
    props: ServiceRegistry.Props;
    linksType: ServiceRegistry.Links;
    strictProps: ServiceRegistry.StrictProps;
    requiredProps: 'serviceId';
    apiName: 'ServiceRegistry';
    description: 'Registry of available cleaning services and their capabilities under the ISIC 9601 satellite model.';
    displayName: 'Service Registry';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      servedIntake: $ObjectMetadata.Link<CarpetIntake, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'serviceId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CapacityPerDay'
       */
      capacityPerDay: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IntakeId'
       */
      intakeId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsActive'
       */
      isActive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsicAttributionNote'
       */
      isicAttributionNote: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsicClass'
       */
      isicClass: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ServiceId'
       */
      serviceId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ServiceName'
       */
      serviceName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.ServiceRegistry';
    status: 'ACTIVE';
    titleProperty: 'serviceId';
    type: 'object';
    visibility: undefined;
  };
}

export const ServiceRegistry = {
  type: 'object',
  apiName: 'ServiceRegistry',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'serviceId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ServiceRegistry',
  },
} satisfies ServiceRegistry & { internalDoNotUseMetadata: { rid: string } } as ServiceRegistry;
