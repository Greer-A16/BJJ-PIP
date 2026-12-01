const baseurl = import.meta.env.BASE_URL;

// User Login Information
interface LoginDetails {
    username: string;
    password: string;
}

// Returned Auhentication Token
interface LoginToken {
    access_token: string;
}

export async function login(details: LoginDetails): Promise<LoginToken> {
    const credentials = btoa(`${details.username}:${details.password}`);

    const response = await fetch(baseurl + "/v1.0/login",
        {
            method: "GET",
            headers: {
                Authorization: `Basic ${credentials}`,
            }
        }
    );

    if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || "Login Failed");
    }

    return response.json()
}