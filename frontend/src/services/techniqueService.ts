import { getToken } from "./authService";
import type { CreateTechniqueProps, Technique } from "../types/technique";
import { apiClient } from "./apiService";
const API_URL = "http://localhost:5001/api/v1.0";

export async function getTechniques() {
    const token = getToken();

    const response = await apiClient(`${API_URL}/techniques/me`, {
        method: 'GET',
        headers: {
            "x-access-token": token || ""
        },
    });

    if (!response.ok) {
        throw new Error("Failed to fetch techniques");
    }

    return response.json();
}

export const getTrainingSessionTechniques = async (sessionId: string): Promise<Technique[]> => {
    const token = getToken();

    const response = await apiClient(`${API_URL}/training_sessions/${sessionId}/techniques`,
        {
            method: 'GET',
            headers: {
                "x-access-token": token || "",
            },
        }
    );

    if (!response.ok) {
        throw new Error("Failed to fetch techniques for training session");
    }

    return response.json();
}

export const createTechnique = async (
    techniqueData: CreateTechniqueProps
) => {
    const token = getToken();
    
    const formData = new FormData();
    
    formData.append("name", techniqueData.name);
    formData.append("starting_position", techniqueData.starting_position);
    formData.append("ending_position", techniqueData.ending_position);
    formData.append("attire", techniqueData.attire);
    formData.append("technique_type", techniqueData.technique_type);

    if (techniqueData.description) {
        formData.append("description", techniqueData.description);
    }
    const response = await apiClient(`${API_URL}/techniques`,
        {
            method: 'POST',
            headers: {
                "x-access-token": token || ""
            },
            body: formData
        }

    );
    
    if (!response.ok) {
        throw new Error("Failed to create technique")
    }

    return await response.json();
}

export async function deleteTechnique(id: string) {
    console.log("Deleting:", id);

    const token = getToken();

    const response = await apiClient(
        `${API_URL}/techniques/${id}`,
        {
            method: "DELETE",
            headers: {
                "x-access-token": token || ""
            }
        }
    );

    if (!response.ok) {
        const error = await response.json();
        console.log(error);
        throw new Error("Failed to delete technique");
    }
}


export async function getTechnique(id: string) {
    const token = getToken();

    const response = await apiClient(
        `${API_URL}/techniques/${id}`,
        {
            method: "GET",
            headers: {
                "x-access-token": token || ""
            }
        }
    );

    if (!response.ok) {
        throw new Error("Failed to fetch technique");
    }

    return response.json();
}

export async function updateTechnique(
    id: string,
    techniqueData: CreateTechniqueProps
) {
    const token = getToken();

    const formData = new FormData();

    formData.append("name", techniqueData.name);
    formData.append("starting_position", techniqueData.starting_position);
    formData.append("ending_position", techniqueData.ending_position);
    formData.append("attire", techniqueData.attire);
    formData.append("technique_type", techniqueData.technique_type);

    if (techniqueData.description) {
        formData.append("description", techniqueData.description);
    }
    const response = await apiClient(
        `${API_URL}/techniques/${id}`,
        {
            method: "PUT",
            headers: {
                "x-access-token": token || ""
            },
            body: formData
        }
    );

    if (!response.ok) {
        throw new Error("Failed to update technique");
    }

    return response.json();
}