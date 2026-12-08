import { Background, Controls, ReactFlow } from "@xyflow/react";
import { buildNetwork } from "../../../services/networkService";
import { useEffect, useState } from "react";
import type { Node, Edge } from "@xyflow/react";
import '@xyflow/react/dist/style.css';
import NetworkInspector from "./NetworkInspector";
import type { SelectedItem } from "../../../types/network";

function Network () {
    const [nodes, setNodes] = useState<Node[]>([]);
    const [edges, setEdges] = useState<Edge[]>([]);
    const [selectedItem, setSelectedItem] = useState<SelectedItem | null>(null);
    const [inspectorOpen, setInspectorOpen] = useState(false);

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

