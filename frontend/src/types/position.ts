import type { TableProps } from "antd";

export interface Position {
    _id: string;
    user_id: string;
    name: string;
    description?: string;
    attire: string;
    position_type: string;
    created_at: string;
    updated_at: string;
}

export interface CreatePositionRequest {
    name: string;
    description?: string;
    attire: string;
    position_type: string;
}

type ColumnSearchProps = (
    dataIndex: keyof Position,
    filteredValue: React.Key[] | null
) => object;

type OnChange = NonNullable<TableProps<Position>["onChange"]>;
type Filters = Parameters<OnChange>[1];

export const getPositionColumns = (
    filteredInfo: Filters,
    getColumnSearchProps: ColumnSearchProps
): TableProps<Position>["columns"] => {

    return [
        {
            title: "Name",
            dataIndex: "name",
            key: "name",
            ...getColumnSearchProps(
                "name",
                filteredInfo.name?.filter(
                    (value): value is React.Key =>
                        typeof value === "string" ||
                        typeof value === "number"
                ) ?? null
            )
        },
        {
            title: "Description",
            dataIndex: "description",
            key: "description",
        },
        {
            title: "Attire",
            dataIndex: "attire",
            key: "attire",
            filters: [
                { text: "No-Gi", value: "No-Gi" },
                { text: "Gi", value: "Gi" },
                { text: "Mixed", value: "Mixed" }
            ],
            filteredValue: filteredInfo.attire || null,
            onFilter: (value, record) => {
                if (value === "No-Gi") {
                    return record.attire === "No-Gi" ||
                           record.attire === "Mixed";
                }

                if (value === "Gi") {
                    return record.attire === "Gi" ||
                           record.attire === "Mixed";
                }

                return record.attire === value;
            },
            ellipsis: true,
        },
        {
            title: "Type",
            dataIndex: "position_type",
            key: "position_type",
            filters: [
                { text: "Bottom Guard", value: "Bottom Guard" },
                { text: "Back Control Top", value: "Back Control Top" },
                { text: "Top Pin", value: "Top Pin" },
                { text: "Guard Off Balance", value: "Guard Off Balance" },
                { text: "Bottom Leg Entanglement", value: "Bottom Leg Entanglement" },
                { text: "Wrestling", value: "Wrestling" },
                { text: "Submission Position", value: "Submission Position" },
                { text: "Submission Hold", value: "Submission Hold" },
                { text: "Bottom Pin", value: "Bottom Pin" },
                { text: "Defending Submission", value: "Defending Submission" },
                { text: "Top Leg Entanglement", value: "Top Leg Entanglement" },
                { text: "Back Take", value: "Back Take" },
                { text: "Top Guard", value: "Top Guard" },
            ],
            filteredValue: filteredInfo.position_type || null,
            onFilter: (value, record) =>
                record.position_type.includes(value as string),
            ellipsis: true,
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
        },
    ];
};

export interface PositionTableProps {
    currentPage: number;
    positions: Position[];
    loading: boolean;
    handleChange: NonNullable<TableProps<Position>["onChange"]>;
    positionColumns: TableProps<Position>["columns"];
    fetchPositions: () => Promise<void>;

}