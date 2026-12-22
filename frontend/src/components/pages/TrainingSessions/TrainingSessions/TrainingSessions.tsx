import type { TrainingSession } from "../../../../types/trainingSession";
import { trainingSessionTechniqueColumns, type Technique } from "../../../../types/technique";
import { Button, Table, type TableProps } from "antd";
import { useNavigate } from "react-router-dom";
import { LoadingScreen } from "../../../layout/LoadingScreen";
import { useTrainingSessions } from "../../../hooks/TrainingSessions/useTrainingSessions";

function TrainingSessions() {

    const navigate = useNavigate();
    const {sessions, techniques, loading} = useTrainingSessions();
    const trainingSessionColumns: TableProps<TrainingSession>["columns"] = [
        {
            title: "Session Type",
            dataIndex: "session_type",
            key: "session_type",
            render: (text: string, record: TrainingSession) => (
                <Button
                    type="link"
                    onClick={() => navigate(`/training-sessions/${record._id}`)}
                >
                    {text}
                </Button>
            ),
        },
        {
            title: "Date",
            dataIndex: "session_date",
            key: "session_date",
            sorter: (a, b) =>
                new Date(a.session_date).getTime() -
                new Date(b.session_date).getTime(),
            defaultSortOrder: "descend",
            render: (date: string) =>
                new Date(date).toLocaleDateString("en-GB"),
        },
        {
            title: "Duration (Minutes)",
            dataIndex: "duration_minutes",
            key: "duration_minutes",
        },
        {
            title: "Attire",
            dataIndex: "attire",
            key: "attire",
        },
        {
            title: "Notes",
            dataIndex: "notes",
            key: "notes",
        },
        {
            title: "Actions",
            key: "actions",
            render: (_, record: TrainingSession) => (
                <Button
                    type="link"
                    onClick={() =>
                        navigate(`/training-sessions/${record._id}/edit`)
                    }
                >
                    Edit
                </Button>
            ),
        },
    ];
    return (
        <>
            {loading && (
                LoadingScreen()
            )}
            {!loading && (
                <>  
                    <h1>Training Sessions</h1>

                    <Table<TrainingSession>
                        columns={trainingSessionColumns}
                        dataSource={sessions}
                        rowKey="_id"
                        loading={loading}
                        style={{ marginTop: 24}}
                        scroll={{ x: "max-content"}}
                        expandable={{
                            expandedRowRender: (session) => (
                                <Table<Technique>
                                    columns={trainingSessionTechniqueColumns}
                                    dataSource={techniques[session._id] || []}
                                    rowKey="_id"
                                    pagination={false}
                                />
                            ),
                            expandRowByClick: false
                        }}
                        footer={() => (
                            <Button
                                type="primary"      
                                onClick={() => navigate("/training-sessions/create")}
                            >
                                Add New Training Session
                            </Button>
                        )}
                    />
                </>
            )}
        </>
    );
}

export default TrainingSessions;