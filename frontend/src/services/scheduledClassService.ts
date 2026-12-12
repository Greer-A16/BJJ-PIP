import { getToken } from "./authService";
import type { CreateScheduledClass } from "../types/scheduled_class";
import { apiClient } from "./apiService";

const API_URL = "http://localhost:5001/api/v1.0";

export async function createScheduledClass(classData: CreateScheduledClass) {
    const token = getToken();

    const formData = new FormData();

    formData.append("gym_id", classData.gym_id);
    formData.append("name", classData.name);
    formData.append("coach_id", classData.coach_id);
    formData.append("start_date", classData.start_date);
    formData.append("end_date", classData.end_date);
    formData.append("start_time", classData.start_time);
    formData.append("class_type", classData.class_type);
    formData.append("attire", classData.attire);
    formData.append(
        "duration_minutes",
        classData.duration_minutes.toString()
    );
    formData.append(
        "capacity",
        classData.capacity.toString()
    );

    if (classData.description) {
        formData.append(
            "description",
            classData.description
        );
    }

    classData.days_of_week.forEach(day => {
        formData.append(
            "days_of_week",
            day.toString()
        );
    });

    const response = await apiClient(
        `${API_URL}/scheduled_classes`,
        {
            method: "POST",
            headers: {
                "x-access-token": token || ""
            },
            body: formData
        }
    );

    if (!response.ok) {
        throw new Error(
            "Failed to create scheduled class"
        );
    }

    return response.json();
}

export async function getScheduledClasses(gym_id: string, year: number, month: number) {
    const token = getToken();
    const response = await apiClient(
        `${API_URL}/gym/${gym_id}/scheduled_classes?year=${year}&month=${month}`,
        {
            method: "GET",
            headers: {
                "x-access-token": token || ""
            }
        }
    );

    if (!response.ok) {
        throw new Error(
            "Failed to load calendar classes"
        );
    }

    return response.json();
}

export async function getScheduledClassInstance(
    scheduledClassId: string,
    sessionDate: string
) {

    const response = await apiClient(
        `${API_URL}/scheduled_classes/${scheduledClassId}/instance?date=${sessionDate}`
    );

    if (!response.ok) {
        throw new Error(
            "Failed to load class"
        );
    }

    return response.json();
}