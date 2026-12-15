import { useEffect, useState } from "react";
import { getMyMatches } from "../../../services/matchService";
import type { Match } from "../../../types/match";

export function useMatches() {
    const [ matches, setMatches] = useState<Match[]>([])
    const [ loading, setLoading ] = useState(true);

    useEffect(() => {
        const fetchMatches = async () => {
            try{
                const matches = await getMyMatches();
                setMatches(matches);
            } catch (error) {
                console.log(error);
            } finally {
                setLoading(false);
            }
        }
        fetchMatches();
    }, [])

    return {
        matches,
        loading
    }
}

    
