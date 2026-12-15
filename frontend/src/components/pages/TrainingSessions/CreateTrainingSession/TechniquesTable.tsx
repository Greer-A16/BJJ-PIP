import { Button, Table } from "antd";
import type { ColumnsType } from "antd/es/table";
import type { Technique } from "../../../../types/technique";

interface TechniquesTableProps {
    techniques: Technique[];
    onAdd: () => void;
    onRemove: (id: string) => void;
}

export function TechniquesTable({
    techniques,
    onAdd,
    onRemove,
}: TechniquesTableProps) {
    const columns: ColumnsType<Technique> = [
        {
            title: "Technique",
            dataIndex: "name",
            key: "name",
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
        },
        {
            title: "Starting Position",
            dataIndex: "starting_position",
            key: "starting_position",
        },
        {
            title: "Ending Position",
            dataIndex: "ending_position",
            key: "ending_position",
        },
        {
            title: "Actions",
            key: "actions",
            render: (_value, technique) => (
                <Button
                    danger
                    onClick={() => onRemove(technique._id)}
                >
                    Remove
                </Button>
            ),
        },
    ];

    return (
        <>
            <h2 style={{ marginTop: 24 }}>Techniques</h2>

            <Table<Technique>
                columns={columns}
                dataSource={techniques}
                rowKey="_id"
                style={{ marginTop: 24 }}
                scroll={{ x: "max-content" }}
                pagination={false}
                locale={{ emptyText: "No Techniques Yet" }}
                footer={() => (
                    <Button type="primary" onClick={onAdd}>
                        Add New Technique
                    </Button>
                )}
            />
        </>
    );
}