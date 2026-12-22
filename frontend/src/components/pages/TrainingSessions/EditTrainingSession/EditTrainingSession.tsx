import { Button, Col, Row, Spin } from "antd";
import { useNavigate, useParams } from "react-router-dom";

import { useEditTrainingSession } from "../../../hooks/TrainingSessions/useEditTrainingSession";
import { TrainingSessionForm } from "../CreateTrainingSession/TrainingSessionForm";

function EditTrainingSession() {
    const navigate = useNavigate();
    const { id: sessionId } = useParams<{ id: string }>();

    const {
        form,
        isSubmitting,
        isLoading,
        handleSubmit,
    } = useEditTrainingSession(sessionId);

    if (isLoading) {
        return <Spin size="large" />;
    }

    return (
        <>
            <Row>
                <Col span={12}>
                    <h1>Edit Training Session</h1>
                </Col>

                <Col span={10} />

                <Col span={2}>
                    <Button
                        onClick={() => navigate("/training-sessions")}
                    >
                        Back
                    </Button>
                </Col>
            </Row>

            <Row style={{ marginTop: 24 }}>
                <Col span={15}>
                    <TrainingSessionForm
                        form={form}
                        isSubmitting={isSubmitting}
                        onSubmit={handleSubmit}
                        mode="edit"
                    />
                </Col>
            </Row>
        </>
    );
}

export default EditTrainingSession;