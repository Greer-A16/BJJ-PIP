import type { TrainingSession } from "../../../../types/trainingSession";
import { trainingSessionTechniqueColumns, type Technique } from "../../../../types/technique";
import { Button, Table } from "antd";
import { useNavigate } from "react-router-dom";
import { LoadingScreen } from "../../../layout/LoadingScreen";
import { trainingSessionColumns } from "../../../../types/trainingSession";
import { useTrainingSessions } from "../../../hooks/TrainingSessions/useTrainingSessions";

function TrainingSessions() {

    const navigate = useNavigate();
    const {sessions, techniques, loading} = useTrainingSessions();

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