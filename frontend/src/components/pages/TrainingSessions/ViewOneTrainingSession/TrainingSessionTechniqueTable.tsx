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