import type { MatchVideo } from "../types/match_video";
import { apiClient } from "./apiService";
import { getToken } from "./authService";

const BASE_URL = "http://localhost:5001/api/v1.0";
const token = getToken();

export const uploadMatchVideo = async (formData: FormData) => {

    const response = await apiClient(
        `${BASE_URL}/match_videos`,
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

export const getMatchVideo = async (matchId: string): Promise<MatchVideo> => {

    const response = await apiClient(
        `${BASE_URL}/matches/${matchId}/video`,
        {
            headers: {
                "x-access-token": token || ""
            },
        }
    );

    if (!response.ok) {
        throw new Error(
            "Video not found"
        );
    }

    return response.json();
};