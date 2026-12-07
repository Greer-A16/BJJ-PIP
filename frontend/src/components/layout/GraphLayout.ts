// graphLayout.ts

import dagre from "dagre"

const dagreGraph = new dagre.graphlib.Graph();

dagreGraph.setDefaultEdgeLabel(() => ({}));

const nodeWidth = 300;
const nodeHeight = 100;

export function getLayoutedElements(nodes: any[], edges: any[]) {
    console.log("getLayoutedElements called");

    dagreGraph.setGraph({
        rankdir: "TB",
        nodesep: 200,
        ranksep: 350,
        marginx: 300,
        marginy: 300,
    });

    nodes.forEach((node) => {
        dagreGraph.setNode(node.id, {
            width: nodeWidth,
            height: nodeHeight
        });
    });

    edges.forEach((edge) => {
        dagreGraph.setEdge(edge.source, edge.target);
    });

    dagre.layout(dagreGraph);
    console.log(dagreGraph.node(nodes[0].id));

    const layoutedNodes = nodes.map((node) => {
        const nodeWithPosition = dagreGraph.node(node.id);

        return {
            ...node,
            position: {
                x: nodeWithPosition.x - nodeWidth / 2,
                y: nodeWithPosition.y - nodeHeight / 2
            }
        };
    });

    return {
        nodes: layoutedNodes,
        edges
    };
}