export type Module =
  | "Part"
  | "Property"
  | "Assembly"
  | "Step"
  | "Interaction"
  | "Load"
  | "Mesh"
  | "Optimization"
  | "Solve"
  | "Results";
export type Command = "nodeSet" | "step" | "domain" | "load";
export type EntityType = "Node" | "Element";
export const demoNodeSetOwners = {
  part: { label: "Part-1", module: "Part" },
  instance: { label: "Bracket-1", module: "Assembly" },
} as const;
export type NodeSetOwnerId = keyof typeof demoNodeSetOwners;
export interface NodeSet {
  id: string;
  name: string;
  nodes: number[];
  /** Demo tree object ID. Omission represents a model-level set. */
  ownerId?: NodeSetOwnerId;
}
export interface AnalysisStep {
  stabilization?: "none" | "energy" | "damping";
  stabilizationValue?: string;
  adiabatic?: boolean;
  extrapolation?: string;
  matrix?: string;
  unsymmetric?: boolean;
  description?: string;
  period?: string;
  id: string;
  name: string;
  procedure: string;
  nonlinear: boolean;
  increment: "auto" | "manual";
  initial: string;
  min: string;
  max: string;
  iterations: string;
}
export interface DesignDomain {
  id: string;
  name: string;
  regionType: "shell" | "solid";
  elements: number[];
  minSize: string;
  maxSize: string;
  drawEnabled: boolean;
  drawMaxSize?: string;
  multiEnabled?: boolean;
  multiType?: "section" | "material";
  base: number[];
  direction: number[];
}
export interface LoadDraft {
  id: string;
  name: string;
  stepId: string;
  region: string;
  cf1: string;
  cf2: string;
  cf3: string;
  follow: boolean;
  csys?: string;
  distribution?: string;
  field?: string;
  amplitude?: string;
}
export interface ModelData {
  sets: NodeSet[];
  steps: AnalysisStep[];
  domains: DesignDomain[];
  loads?: LoadDraft[];
}
export interface SelectionSession {
  owner: Command;
  target: "nodes" | "elements" | "base" | "direction";
  entity: EntityType;
  ids: number[];
}
export interface WorkState {
  module: Module;
  model: string;
  step: string;
  selectedTree: string;
  models: Record<string, ModelData>;
  command: Command | null;
  editingId?: string;
  nodeSetOwnerId?: NodeSetOwnerId;
  selection: SelectionSession | null;
  selectionResult: { target: SelectionSession["target"]; ids: number[] } | null;
  logs: string[];
  notice: string;
}
export type Action =
  | { type: "module"; value: Module }
  | { type: "model"; value: string }
  | { type: "step"; value: string }
  | { type: "tree"; value: string }
  | {
      type: "open";
      command: Command;
      id?: string;
      nodeSetOwnerId?: NodeSetOwnerId;
    }
  | { type: "close" }
  | { type: "pick"; session: SelectionSession }
  | { type: "toggle"; id: number }
  | { type: "pickCancel" }
  | { type: "pickConfirm" }
  | { type: "consumeResult" }
  | { type: "addSet"; value: Omit<NodeSet, "ownerId"> }
  | { type: "addStep"; value: AnalysisStep; afterId?: string }
  | { type: "addDomain"; value: DesignDomain }
  | { type: "saveLoad"; value: LoadDraft }
  | { type: "notice"; value: string }
  | { type: "reset" };
