import type { GymRequestForm } from "../types/gym_request";
import { getToken } from "./authService";

const API_URL = "http://localhost:5001/api/v1.0";

export async function sendGymRequest(values: GymRequestForm) {
    const token = getToken();

    const response = await fetch(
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