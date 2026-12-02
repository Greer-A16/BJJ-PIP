import { getToken } from "./authService";

const API_URL = "http://localhost:5001/api/v1.0";

export async function getTrainingSessions() {
    const token = getToken();

    const response = await fetch(`${API_URL}/training_sessions/me`, {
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