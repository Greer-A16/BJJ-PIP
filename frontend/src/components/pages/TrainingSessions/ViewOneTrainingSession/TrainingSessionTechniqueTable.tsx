import { Button, message, Popconfirm, Space, Table } from "antd";
import { trainingSessionTechniqueColumns, type Technique } from "../../../../types/technique";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { deleteTrainingSessionTechnique } from "../../../../services/trainingSessionService";

interface Props {
    techniques: Technique[];
    sessionId: string;
    onRefresh: () => Promise<void>;
}

function TrainingSessionTechniqueTable({techniques, sessionId, onRefresh}: Props) {
    const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
    const navigate = useNavigate();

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
                selectedRowKeys.map((techniqueId) =>
                    deleteTrainingSessionTechnique(
                        sessionId,
                        String(techniqueId)
                    )
                )
            );

            message.success("Technique(s) removed from training session");

            setSelectedRowKeys([]);

            await onRefresh();

        } catch (error) {
            console.error(error);

            message.error("Failed to remove Technique(s) from training session");
        }
    };

    const handleEdit = () => {
        if (!singleSelected) return;

        navigate(`/techniques/edit/${selectedRowKeys[0]}`);
    };
    return (
        <Table<Technique>
            rowSelection={rowSelection}
            columns={trainingSessionTechniqueColumns}
            dataSource={techniques}
            rowKey="_id"
            pagination={false}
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

export default TrainingSessionTechniqueTable