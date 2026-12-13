
import type { MatchEvent } from "../types/match_event";
import { apiClient } from "./apiService";
import { getToken } from "./authService";

const BASE_URL = "http://localhost:5001/api/v1.0";

const token = getToken();



export const createMatchEvent = async (formData: FormData) => {

    const response = await apiClient(
        `${BASE_URL}/match_events`,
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

export const getAnalysisEvents = async (
    analysisId: string
): Promise<MatchEvent[]> => {

    const response = await apiClient(
        `${BASE_URL}/match_analysis/${analysisId}/events`,
        {
            headers: {
                "x-access-token": token || ""
            },
        }
    );

    if (!response.ok) {
        throw new Error(
            "Failed to fetch events"
        );
    }

    return response.json();
};

export const getMatchEvent = async (
    id: string
): Promise<MatchEvent> => {

    const response = await apiClient(
        `${BASE_URL}/match_events/${id}`,
        {
            headers: {
                "x-access-token": token || ""
            },
        }
    );

    if (!response.ok) {
        throw new Error(
            "Event not found"
        );
    }

    return response.json();
};
