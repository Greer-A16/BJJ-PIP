import type { TableProps } from "antd";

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