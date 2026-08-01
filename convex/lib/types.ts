import type {
  proposedEdgeValidator,
  proposedEntityValidator,
} from "./validators";
import type { Infer } from "convex/values";

export type ProposedEntity = Infer<typeof proposedEntityValidator>;
export type ProposedEdge = Infer<typeof proposedEdgeValidator>;
