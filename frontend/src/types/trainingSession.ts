import type { FormInstance, TableProps } from "antd";
import type { Dayjs } from "dayjs";
import type { Technique } from "./technique";

export interface TrainingSession {
    _id: string;
    user_id: string;
    class_session_id?: string;
    gym_id?: string;
    session_date: string;
    session_type: string;
    duration_minutes: number;
    attire: string;
    notes?: string;
    created_at: string;
    updated_at: string;
}

export interface CreateTrainingSessionData {
    session_type: string;
    session_date: string;
    duration_minutes: number;
    attire: string;
    notes?: string;
    class_session_id?: string;
    gym_id?: string;
}

export const trainingSessionColumns: TableProps<TrainingSession>["columns"] = [
    {
        title: "Session Type",
        dataIndex: "session_type",
        key: "session_type",
    },
    {
        title: "Date",
        dataIndex: "session_date",
        key: "session_date",
        sorter: (a, b) =>
            new Date(a.session_date).getTime() -
            new Date(b.session_date).getTime(),
        defaultSortOrder: "descend",
        render: (date: string) =>
            new Date(date).toLocaleDateString("en-GB"),
    },
    {
        title: "Duration (Minutes)",
        dataIndex: "duration_minutes",
        key: "duration_minutes",
    },
    {
        title: "Attire",
        dataIndex: "attire",
        key: "attire",
    },
    {
        title: "Notes",
        dataIndex: "notes",
        key: "notes",
    },
];

export interface TrainingSessionFormValues {
    session_type: string;
    attire: string;
    session_date: Dayjs;
    duration_minutes: number;
    notes?: string;
    class_session_id?: string;
    gym_id?: string;
}

export interface TrainingSessionPayload extends Omit<TrainingSessionFormValues, "session_date"> {
    session_date: string;
}

export interface TrainingSessionFormProps {
    form: FormInstance<TrainingSessionFormValues>;
    generatedName: string;
    isSubmitting: boolean;
    onSubmit: (values: TrainingSessionFormValues) => Promise<void>;
}

export interface TechniqueModalProps {
    open: boolean;
    loading: boolean;
    techniques: Technique[];
    selectedTechniqueId?: string;
    onSelect: (id: string) => void;
    onAdd: () => void;
    onClose: () => void;
}

export const SESSION_TYPE_OPTIONS = [
    { value: "Class", label: "Class" },
    { value: "Open Mat", label: "Open Mat" },
    { value: "Private", label: "Private" },
    { value: "Competition", label: "Competition" },
];

export const ATTIRE_OPTIONS = [
    { value: "Gi", label: "Gi" },
    { value: "No-Gi", label: "No-Gi" },
    { value: "Mixed", label: "Mixed" },
];