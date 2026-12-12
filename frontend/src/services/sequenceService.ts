import type { CreateSequence } from "../types/sequence";
import { apiClient } from "./apiService";
import { getToken } from "./authService";
const API_URL = "http://localhost:5001/api/v1.0";

export async function getSequences() {
    const token = getToken()

    const response = await apiClient(`${API_URL}/sequences/me`, {
        method: 'GET',
        headers: {
            "x-access-token": token || ""
        },
    });

    if (!response.ok) {
        throw new Error("Failed to fetch sequences");
    }

    return response.json()
}

export async function createSequence(sequenceData: CreateSequence) {
    const token = getToken()
    const formData = new FormData();

    formData.append("name", sequenceData.name);

    if (sequenceData.description) {
        formData.append("description", sequenceData.description);
    }

    if (sequenceData.attire) {
        formData.append("attire", sequenceData.attire);
    }

    if (sequenceData.sequence_type) {
        formData.append("sequence_type", sequenceData.sequence_type);
    }

    const response = await apiClient(`${API_URL}/sequences`, {
        method: 'POST',
        headers: {
            "x-access-token": token || ""
        },
        body: formData
    });

    if (!response.ok) {
        throw new Error("Failed to create sequence")
    }

    return response.json();
}