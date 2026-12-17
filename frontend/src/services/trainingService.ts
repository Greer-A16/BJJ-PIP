import { getToken } from "./authService";
import type { CreateTrainingSessionData } from "../types/trainingSession";
import { apiClient } from "./apiService";
const API_URL = "http://localhost:5001/api/v1.0";

export async function getTrainingSessions() {
    const token = getToken();

    const response = await apiClient(`${API_URL}/training_sessions/me`, {
        method: 'GET',
        headers: {
            "x-access-token": token || ""
        },
    });

    if (!response.ok) {
        throw new Error("Failed to fetch training sessions");
    }

    return response.json();
}

export const createTrainingSession = async (
    sessionData: CreateTrainingSessionData
) => {
    const token = localStorage.getItem("token");

    const formData = new FormData();

    formData.append("session_type", sessionData.session_type);
    formData.append("session_date", sessionData.session_date);
    formData.append("duration_minutes", String(sessionData.duration_minutes));
    formData.append("attire", sessionData.attire);

    if (sessionData.notes) {
        formData.append("notes", sessionData.notes);
    }

    if (sessionData.class_session_id) {
        formData.append("class_session_id", sessionData.class_session_id);
    }

    if (sessionData.gym_id) {
        formData.append("gym_id", sessionData.gym_id);
    }

    const response = await apiClient(`${API_URL}/training_sessions`,
        {
            method: "POST",
            headers: {
                "x-access-token": token || ""
            },
            body: formData
        }
    );

    if (!response.ok) {
        throw new Error("Failed to create training session");
    }

    return await response.json();
};

export const getOneTrainingSession = async (id: string) => {
    const token = getToken();

    const response = await apiClient(`${API_URL}/training_sessions/${id}`, {
        method: 'GET',
        headers: {
            "x-access-token": token || ""
        },
    });

    if (!response.ok) {
        throw new Error("Failed to fetch training session");
    }

    return response.json();
}