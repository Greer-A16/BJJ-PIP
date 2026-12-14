import { useEffect, useState } from "react";
import { getTrainingSessions } from "../../../services/trainingService";
import type { TrainingSession } from "../../../types/trainingSession";
import type { Technique } from "../../../types/technique";
import { getTrainingSessionTechniques } from "../../../services/techniqueService";
import { message } from "antd";


export function useTrainingSessions() {
   
    const [ sessions, setSessons] = useState<TrainingSession[]>([]);
    const [ techniques, setTechniques ] = useState<Record<string, Technique[]>>({});    
    const [ loading, setLoading ] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const sessions = await getTrainingSessions();
                setSessons(sessions);

                const techniqueResults = await Promise.all(
                    sessions.map(async (session: any) => ({
                        sessionId: session._id,
                        techniques: await getTrainingSessionTechniques(session._id),
                    }))
                );

                const techniqueMap: Record<string, Technique[]> = {};

                techniqueResults.forEach((result) => {
                    techniqueMap[result.sessionId] = result.techniques;
                });

                setTechniques(techniqueMap);

            } catch (error) {
                console.error(error);
                message.error("Failed to load training sessions");
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    return {
        sessions,
        techniques,
        loading
    }
}