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

                setNodes(data.nodes);
                setEdges(data.edges);

            } catch (error) {
                console.error(error);
            } 
        }
        fetchNetworkData();
    }, [])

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
        <>
            <h1>Network</h1>
            <div
                style={{
                    display: "flex",
                    width: "100%",
                    height: "100%"  ,
                    marginTop: 24
                }}
            >
                <div style={{ flex: 1 }}>
                    <ReactFlow
                        nodes={nodes}
                        edges={edges}
                        onNodeClick={handleNodeClick}
                        onEdgeClick={handleEdgeClick}
                        fitView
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
        </>
    )

}

export default Network

