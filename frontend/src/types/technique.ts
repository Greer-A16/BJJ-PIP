export interface Technique {
    _id: string;
    user_id: string;
    name: string;
    starting_position: string;
    ending_position: string;
    description: string;
    attire: string;
    technique_type: "Pass" | "Guard Transition" | "Guard Off Balance" | "Back Take" | "Sweep" | "Wrestle Up" | "Submission" | "Submission Escape" | "Pin Transition";
    created_at: string;
    updated_at: string;
}

export interface CreateTechnique {
    name: string;
    starting_position: string;
    ending_position: string;
    description?: string;
    attire: string;
    technique_type: "Pass" | "Guard Transition" | "Guard Off Balance" | "Back Take" | "Sweep" | "Wrestle Up" | "Submission" | "Submission Escape" | "Pin Transition";
}