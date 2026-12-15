import type { Match } from "../types/match";
import { apiClient } from "./apiService";
import { getToken } from "./authService";

const BASE_URL = "http://localhost:5001/api/v1.0";

const token = getToken();

export const createMatch = async (formData: FormData) => {
    const response = await apiClient(
        `${BASE_URL}/matches`,
        {
            method: "POST",
            headers: {
                "x-access-token": token || ""
            },
            body: formData,
        }
    );

    return response.json();
};

export const getMyMatches = async (): Promise<Match[]> => {
    const response = await apiClient(
        `${BASE_URL}/matches/me`,
        {
            headers: {
                "x-access-token": token || ""
            },
        }
    );

    if (!response.ok) {
        throw new Error("Failed to fetch matches");
    }

    return response.json();
};

export const getMatch = async (id: string): Promise<Match> => {

    const response = await apiClient(
        `${BASE_URL}/matches/${id}`,
        {
            headers: {
                "x-access-token": token || ""
            },
        }
    );

    if (!response.ok) {
        throw new Error("Match not found");
    }

    return response.json();
};