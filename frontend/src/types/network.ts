import type { Node, Edge } from "@xyflow/react";
import type { Position } from "./position";
import type { Technique } from "./technique";

export interface NetworkInspectorProps {
    selectedItem: any;
    onClose: () => void;
}

export interface SelectedItem {
    type: "position" | "technique";
    data: any;
}

export type PositionNode = Node<{
    label: string;
    position: Position
}>;

export type TechniqueEdge = Edge<{
    technique: Technique
}>;

export interface NetworkData {
    nodes: PositionNode[];
    edges: TechniqueEdge[];
}