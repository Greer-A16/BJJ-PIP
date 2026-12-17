import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import type { TrainingSession } from "../../../types/trainingSession";
import { getOneTrainingSession } from "../../../services/trainingService";
import { message } from "antd";

export function useGetOneTrainingSession() {
    const { id } = useParams<{ id: string }>();

    const [trainingSession, setTrainingSession] = useState<TrainingSession>({} as TrainingSession);

    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchOneTrainingSession = async () => {
            if (!id) {
                setTrainingSession(null);
                setLoading(false);
                return;
            }

            setLoading(true);
            setTrainingSession(null);

            try {
                const data = await getOneTrainingSession(id);
                setTrainingSession(data);
            } catch (error) {
                console.error(error);
                message.error("Failed to load Training Session");
            } finally {
                setLoading(false);
            }
        };

        fetchOneTrainingSession();
    }, [id]);

    return {
        trainingSession,
        loading
    };
}
