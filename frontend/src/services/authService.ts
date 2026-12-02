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
        await fetch(`${API_URL}/logout`, {
            method: "GET",
            headers: { "x-access-token": token },
        });
    } catch (error) {
        console.error("Logout request failed: ", error);
    }
}

export async function login(details: LoginDetails): Promise<LoginToken> {
    const credentials = btoa(`${details.username}:${details.password}`);

    const response = await fetch(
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