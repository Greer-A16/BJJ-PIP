import { Button, Col, Row } from "antd";
import { useNavigate } from "react-router-dom";
import { useCreateTrainingSession } from "../../../hooks/TrainingSessions/useCreateTrainingSession";
import { TrainingSessionForm } from "./TrainingSessionForm";
import { SessionSummary } from "./TrainingSessionSummary";
import { TechniquesTable } from "./TechniquesTable";
import { AddTechniqueModal } from "./AddTechniqueModal";
function CreateTrainingSession() {
    const navigate = useNavigate();

    const {
        form,
        generatedName,
        isSubmitting,
        selectedTechniques,
        availableTechniques,
        selectedTechniqueId,
        setSelectedTechniqueId,
        isTechniqueModalOpen,
        isLoadingTechniques,
        handleSubmit,
        openTechniqueModal,
        addTechnique,
        removeTechnique,
        closeTechniqueModal,
    } = useCreateTrainingSession();

    return (
        <>
            <Row>
                <Col span={12}>
                    <h1>Create Training Session</h1>
                </Col>
                <Col span={10} />
                <Col span={2}>
                    <Button onClick={() => navigate("/training-sessions")}>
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
                        generatedName={generatedName}
                        mode="create"
                    />
                </Col>

                <Col span={1} />

                <Col span={8}>
                    <SessionSummary generatedName={generatedName} />
                </Col>
            </Row>

            <TechniquesTable
                techniques={selectedTechniques}
                onAdd={openTechniqueModal}
                onRemove={removeTechnique}
            />

            <AddTechniqueModal
                open={isTechniqueModalOpen}
                loading={isLoadingTechniques}
                techniques={availableTechniques}
                selectedTechniqueId={selectedTechniqueId}
                onSelect={setSelectedTechniqueId}
                onAdd={addTechnique}
                onClose={closeTechniqueModal}
            />
        </>
    );
}

export default CreateTrainingSession;