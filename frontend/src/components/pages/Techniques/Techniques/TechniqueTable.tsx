import { Button, message, Popconfirm, Space, Table, } from "antd";
import { type Technique, type TechniqueTableProps } from "../../../../types/technique";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { deleteTechnique } from "../../../../services/techniqueService";

export function TechniqueTable ({
    currentPage,
    techniques,
    handleChange,
    loading,
    techniqueTableColumns,
    fetchtechnique
    }: TechniqueTableProps
) {
    const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
    
    const rowSelection = {
        selectedRowKeys,
        onChange: (newSelectedRowKeys: React.Key[]) => {
            setSelectedRowKeys(newSelectedRowKeys);
        },
    };
    const singleSelected = selectedRowKeys.length === 1;
    const anySelected = selectedRowKeys.length > 0;
    const handleDelete = async () => {
        try {
            await Promise.all(
                selectedRowKeys.map((id) =>
                    deleteTechnique(id as string)
                )
            );

            message.success("Technique(s) deleted");

            setSelectedRowKeys([]);

            await fetchtechnique();
        }
        catch (error) {
            console.error(error);

            message.error("Failed to delete Technique(s)");
        }
    };

    const handleEdit = () => {
        if (!singleSelected) return;

        navigate(`/techniques/edit/${selectedRowKeys[0]}`);
    };


    const navigate = useNavigate();
    return(
        <Table<Technique>
            rowSelection={rowSelection}
            columns={techniqueTableColumns}
            dataSource={techniques}
            rowKey="_id"
            loading={loading}
            style={{ marginTop: 24}}
            size="small"
            onChange={handleChange}
            pagination={{
                current: currentPage,
                pageSize: 10
            }}
            onRow={() => ({
                style: { fontSize: 15}
            })}
            scroll={{ x: "max-content"}}
            footer={() => (
                <Space>
                    <Button
                        type="primary"
                        onClick={() => navigate("/techniques/create")}
                    >
                        Add New Technique
                    </Button>
                    <Button
                        onClick={handleEdit}
                        disabled={!singleSelected}
                    >
                        Edit Technique
                    </Button>
                    <Popconfirm
                            title="Delete Technique(s)"
                            description={`Delete ${selectedRowKeys.length} selected technique(s)?`}
                            okText="Delete"
                            cancelText="Cancel"
                            onConfirm={handleDelete}
                        >

                        <Button
                            danger
                            disabled={!anySelected}
                        >
                            Delete Technique(s)
                        </Button>
                    </Popconfirm>
                </Space>
            )}
        />
    )
}