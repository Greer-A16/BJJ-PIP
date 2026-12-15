import type { SequenceSteps } from "./sequence_steps";

export interface Sequence {
    _id: string;
    user_id: string;
    name: string;
    attire?: string;
    description?: string;
    sequence_type?: string;
    created_at: string;
    updated_at: string;
}

export interface CreateSequence {
    name: string;
    attire?: string;
    description?: string;
    sequence_type?: string;
}

export const sequenceColumns = [
    {
        title: "Name",
        dataIndex: "name",
        key: "name",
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
        title: "Sequence Type",
        dataIndex: "sequence_type",
        key: "sequence_type",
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

export interface SequenceTableProps {
    sequences: Sequence[];
    loadingSequences: boolean;
    loadingSequenceSteps: Record<string, boolean>;
    fetchSequenceSteps: (sequenceId: string) => Promise<void>;
    sequenceSteps: Record<string, SequenceSteps[]>;
}