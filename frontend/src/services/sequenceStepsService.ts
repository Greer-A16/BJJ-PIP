import type { CreateSequenceStep, SequenceSteps } from "../types/sequence_steps";
import { apiClient } from "./apiService";
import { getToken } from "./authService";
const API_URL = "http://localhost:5001/api/v1.0";

export const getSequenceSteps = async (sequence_id: string): Promise<SequenceSteps[]> => {
    const token = getToken();

    const response = await apiClient(`${API_URL}/sequence/${sequence_id}/steps`, {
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

export const createSequenceStep = async (
    stepData: CreateSequenceStep
) => {
    const token = getToken();
    const sequenceId = stepData.sequence_id
    
    const response = await apiClient(
        `${API_URL}/sequence_step/${sequenceId}`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "x-access-token": token || ""
            },
            body: JSON.stringify(stepData)
        }
    );

    if (!response.ok) {
        throw new Error("Failed to create sequence step");
    }

    return await response.json();
};

export const getAllUserSequenceSteps = async () => {
    const token = getToken();

    const response = await apiClient(`${API_URL}/sequence_steps`, {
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