import { apiClient } from "./apiService";
import { getToken } from "./authService";
const API_URL = "http://localhost:5001/api/v1.0";

export async function registerForClass(
    scheduledClassId: string,
    sessionDate: string
) {

    const token = getToken();

    const response = await apiClient(
        `${API_URL}/class_sessions/register`,
        {
            method: "POST",

            headers: {
                "Content-Type":
                    "application/json",

                "x-access-token": token || ""
            },

            body: JSON.stringify({
                scheduled_class_id:
                    scheduledClassId,

                session_date:
                    sessionDate
            })
        }
    );

    return response.json();
}