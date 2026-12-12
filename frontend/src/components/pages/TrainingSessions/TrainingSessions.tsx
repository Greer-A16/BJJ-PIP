import { getTrainingSessions } from "../../../services/trainingService";
import { getTrainingSessionTechniques } from "../../../services/techniqueService";
import type { TrainingSession } from "../../../types/trainingSession";
import { trainingSessionTechniqueColumns, type Technique } from "../../../types/technique";
import { useEffect, useState } from "react";
import { Button, message, Table } from "antd";
import { useNavigate } from "react-router-dom";
import { LoadingScreen } from "../../layout/LoadingScreen";
import { trainingSessionColumns } from "../../../types/trainingSession";

function TrainingSessions() {

    const [sessions, setSessons] = useState<TrainingSession[]>([]);
    const [ loading, setLoading ] = useState(true);
    const [ techniques, setTechniques ] = useState<Record<string, Technique[]>>({});    
    
    const navigate = useNavigate();

    useEffect(() => {
        const fetchData = async () => {
            try {
                const sessions = await getTrainingSessions();
                setSessons(sessions);

                const techniqueResults = await Promise.all(
                    sessions.map(async (session: any) => ({
                        sessionId: session._id,
                        techniques: await getTrainingSessionTechniques(session._id),
                    }))
                );

                const techniqueMap: Record<string, Technique[]> = {};

                techniqueResults.forEach((result) => {
                    techniqueMap[result.sessionId] = result.techniques;
                });

                setTechniques(techniqueMap);

            } catch (error) {
                console.error(error);
                message.error("Failed to load training sessions");
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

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