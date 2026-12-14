import { useEffect, useState } from "react";
import { getTechniques } from "../../../services/techniqueService";
import type { Technique } from "../../../types/technique";


export function useTechniques() {

    const [ techniques, setTechniques ] = useState<Technique[]>([]);
    const [ loading, setLoading ] = useState(true);
    useEffect(() => {
        const fetchTechniques = async () => {
            try {
                const data = await getTechniques();
                setTechniques(data);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        }

        fetchTechniques();
    }, [])

    return {
        techniques,
        loading
    }
}