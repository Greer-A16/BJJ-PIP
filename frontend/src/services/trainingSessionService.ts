import { apiClient } from "./apiService";
import { getToken } from "./authService";

const API_URL = "http://localhost:5001/api/v1.0";

export const createTrainingSessionTechnique = async (
    data: {
        training_session_id: string;
        technique_id: string;
    }
) => {
    const token = localStorage.getItem("token");

    const response = await apiClient(`${API_URL}/training_session/${data.training_session_id}/technique/${data.technique_id}`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "x-access-token": token ?? ""
        },
        body: JSON.stringify(data)
    });

    if (!response.ok) {
        throw new Error("Failed to link technique to training session");
    }

    return response.json();
};

export const deleteTrainingSessionTechnique = async (
    sessionId: string,
    techniqueId: string
) => {
    const token = getToken();

    const response = await apiClient(
        `${API_URL}/training_sessions/${sessionId}/techniques/${techniqueId}`,
        {
            method: "DELETE",
            headers: {
                "x-access-token": token || ""
            }
        }
    );

    if (!response.ok) {
        throw new Error("Failed to delete Training Session Technique");
    }
};

export const getTrainingSessionById = async (sessionId: string) => {
    const token = getToken();

    const response = await apiClient(
        `${API_URL}/training_sessions/${sessionId}`,
        {
            method: "GET",
            headers: {
                "x-access-token": token || ""
            }
        }
    );

    if (!response.ok) {
        throw new Error("Failed to retrieve training session");
    }

    return response.json();
};

export const updateTrainingSession = async (
    sessionId: string,
    data: {
        session_type: string;
        attire: string;
        session_date: string;
        duration_minutes: number;
        notes?: string;
        class_session_id?: string;
        gym_id?: string;
    }
) => {
    const token = getToken();

    const response = await apiClient(
        `${API_URL}/training_sessions/${sessionId}`,
        {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                "x-access-token": token || ""
            },
            body: JSON.stringify(data)
        }
    );

    if (!response.ok) {
        throw new Error("Failed to update training session");
    }

    return response.json();
};