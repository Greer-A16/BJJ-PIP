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