import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import type { TrainingSession } from "../../../types/trainingSession";
import { getOneTrainingSession } from "../../../services/trainingService";
import { message } from "antd";
import { getTrainingSessionTechniques } from "../../../services/techniqueService";
import type { Technique } from "../../../types/technique";

export function useGetOneTrainingSession() {
    const { id } = useParams<{ id: string }>();

    const [trainingSession, setTrainingSession] =
        useState<TrainingSession | null>(null);

    const [techniques, setTechniques] = useState<Technique[]>([]);
    const [loading, setLoading] = useState(true);
    const fetchOneTrainingSession = async () => {
        if (!id) {
            setTrainingSession(null);
            setTechniques([]);
            setLoading(false);
            return;
        }

        setLoading(true);
        setTrainingSession(null);
        setTechniques([]);

        try {
            console.log("Fetching training session:", id);

            const [sessionData, techniquesData] = await Promise.all([
                getOneTrainingSession(id),
                getTrainingSessionTechniques(id)
            ]);

            console.log("Session data:", sessionData);
            console.log("Techniques data:", techniquesData);

            setTrainingSession(sessionData);
            setTechniques(techniquesData);

        } catch (error) {
            console.error("Error fetching training session:", error);
            message.error("Failed to load Training Session");
        } finally {
            setLoading(false);
        }
    };
    useEffect(() => {
        fetchOneTrainingSession();
    }, [id]);

    return {
        trainingSession,
        techniques,
        loading,
        fetchOneTrainingSession
    };
}