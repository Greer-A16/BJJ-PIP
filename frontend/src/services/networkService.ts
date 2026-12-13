import { getLayoutedElements } from "../components/layout/GraphLayout";
import type { NetworkData, PositionNode, TechniqueEdge } from "../types/network";
import type { Position } from "../types/position";
import type { Technique } from "../types/technique";
import { getPositions } from "./positionService";
import { getTechniques } from "./techniqueService";


export async function buildNetwork(): Promise<NetworkData> {
    console.log("buildNetwork called");

    const positions = await getPositions();
    const techniques = await getTechniques();
    const usedPositionIds = new Set<string>();

    techniques.forEach((technique: Technique) => {
        usedPositionIds.add(technique.starting_position);
        usedPositionIds.add(technique.ending_position);
    });
    const nodes: PositionNode[] = positions.map((position: Position) => ({
        id: position._id,
        position: { x: 0, y: 0 },
        data: {
            label: position.name,
            position: position,
        },
    }));


    const edges: TechniqueEdge[] = techniques.map(
        (technique: Technique) => ({
            id: technique._id.toString(),
            source: technique.starting_position,
            target: technique.ending_position,
            label: technique.name,
            data: {
                technique,
            },
        })
    );
    
    console.log("Before layout");
    console.log(nodes);
    console.log(edges);
    console.log(getLayoutedElements);
    const layouted = getLayoutedElements(nodes,edges);
    
    return layouted;
}