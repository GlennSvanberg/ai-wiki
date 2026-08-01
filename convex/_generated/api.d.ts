/* eslint-disable */
/**
 * Generated `api` utility.
 *
 * THIS CODE IS AUTOMATICALLY GENERATED.
 *
 * To regenerate, run `npx convex dev`.
 * @module
 */

import type * as edges from "../edges.js";
import type * as entities from "../entities.js";
import type * as graph from "../graph.js";
import type * as ingest from "../ingest.js";
import type * as ingestActions from "../ingestActions.js";
import type * as labels from "../labels.js";
import type * as lib_ingestValidate from "../lib/ingestValidate.js";
import type * as lib_merge from "../lib/merge.js";
import type * as lib_types from "../lib/types.js";
import type * as lib_validators from "../lib/validators.js";
import type * as lib_wikiStyle from "../lib/wikiStyle.js";
import type * as seed from "../seed.js";
import type * as seedData from "../seedData.js";
import type * as seedParts_companies from "../seedParts/companies.js";
import type * as seedParts_edges from "../seedParts/edges.js";
import type * as seedParts_historical from "../seedParts/historical.js";
import type * as seedParts_people from "../seedParts/people.js";
import type * as seedParts_productsConceptsEvents from "../seedParts/productsConceptsEvents.js";

import type {
  ApiFromModules,
  FilterApi,
  FunctionReference,
} from "convex/server";

declare const fullApi: ApiFromModules<{
  edges: typeof edges;
  entities: typeof entities;
  graph: typeof graph;
  ingest: typeof ingest;
  ingestActions: typeof ingestActions;
  labels: typeof labels;
  "lib/ingestValidate": typeof lib_ingestValidate;
  "lib/merge": typeof lib_merge;
  "lib/types": typeof lib_types;
  "lib/validators": typeof lib_validators;
  "lib/wikiStyle": typeof lib_wikiStyle;
  seed: typeof seed;
  seedData: typeof seedData;
  "seedParts/companies": typeof seedParts_companies;
  "seedParts/edges": typeof seedParts_edges;
  "seedParts/historical": typeof seedParts_historical;
  "seedParts/people": typeof seedParts_people;
  "seedParts/productsConceptsEvents": typeof seedParts_productsConceptsEvents;
}>;

/**
 * A utility for referencing Convex functions in your app's public API.
 *
 * Usage:
 * ```js
 * const myFunctionReference = api.myModule.myFunction;
 * ```
 */
export declare const api: FilterApi<
  typeof fullApi,
  FunctionReference<any, "public">
>;

/**
 * A utility for referencing Convex functions in your app's internal API.
 *
 * Usage:
 * ```js
 * const myFunctionReference = internal.myModule.myFunction;
 * ```
 */
export declare const internal: FilterApi<
  typeof fullApi,
  FunctionReference<any, "internal">
>;

export declare const components: {};
