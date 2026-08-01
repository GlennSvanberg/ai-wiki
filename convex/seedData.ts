import { COMPANIES } from "./seedParts/companies";
import { EDGES } from "./seedParts/edges";
import { HISTORICAL_ENTITIES } from "./seedParts/historical";
import { PEOPLE } from "./seedParts/people";
import {
  CONCEPTS,
  EVENTS,
  PLACES,
  PRODUCTS,
} from "./seedParts/productsConceptsEvents";
import type { ProposedEdge, ProposedEntity } from "./lib/types";

export const SEED_ENTITIES: Array<ProposedEntity> = [
  ...HISTORICAL_ENTITIES,
  ...PEOPLE,
  ...COMPANIES,
  ...PRODUCTS,
  ...CONCEPTS,
  ...EVENTS,
  ...PLACES,
];

export const SEED_EDGES: Array<ProposedEdge> = EDGES;
