import { getToken } from "./authService";
import type { Technique } from "../types/technique";
const API_URL = "http://localhost:5001/api/v1.0";

export async function getTechniques() {
    const token = getToken();

    const response = await fetch(`${API_URL}/techniques/me`, {
        method: 'GET',
        headers: {
            "x-access-token": token || ""
        },
    });

    if (!response.ok) {
        throw new Error("Failed to fetch techniques");
    }

    return response.json();
}

export const getTrainingSessionTechniques = async (sessionId: string): Promise<Technique[]> => {
    const token = getToken();

    const response = await fetch(`${API_URL}/training_sessions/${sessionId}/techniques`,
        {
            method: 'GET',
            headers: {
                "x-access-token": token || "",
            },
        }
    );

    if (!response.ok) {
        throw new Error("Failed to fetch techniques for training session");
    }

    return response.json();
}