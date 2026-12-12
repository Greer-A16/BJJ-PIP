import type { TableProps } from "antd";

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

export const techniqueColumns: TableProps<Technique>["columns"] = [
    {
        title: "Technique",
        dataIndex: "name",
        key: "name",
    },
    {
        title: "Type",
        dataIndex: "technique_type",
        key: "technique_type",
    },
    {
        title: "Attire",
        dataIndex: "attire",
        key: "attire",
    },
    {
        title: "Description",
        dataIndex: "description",
        key: "description",
    },
    {
        title: "Starting Position",
        dataIndex: "starting_position_name",
        key: "starting_position_name",
    },
    {
        title: "Ending Position",
        dataIndex: "ending_position_name",
        key: "ending_position_name",
    },
];