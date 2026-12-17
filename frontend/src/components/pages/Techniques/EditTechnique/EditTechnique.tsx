import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import type { CreateTechniqueProps } from "../../../../types/technique";
import { getTechnique, updateTechnique } from "../../../../services/techniqueService";
import { Form, message } from "antd";
import { LoadingScreen } from "../../../layout/LoadingScreen";
import { TechniqueForm } from "../Techniques/TechniqueForm";
import { usePositions } from "../../../hooks/Positions/usePositions";

function EditTechnique() {
    const { id } = useParams();
    
    const navigate = useNavigate();

    const [loading, setLoading] = useState(true);

    const [techniqueForm] = Form.useForm<CreateTechniqueProps>();
    const [isSubmitting, setIsSubmitting] = useState(false);

    const { positions, loading: positionsLoading } = usePositions();
    
    useEffect(() => {
        loadTechnique();
    }, []);

    const loadTechnique = async () => {
        try {
            if (!id) return

            const data = await getTechnique(id);

            techniqueForm.setFieldsValue({
                name: data.name,
                starting_position: data.starting_position,
                ending_position: data.ending_position,
                description: data.description,
                attire: data.attire,
                technique_type: data.technique_type
            });
        } catch (error) {
            console.error(error)
        } finally {
            setLoading(false);
        }
    }

    const handleUpdateTechnique = async (
        values: CreateTechniqueProps
    ) => {
        setIsSubmitting(true);

        try {
            if (!id) return;

            await updateTechnique(id, values);

            message.success(
                "Technique updated"
            );

            navigate("/techniques");
        }
        catch (error) {
            console.error(error);

            message.error(
                "Failed to update technique"
            );
        }
        finally {
            setIsSubmitting(false);
        }
    };

    if (loading || positionsLoading) {
        return <LoadingScreen />;
    }
    return(
        <> 
            <h1 style={{ marginBottom:24}}> Edit Technique</h1>
            <TechniqueForm
                form={techniqueForm}
                positions={positions}
                isSubmitting={isSubmitting}
                submitText="Update Technique"
                onSubmit={handleUpdateTechnique}
            />
        </>
    )
}

export default EditTechnique;