import { Button, Table } from "antd";
import { sequenceColumns, type Sequence, type SequenceTableProps } from "../../../../types/sequence";
import { sequenceStepsColumns, type SequenceSteps } from "../../../../types/sequence_steps";
import { useNavigate } from "react-router-dom";

export function SequenceTable({sequences, loadingSequences, loadingSequenceSteps, fetchSequenceSteps, sequenceSteps}: SequenceTableProps) {

    const navigate = useNavigate();

    return(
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
    )
}