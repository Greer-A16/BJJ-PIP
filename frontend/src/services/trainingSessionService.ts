export const createTrainingSessionTechnique = async (
    data: {
        training_session_id: string;
        technique_id: string;
    }
) => {
    const token = localStorage.getItem("token");

    const response = await fetch(
        "http://127.0.0.1:5000/api/v1.0/training_session_techniques",
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "x-access-token": token ?? ""
            },
            body: JSON.stringify(data)
        }
    );

    if (!response.ok) {
        throw new Error("Failed to link technique to training session");
    }

    return response.json();
};