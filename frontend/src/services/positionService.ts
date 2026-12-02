import { getToken } from "./authService";

const API_URL = "http://localhost:5001/api/v1.0";

export async function getPositions() {
    const token = getToken();

    const response = await fetch (`${API_URL}/positions/me`, {
        method: 'GET',
        headers: {
            "x-access-token": token || ""
        },
    });

    if (!response.ok) {
        throw new Error("Failed to fetch positions");
    }

    return response.json();
}