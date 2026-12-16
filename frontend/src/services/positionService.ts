import type { CreatePositionRequest } from "../types/position";
import { apiClient } from "./apiService";
import { getToken } from "./authService";

const API_URL = "http://localhost:5001/api/v1.0";

export async function getPositions() {
    const token = getToken();

    const response = await apiClient(`${API_URL}/positions/me`, {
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

export async function createPosition(
    positionData: CreatePositionRequest
) {
    const token = getToken();
    const formData = new FormData();

    formData.append("name", positionData.name);
    formData.append("attire", positionData.attire);
    formData.append("position_type", positionData.position_type);
    
    if (positionData.description) {
        formData.append("description", positionData.description);
    }
    const response = await apiClient(`${API_URL}/positions`, {
        method: 'POST',
        headers: {
            "x-access-token": token || ""
        },
        body: formData
    });

    if (!response.ok) {
        throw new Error("Failed to create position")
    }

    return response.json();
}

export async function deletePosition(id: string) {
    console.log("Deleting:", id);

    const token = getToken();

    const response = await apiClient(
        `${API_URL}/positions/${id}`,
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
        throw new Error("Failed to delete position");
    }
}

export async function getPosition(id: string) {
    const token = getToken();

    const response = await apiClient(
        `${API_URL}/positions/${id}`,
        {
            method: "GET",
            headers: {
                "x-access-token": token || ""
            }
        }
    );

    if (!response.ok) {
        throw new Error("Failed to fetch position");
    }

    return response.json();
}

export async function updatePosition(
    id: string,
    positionData: CreatePositionRequest
) {
    const token = getToken();

    const formData = new FormData();

    formData.append("name", positionData.name);
    formData.append("description", positionData.description || "");
    formData.append("attire", positionData.attire);
    formData.append("position_type", positionData.position_type);

    const response = await apiClient(
        `${API_URL}/positions/${id}`,
        {
            method: "PUT",
            headers: {
                "x-access-token": token || ""
            },
            body: formData
        }
    );

    if (!response.ok) {
        throw new Error("Failed to update position");
    }

    return response.json();
}