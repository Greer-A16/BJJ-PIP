
import { Button, Col, Form, message, Row } from "antd";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createTechnique } from "../../../../services/techniqueService";
import type { CreateTechniqueProps } from "../../../../types/technique";
import { LoadingScreen } from "../../../layout/LoadingScreen";
import { usePositions } from "../../../hooks/Positions/usePositions";
import { TechniqueForm } from "../Techniques/TechniqueForm";

function CreateTechnique() {

    const [techniqueForm] = Form.useForm<CreateTechniqueProps>();
    const [isSubmitting, setIsSubmitting] = useState(false);

    const { positions, loading } = usePositions();

    const navigate = useNavigate();

    const handleCreateTechnique = async (values: CreateTechniqueProps) => {
        setIsSubmitting(true);

        try {
            await createTechnique(values);

            message.success("Technique created successfully");
            navigate("/techniques");

        } catch (error) {
            console.error(error);
            message.error("Failed to create technique");

        } finally {
            setIsSubmitting(false);
        }
    };

    if (loading) {
        return <LoadingScreen />;
    }

    return (
        <>
            <Row>
                <Col span={12}>
                    <h1>Create Technique</h1>
                </Col>

                <Col span={10}></Col>

                <Col span={2}>
                    <Button onClick={() => navigate("/techniques")}>
                        Back
                    </Button>
                </Col>
            </Row>

            <TechniqueForm
                form={techniqueForm}
                positions={positions}
                isSubmitting={isSubmitting}
                submitText="Create Technique"
                onSubmit={handleCreateTechnique}
            />
        </>
    );
}

export default CreateTechnique;
