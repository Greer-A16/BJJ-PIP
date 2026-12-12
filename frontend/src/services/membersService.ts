import { apiClient } from "./apiService";
import { getToken } from "./authService"
const API_URL = "http://localhost:5001/api/v1.0";


export const getGymMembers = async ( gym_id: any) => {
    const token = getToken()

    const response = await apiClient(
        `${API_URL}/gyms/members/${gym_id}`,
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

export async function getMyGymInfo(gymId: string) {
    const token = getToken();

    const response = await apiClient(
        `${API_URL}/gym/${gymId}/member/me`,
        {
            method: "GET",
            headers: {
                "x-access-token": token || ""
            }
        }
    );

    if (!response.ok) {
        throw new Error(
            "Failed to fetch membership"
        );
    }

    return response.json();
}

