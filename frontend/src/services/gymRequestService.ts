import type { GymRequestForm } from "../types/gym_request";
import { apiClient } from "./apiService";
import { getToken } from "./authService";

const API_URL = "http://localhost:5001/api/v1.0";

export async function sendGymRequest(values: GymRequestForm) {
    const token = getToken();

    const response = await apiClient(
        `${API_URL}/request-gym/${values.access_code}`,
        {
            method: "POST",
            headers: {
                "x-access-token": token || ""
            }
        }
    );

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.error || "Failed to send request");
    }

    return data;
}

export async function getGymRequests() {
    const token = getToken();

    const response = await apiClient(
        `${API_URL}/show_all_gym_requests`,
        {
            headers: {
                "x-access-token": token || ""
            }
        }
    );

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.error);
    }

    return data;
}

export async function updateGymRequest(
    requestId: string,
    status: "approved" | "rejected"
) {
    const token = getToken();

    const response = await apiClient(
        `${API_URL}/gym_requests/${requestId}`,
        {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json",
                "x-access-token": token || ""
            },
            body: JSON.stringify({
                status
            })
        }
    );

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.error);
    }

    return data;
}