import { getLayoutedElements } from "../components/layout/graphLayout";
import type { Position } from "../types/position";
import type { Technique } from "../types/technique";
import { getPositions } from "./positionService";
import { getTechniques } from "./techniqueService";


export async function buildNetwork() {
    console.log("buildNetwork called");

    const positions = await getPositions();
    const techniques = await getTechniques();
    const usedPositionIds = new Set<string>();

    techniques.forEach((technique: Technique) => {
        usedPositionIds.add(technique.starting_position);
        usedPositionIds.add(technique.ending_position);
    });
    const nodes = positions
    .filter((position: Position) => usedPositionIds.has(position._id.toString()))
    .map((position: Position, index: number) => ({
        id: position._id.toString(),
        data: {
            label: position.name,
            position: position
        },
        position: {
            x: (index % 5) * 300,
            y: Math.floor(index / 5) * 200
        }
    }));

    const edges = techniques.map((technique: Technique) => ({
        id: technique._id.toString(),
        source: technique.starting_position,
        target: technique.ending_position,
        label: technique.name,
        data: {
            technique: technique
        }
    }))
    console.log("Before layout");
    console.log(nodes);
    console.log(edges);
    console.log(getLayoutedElements);
    const layouted = getLayoutedElements(nodes,edges);
    return layouted;
}