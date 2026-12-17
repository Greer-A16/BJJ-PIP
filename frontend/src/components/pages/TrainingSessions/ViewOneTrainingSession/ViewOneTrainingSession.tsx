import TrainingSessionDisplay from "./TrainingSessionDisplay";
import { useGetOneTrainingSession } from "../../../hooks/TrainingSessions/useGetOneTrainingSession";
import { LoadingScreen } from "../../../layout/LoadingScreen";

function ViewOneTrainingSession() {
    const {trainingSession, loading } = useGetOneTrainingSession();
    return(
        <>
            <h1 style={{ marginBottom: 24}}>View Training Session</h1>
            {loading ? (
                LoadingScreen
            ): (
                <TrainingSessionDisplay
                    trainingSession={trainingSession}
                />
            )}
        </>
    )
}

export default ViewOneTrainingSession