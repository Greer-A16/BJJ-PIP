import type { FormInstance, TableProps } from "antd";
import type { Position } from "./position";

type BuildTechniqueColumnsProps = {
    filteredInfo: any;
    getColumnSearchProps: (dataIndex: keyof Technique, filteredValue?: any) => any;
};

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

export interface CreateTechniqueProps {
    name: string;
    starting_position: string;
    ending_position: string;
    description?: string;
    attire: string;
    technique_type: "Pass" | "Guard Transition" | "Guard Off Balance" | "Back Take" | "Sweep" | "Wrestle Up" | "Submission" | "Submission Escape" | "Pin Transition";
}

export const trainingSessionTechniqueColumns: TableProps<Technique>["columns"] = [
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

export const techniqueColumns = ({ filteredInfo, getColumnSearchProps,}: BuildTechniqueColumnsProps): TableProps<Technique>["columns"] => [
    {
        title: "Technique",
        dataIndex: "name",
        key: "name",
        ...getColumnSearchProps("name", filteredInfo.name ?? null),
    },
    {
        title: "Type",
        dataIndex: "technique_type",
        key: "technique_type",
        filters: [
            { text: "Guard Off Balance", value: "Guard Off Balance" },
            { text: "Back Take", value: "Back Take" },
            { text: "Guard Transition", value: "Guard Transition" },
            { text: "Sweep", value: "Sweep" },
            { text: "Wrestle Up", value: "Wrestle Up" },
            { text: "Pin Transition", value: "Pin Transition" },
            { text: "Submission", value: "Submission" },
            { text: "Pin Escape", value: "Pin Escape" },
        ],
        filteredValue: filteredInfo.technique_type || null,
        onFilter: (value, record) =>
            record.technique_type.includes(value as string),
    },
    {
            title: "Attire",
            dataIndex: "attire",
            key: "attire",
            filters: [
                { text: "No-Gi", value: "No-Gi"},
                { text: "Gi", value: "Gi"},
                { text: "Mixed", value: "Mixed"}
            ],
            filteredValue: filteredInfo.attire || null,
            onFilter: (value, record) => {
                if ( value === "No-Gi") {
                    return record.attire === "No-Gi" || record.attire === "Mixed";
                }
                if ( value === "Gi") {
                    return record.attire === "Gi" || record.attire === "Mixed";
                }

                return record.attire === value;
            },
            ellipsis: true,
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
        {
            title: "Created",
            dataIndex: "created_at",
            key: "created_at",
            render: (date: string) =>
                new Date(date).toLocaleDateString("en-GB")
        },
        {
            title: "Updated",
            dataIndex: "updated_at",
            key: "updated_at",
            render: (date: string) =>
                new Date(date).toLocaleDateString("en-GB")
        }
];

export interface TechniqueFormProps {
    form: FormInstance<CreateTechniqueProps>;
    positions: Position[];
    isSubmitting: boolean;
    submitText: string;
    onSubmit: (values: CreateTechniqueProps) => Promise<void>;
}

export const ATTIRE_OPTIONS = [
    { value: "Gi", label: "Gi" },
    { value: "No-Gi", label: "No-Gi" },
    { value: "Mixed", label: "Mixed" },
];

export const TECHNIQUE_TYPE_OPTIONS = [                          
    { label: "Guard Off Balance", value: "Guard Off Balance" },
    { label: "Back Take", value: "Back Take" },
    { label: "Guard Transition", value: "Guard Transition" },
    { label: "Sweep", value: "Sweep" },
    { label: "Wrestle Up", value: "Wrestle Up" },
    { label: "Pin Transition", value: "Pin Transition" },
    { label: "Submission", value: "Submission" },
    { label: "Pin Escape", value: "Pin Escape" },                                   
]

export interface TechniqueTableProps {
    currentPage: number;
    techniques: Technique[];
    handleChange: NonNullable<TableProps<Technique>["onChange"]>;
    techniqueTableColumns: TableProps<Technique>["columns"];
    loading: boolean;
    fetchtechnique: () => Promise<void>;
}