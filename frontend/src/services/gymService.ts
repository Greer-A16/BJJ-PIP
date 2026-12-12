import type { CreateGym } from "../types/gym";
import { apiClient } from "./apiService";
import { getToken } from "./authService";
const API_URL = "http://localhost:5001/api/v1.0";

export const createNewGym = async ( gymData: CreateGym) => {
    const token = getToken();
    
    const response = await apiClient(
        `${API_URL}/gym`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "x-access-token": token || ""
            },
            body: JSON.stringify(gymData)
        }
    );

    if (!response.ok) {
        throw new Error("Failed to create Gym");
    }
}

export const getUserGyms = async () => {
    const token = getToken();

    const response = await apiClient(
        `${API_URL}/gyms/me`,
        {
            method: "GET",
            headers: {
                "x-access-token": token || ""
            }
        }
    );

    if (!response.ok) {
        throw new Error("Failed to fetch gyms")
    }

    return response.json();

}

export const getOneGym = async (gym_id: any) => {
const token = getToken();

    const response = await apiClient(
        `${API_URL}/gyms/${gym_id}`,
        {
            method: "GET",
            headers: {
                "x-access-token": token || ""
            }
        }
    );

    if (!response.ok) {
        throw new Error("Failed to fetch gym")
    }

    return response.json();

}
