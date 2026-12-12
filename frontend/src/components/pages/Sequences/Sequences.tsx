import { useEffect, useState } from "react";
import { getSequences } from "../../../services/sequenceService";
import { getSequenceSteps } from "../../../services/sequenceStepsService";

import { sequenceColumns, type Sequence } from "../../../types/sequence";
import { sequenceStepsColumns, type SequenceSteps } from "../../../types/sequence_steps";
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