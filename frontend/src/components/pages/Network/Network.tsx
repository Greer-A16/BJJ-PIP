import { Background, Controls, ReactFlow } from "@xyflow/react";
import { buildNetwork } from "../../../services/networkService";
import { useEffect, useState } from "react";
import type { Node, Edge } from "@xyflow/react";
import '@xyflow/react/dist/style.css';
import NetworkInspector from "./NetworkInspector";
import type { PositionNode, SelectedItem, TechniqueEdge } from "../../../types/network";

function Network () {
    const [nodes, setNodes] = useState<PositionNode[]>([]);
    const [edges, setEdges] = useState<TechniqueEdge[]>([]);
    const [selectedItem, setSelectedItem] = useState<SelectedItem | null>(null);
    const [inspectorOpen, setInspectorOpen] = useState(false);

    const positionColours: Record<string, string> = {
        "Bottom Guard": "#1B365D",
        "Top Pin": "#1B5E20",
        "Guard Off Balance": "#800020",
        "Back Control Top": "#512B81",
        "Top Guard": "#006064",
        "Bottom Pin": "#A84300",
        "Bottom Leg Entanglement": "#880E4F",
        "Wrestling": "#5D4037",
        "Submission Position": "#4B5320",
        "Submission Hold": "#88a0e9",
        "Defending Submission": "#005F73",
        "Top Leg Entanglement": "#9B1C31",
    };

    const getPositionColour = (positionType: string): string => {
        return positionColours[positionType] ?? "#6b7280";
    }

    useEffect(() => {
        const fetchNetworkData = async () => {
            try {
                const data = await buildNetwork();

                setNodes(
                    data.nodes.map((node) => ({
                        ...node,
                        style: {
                            ...node.style,
                            fontSize: 18,
                            backgroundColor: getPositionColour(
                                node.data.position.position_type
                            ),
                            color: "#ffffff",
                            borderRadius: "8px",
                        },
                    }))
                ); 



                setEdges(data.edges);
            } catch (error) {
                console.error(error);
            } 
        };
        fetchNetworkData();
    }, []);

    const handleNodeClick = (_event: any, node: Node) => {
        setSelectedItem({
            type: "position",
            data: node,
        });

        setInspectorOpen(true);
    };
    const handleEdgeClick = (_event: any, edge: Edge) => {
        setSelectedItem({
            type: "technique",
            data: edge,
        });

        setInspectorOpen(true);
    };

    
    
    return(
        <div
            style={{
                display: "flex",
                flexDirection: "column",
                flex: 1,
                minHeight: 0,
                minWidth: 0,
                width: "100%",
                overflow: "hidden",
            }}
        >
            {/* Network Header */}
            <h1
                style={{
                    margin: 0,
                    marginBottom: 16,
                    flexShrink: 0,
                }}
            >
                Network
            </h1>
            <div
                style={{
                    display: "flex",
                    flex: 1,
                    minHeight: 0,
                    minWidth: 0,
                    overflow: "hidden",
                }}
            >
                {/* ReactFlow Graph */}
                <div
                    style={{
                        flex: 1,
                        minWidth: 0,
                        minHeight: 0,
                        position: "relative",
                    }}
                >
                    <ReactFlow
                        nodes={nodes}
                        edges={edges}
                        onNodeClick={handleNodeClick}
                        onEdgeClick={handleEdgeClick}
                        fitView
                        minZoom={0.01}
                        maxZoom={2}
                        fitViewOptions={{
                            padding: 0.1,
                            minZoom: 0.01,
                            maxZoom: 1,
                        }}
                    >
                        <Background />
                        <Controls />
                    </ReactFlow>
                </div>
                {inspectorOpen && (
                    <NetworkInspector
                        selectedItem={selectedItem}
                        onClose={() => {
                            setInspectorOpen(false);
                            setSelectedItem(null);
                        }}
                    />
                )}
            </div>
        </div>
    );
}

export default Network;

