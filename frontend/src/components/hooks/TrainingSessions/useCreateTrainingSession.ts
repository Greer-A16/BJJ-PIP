import { Form, message } from "antd";
import { useState } from "react";

import type {
    TrainingSessionFormValues,
    TrainingSessionPayload
} from "../../../types/trainingSession";

import { generateSessionName } from "../../utils/generateSessionName";
import { createTrainingSession } from "../../../services/trainingService";
import { createTrainingSessionTechnique } from "../../../services/trainingSessionService";

import { useTrainingSessionTechniques } from "../TrainingSessionTechniques/useTrainingSessionTechniques";

export function useCreateTrainingSession() {
    const [form] = Form.useForm<TrainingSessionFormValues>();

    const [isSubmitting, setIsSubmitting] = useState(false);

    const {
        selectedTechniques,
        availableTechniques,
        selectedTechniqueId,
        setSelectedTechniqueId,
        isTechniqueModalOpen,
        isLoadingTechniques,
        openTechniqueModal,
        addTechnique,
        removeTechnique,
        closeTechniqueModal,
    } = useTrainingSessionTechniques();

    const sessionDate = Form.useWatch("session_date", form);
    const attire = Form.useWatch("attire", form);
    const sessionType = Form.useWatch("session_type", form);

    const generatedName =
        sessionDate && attire && sessionType
            ? generateSessionName(sessionDate, attire, sessionType)
            : "";

    const handleSubmit = async (values: TrainingSessionFormValues) => {
        setIsSubmitting(true);

        try {
            const payload: TrainingSessionPayload = {
                ...values,
                session_date: values.session_date.toISOString(),
                session_type: generatedName,
            };

            const newSession = await createTrainingSession(payload);

            await Promise.all(
                selectedTechniques.map((technique) =>
                    createTrainingSessionTechnique({
                        training_session_id: newSession._id,
                        technique_id: technique._id,
                    })
                )
            );

            message.success("Training session created successfully");

        } catch (error) {
            console.error("Failed to create training session:", error);
            message.error("Failed to create training session");

        } finally {
            setIsSubmitting(false);
        }
    };

    return {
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
    };
}