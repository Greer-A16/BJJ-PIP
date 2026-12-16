import { Button, message, Popconfirm, Space, Table } from "antd";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import type { PositionTableProps } from "../../../../types/position";
import { deletePosition } from "../../../../services/positionService";

export function PositionsTable({
    currentPage,
    positions,
    positionColumns,
    loading,
    handleChange,
    fetchPositions
}: PositionTableProps) {
    const navigate = useNavigate();

    const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);

    const rowSelection = {
        selectedRowKeys,
        onChange: (newSelectedRowKeys: React.Key[]) => {
            setSelectedRowKeys(newSelectedRowKeys);
        },
    };

    const singleSelected = selectedRowKeys.length === 1;
    const anySelected = selectedRowKeys.length > 0;

    const handleEdit = () => {
        if (!singleSelected) return;

        navigate(`/positions/edit/${selectedRowKeys[0]}`);
    };

    const handleDelete = async () => {
        try {
            await Promise.all(
                selectedRowKeys.map((id) =>
                    deletePosition(id as string)
                )
            );

            message.success("Position(s) deleted");

            setSelectedRowKeys([]);

            await fetchPositions();
        }
        catch (error) {
            console.error(error);

            message.error("Failed to delete position(s)");
        }
    };

    return (
        <Table
            rowSelection={rowSelection}
            columns={positionColumns}
            dataSource={positions}
            rowKey="_id"
            loading={loading}
            style={{ marginTop: 24 }}
            onChange={handleChange}
            size="small"
            pagination={{
                current: currentPage,
                pageSize: 10
            }}
            onRow={() => ({
                style: { fontSize: 15 }
            })}
            scroll={{ x: "max-content" }}
            footer={() => (
                <Space>
                    <Button
                        type="primary"
                        onClick={() => navigate("/positions/create")}
                    >
                        Add New Position
                    </Button>

                    <Button
                        onClick={handleEdit}
                        disabled={!singleSelected}
                    >
                        Edit Position
                    </Button>

                    <Popconfirm
                        title="Delete Position(s)"
                        description={`Delete ${selectedRowKeys.length} selected position(s)?`}
                        okText="Delete"
                        cancelText="Cancel"
                        onConfirm={handleDelete}
                    >
                        <Button
                            danger
                            disabled={!anySelected}
                        >
                            Delete Position(s)
                        </Button>
                    </Popconfirm>
                </Space>
            )}
        />
    );
}