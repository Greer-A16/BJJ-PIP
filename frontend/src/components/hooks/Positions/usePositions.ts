import { useEffect, useState } from "react";
import { getPositions } from "../../../services/positionService";
import type { Position } from "../../../types/position";

export function usePositions() {

    const [positions, setPositions] = useState<Position[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchPositions = async () => {
        setLoading(true);

        try {
            const data = await getPositions();
            setPositions(data);
        }
        catch (error) {
            console.error(error);
        }
        finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchPositions();
    }, []);

    return {
        positions,
        loading,
        fetchPositions
    };
}