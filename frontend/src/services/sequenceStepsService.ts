import type { SequenceSteps } from "../types/sequence_steps";
import { getToken } from "./authService";
const API_URL = "http://localhost:5001/api/v1.0";

export const getSequenceSteps = async (sequence_id: string): Promise<SequenceSteps[]> => {
    const token = getToken();

    const response = await fetch(`${API_URL}/sequence/${sequence_id}/steps`, {
        method: 'GET',
        headers: {
            "x-access-token": token || ""
        },
    });

    if (!response.ok) {
        throw new Error("Failed to fetch sequence steps");
    }

    return response.json();
}