import type { CreateAccountDetails, CreateAccountResponse } from "../types/users";
import { apiClient } from "./apiService";

// User Login Information
interface LoginDetails {
    username: string;
    password: string;
}

// Returned Auhentication Token
interface LoginToken {
    token: string;
}

const API_URL = "http://localhost:5001/api/v1.0";

export function getToken(): string | null {
    return localStorage.getItem("token");
}

export function clearSession(): void {
    localStorage.removeItem("token");
}

export async function logout(): Promise<void> {
    const token = getToken();
    clearSession();
    if (!token) return;
    try {
        await apiClient(`${API_URL}/logout`, {
            method: "GET",
            headers: { "x-access-token": token },
        });
    } catch (error) {
        console.error("Logout request failed: ", error);
    }
}

export async function login(details: LoginDetails): Promise<LoginToken> {
    const credentials = btoa(`${details.username}:${details.password}`);

    const response = await apiClient(
        "http://localhost:5001/api/v1.0/login",
        {
            method: "GET",
            headers: {
                Authorization: `Basic ${credentials}`,
            },
        }
    );
    console.log("Status:", response.status);
    console.log("Content-Type:", response.headers.get("content-type"));
    const responseText = await response.text();
    console.log("Response from Flask:", responseText);

    if (!response.ok) {
        throw new Error(`Login failed: ${response.status}`);
    }

    return JSON.parse(responseText);
}

export async function createAccount(
    details: CreateAccountDetails
): Promise<CreateAccountResponse> {

    const formData = new FormData();

    formData.append("email", details.email);
    formData.append("username", details.username);
    formData.append("password_hash", details.password_hash);
    formData.append("first_name", details.first_name);
    formData.append("last_name", details.last_name);
    formData.append("dob", details.dob);
    formData.append("belt_rank", details.belt_rank);
    formData.append("stripe_no", details.stripe_no.toString());

    const response = await apiClient(
        `${API_URL}/create_account`,
        {
            method: "POST",
            body: formData
        }
    );

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.error || "Account creation failed");
    }

    return data;
}

export function getUserId() {

    const token = getToken();

    if (!token) {
        return null;
    }

    try {

        const payload = JSON.parse(
            atob(token.split(".")[1])
        );

        return payload.user_id;

    } catch (error) {

        console.error(
            "Unable to decode token",
            error
        );

        return null;

    }

}

export const validateUser = async (): Promise<boolean> => {
    try {
        const response = await apiClient(
            "http://localhost:5000/api/v1.0/validate-token"
        );

        return response.ok;
    }
    catch {
        return false;
    }
}