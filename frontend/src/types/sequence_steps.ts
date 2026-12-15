import type { FormInstance } from "antd";
import type { Technique } from "./technique";

export interface SequenceSteps {
    _id: string;
    userId: string;
    sequence_id: string;
    technique_id: string;
    step_no: number;
    notes?: string;
    created_at: string;
    updated_at: string;
}

export interface CreateSequenceStep {
    sequence_id: string;
    technique_id: string;
    notes?: string;
    step_no: number;
}

export interface SequenceStepTable {
    _id: string;
    sequence_id: string;
    technique_id: string;
    name: string;
    notes?: string;
    step_no: number;
}

export const sequenceStepsColumns = [
    {
        title: "Step",
        dataIndex: "step_no",
        key: "step_no",
    },
    {
        title: "Technique",
        dataIndex: "technique_name",
        key: "technique_name",
    },
    {
        title: "Notes",
        dataIndex: "notes",
        key: "notes",
    },
    {
        title: "Created",
        dataIndex: "created_at",
        key: "created_at",
        render: (date: string) => new Date(date).toLocaleDateString("en-GB"),
    },
    {
        title: "Updated",
        dataIndex: "updated_at",
        key: "updated_at",
        render: (date: string) => new Date(date).toLocaleDateString("en-GB"),
    },
];

export interface SequenceStepsFormProps {
    form: FormInstance<SequenceSteps>;
    techniques: Technique[];
    isSubmitting: boolean;
    onSubmit: (values: SequenceSteps) => Promise<void>;
    selectedTechniqueId: string | null;
    setSelectedTechniqueId: React.Dispatch<React.SetStateAction<string | null>>;
}