import { Form, message } from "antd";
import { useState } from "react";
import type { TrainingSessionFormValues, TrainingSessionPayload } from "../../../types/trainingSession";
import type { Technique } from "../../../types/technique";
import { generateSessionName } from "../../utils/generateSessionName";
import { createTrainingSession } from "../../../services/trainingService";
import { createTrainingSessionTechnique } from "../../../services/trainingSessionService";
import { getTechniques } from "../../../services/techniqueService";


export function useCreateTrainingSession() {
    const [form] = Form.useForm<TrainingSessionFormValues>();

    const [selectedTechniques, setSelectedTechniques] = useState<Technique[]>([]);
    const [availableTechniques, setAvailableTechniques] = useState<Technique[]>([]);
    const [selectedTechniqueId, setSelectedTechniqueId] = useState<string>();

    const [isTechniqueModalOpen, setIsTechniqueModalOpen] = useState(false);
    const [isLoadingTechniques, setIsLoadingTechniques] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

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

    const openTechniqueModal = async () => {
        setIsTechniqueModalOpen(true);

        if (availableTechniques.length > 0) return;

        setIsLoadingTechniques(true);

        try {
            setAvailableTechniques(await getTechniques());
        } catch (error) {
            console.error("Failed to fetch techniques:", error);
            message.error("Failed to load techniques");
        } finally {
            setIsLoadingTechniques(false);
        }
    };

    const addTechnique = () => {
        if (!selectedTechniqueId) return;

        const technique = availableTechniques.find(
            (item) => item._id === selectedTechniqueId
        );

        if (!technique) return;

        if (selectedTechniques.some((item) => item._id === technique._id)) {
            message.warning("Technique already added");
            return;
        }

        setSelectedTechniques((current) => [...current, technique]);
        setSelectedTechniqueId(undefined);
        setIsTechniqueModalOpen(false);
    };

    const removeTechnique = (id: string) => {
        setSelectedTechniques((current) =>
            current.filter((item) => item._id !== id)
        );
    };

    const closeTechniqueModal = () => {
        setIsTechniqueModalOpen(false);
        setSelectedTechniqueId(undefined);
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