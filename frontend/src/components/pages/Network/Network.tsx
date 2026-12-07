import { Background, Controls, ReactFlow } from "@xyflow/react";
import { buildNetwork } from "../../../services/networkService";
import { useEffect, useState } from "react";
import type { Node, Edge } from "@xyflow/react";
import '@xyflow/react/dist/style.css';
function Network () {

    const [nodes, setNodes] = useState<Node[]>([]);
    const [edges, setEdges] = useState<Edge[]>([]);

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

    return(
        <>
            <div style={{ width: "100%", height: "100vh"}}>
                <ReactFlow 
                    nodes={nodes}
                    edges={edges}
                    fitView
                >

                    <Background />
                    <Controls />
                </ReactFlow>
                    

            </div>
        </>
    )

}

export default Network

