import type { MatchAnalysis } from "../types/match_analysis";
import { apiClient } from "./apiService";
import { getToken } from "./authService";

const BASE_URL = "http://localhost:5001/api/v1.0";
const token = getToken();

export const createMatchAnalysis = async (formData: FormData) => {

    const response = await apiClient(
        `${BASE_URL}/match_analysis`,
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

export const getMatchAnalysis = async (id: string): Promise<MatchAnalysis> => {

    const response = await apiClient(
        `${BASE_URL}/match_analysis/${id}`,
        {
            headers: {
                "x-access-token": token || ""
            },
        }
    );

    if (!response.ok) {
        throw new Error("Analysis not found");
    }

    return response.json();
};

export const getMatchAnalyses = async (matchId: string): Promise<MatchAnalysis[]> => {

    const response = await apiClient(
        `${BASE_URL}/matches/${matchId}/analysis`,
        {
            headers: {
                "x-access-token": token || ""
            },
        }
    );

    if (!response.ok) {
        throw new Error(
            "Failed to fetch analyses"
        );
    }

    return response.json();
};