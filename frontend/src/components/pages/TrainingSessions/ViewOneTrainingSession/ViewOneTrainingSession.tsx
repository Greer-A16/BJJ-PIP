import TrainingSessionDisplay from "./TrainingSessionDisplay";
import { useGetOneTrainingSession } from "../../../hooks/TrainingSessions/useGetOneTrainingSession";
import { LoadingScreen } from "../../../layout/LoadingScreen";
import TrainingSessionTechniqueTable from "./TrainingSessionTechniqueTable";
import { Space } from "antd";
import { useParams } from "react-router-dom";

function ViewOneTrainingSession() {
    const {
        trainingSession,
        loading,
        techniques,
        fetchOneTrainingSession
    } = useGetOneTrainingSession();

    const { id: sessionId } = useParams<{ id: string }>();

    return (
        <>
            <h1 style={{ marginBottom: 24 }}>
                View Training Session
            </h1>

            {loading ? (
                <LoadingScreen />
            ) : (
                <>
                    <TrainingSessionDisplay
                        trainingSession={trainingSession}
                    />

                    <Space><br /></Space>

                    {sessionId && (
                        <TrainingSessionTechniqueTable
                            techniques={techniques}
                            sessionId={sessionId}
                            onRefresh={fetchOneTrainingSession}
                        />
                    )}
                </>
            )}
        </>
    );
}

export default ViewOneTrainingSession;