import { useEffect, useState } from "react";
import { getSequences } from "../../../services/sequenceService";
import { getSequenceSteps } from "../../../services/sequenceStepsService";

import type { Sequence } from "../../../types/sequence";
import type { SequenceSteps } from "../../../types/sequence_steps";
import { Button, message, Table } from "antd";
import { useNavigate } from "react-router-dom";
import { LoadingScreen } from "../../layout/LoadingScreen";

function Sequences() {
    const [sequences, setSequences] = useState<Sequence[]>([]);
    const [loadingSequences, setLoadingSequences] = useState(true);

    const [ sequenceSteps, setSequenceSteps ] = useState<Record<string, SequenceSteps[]>>({});
    const [ loadingSequenceSteps, setLoadingSequenceSteps ] = useState<Record<string, boolean>>({});
    const [ loading, setLoading] = useState(true);

    const navigate = useNavigate();
    useEffect(() => {
        const fetchSequences = async () => {
            try {
                const data = await getSequences();
                setSequences(data);
            } catch (error) {
                console.error(error);
            } finally {
                setLoadingSequences(false);
                setLoading(false);
            }
        };
        fetchSequences();
    }, []);

    const fetchSequenceSteps = async (sequenceId: string) => {
        if (sequenceSteps[sequenceId] !== undefined) {
            return;
        }

        setLoadingSequenceSteps(prev => ({
            ...prev,
            [sequenceId]: true
        }));

        try {
            const data = await getSequenceSteps(sequenceId);

            console.log("Sequence ID:", sequenceId);
            console.log("Sequence Steps Response:", data);
            setSequenceSteps(prev => ({
                ...prev,
                [sequenceId]: data
            }));
        } catch (error) {
            console.error(error);
            message.error("Failed to load sequence steps");
        } finally {
            setLoadingSequenceSteps(prev => ({
                ...prev,
                [sequenceId]: false
            }));
        }
    };

    const sequenceColumns = [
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

    const sequenceStepsColumns = [
        {
            title: "Step",
            dataIndex: "step_no",
            key: "step_no",
        },
        {
            title: "Technique",
            dataIndex: "technique_name",
            key: "technique_name",
        },
        {
            title: "Notes",
            dataIndex: "notes",
            key: "notes",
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

    return (
        <>
            {loading && (
                LoadingScreen()
            )}
            {!loading && (
                <>
                    <h1>Sequences</h1>

                    <Table<Sequence>
                        columns={sequenceColumns}
                        dataSource={sequences}
                        rowKey="_id"
                        loading={loadingSequences}
                        style={{ marginTop: 24 }}
                        scroll={{ x: "max-content" }}
                        expandable={{
                            expandedRowRender: (sequence) => (
                                <Table<SequenceSteps>
                                    columns={sequenceStepsColumns}
                                    dataSource={sequenceSteps[sequence._id] || []}
                                    rowKey="_id"
                                    pagination={false}
                                    loading={loadingSequenceSteps[sequence._id]}
                                    onRow={() => ({style: { fontSize: 14}})}
                                />
                            ),

                            onExpand: (expanded, sequence) => {
                                if (expanded) {
                                    fetchSequenceSteps(sequence._id);
                                }
                            },

                            expandRowByClick: false
                        }}
                        footer={() => (
                            <Button
                                type="primary"
                                onClick={() => navigate("/sequences/create")}
                            >
                                Add Sequence
                            </Button>
                        )}
                    />
                </>
            )}
            
        </>
    )
}

export default Sequences;