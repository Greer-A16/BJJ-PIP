import { useState } from "react";
import { getTechniques } from "../../../services/techniqueService";
import type { Technique } from "../../../types/technique";
import type { SequenceSteps, SequenceStepTable } from "../../../types/sequence_steps";
import { useNavigate, useParams } from "react-router-dom";
import { Form } from "antd";
import { createSequenceStep } from "../../../services/sequenceStepsService";


export function useCreateSequenceSteps() {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [techniques, setTechniques] = useState<Technique[]>([]);
    const [selectedTechniqueId, setSelectedTechniqueId] = useState<string | null>(null);
    const { sequenceId} = useParams();
    const [steps, setSteps] = useState<SequenceStepTable[]>([]);
    const [stepForm] = Form.useForm();
    const navigate = useNavigate();
    const [isSubmitting, setIsSubmitting] = useState(false);


    const handleCreateSequenceStep = async (values: SequenceSteps) => {
        const selectedTechnique = techniques.find(
            t => t._id === selectedTechniqueId
        );

        if (!selectedTechnique) return;

        const newStep: SequenceStepTable = {
            _id: crypto.randomUUID(), // temporary frontend id
            sequence_id: sequenceId!,
            technique_id: selectedTechnique._id,
            name: selectedTechnique.name,
            notes: values.notes,
            step_no: steps.length + 1
        };

        setSteps(prev => [...prev, newStep]);

        stepForm.resetFields();
        setSelectedTechniqueId(null);
        setIsModalOpen(false);
    };

    const handleSaveSteps = async () => {
        try {
            for (const step of steps) {
                await createSequenceStep({
                    sequence_id: step.sequence_id,
                    technique_id: step.technique_id,
                    notes: step.notes,
                    step_no: step.step_no
                });
            }

            navigate("/sequences");
        } catch (error) {
            console.error(error);
        } finally {
            setIsSubmitting(false);
        }
    };
    const handleGetTechniques = async () => {
        try {
            const data = await getTechniques();
            setTechniques(data)
        } catch (error) {
            console.error(error);
        }
    }

    const showModal = () => {
        setIsModalOpen(true);
        handleGetTechniques();
    }

    const handleCloseModal = () => {
        setIsModalOpen(false);
    }

    return {
        showModal,
        handleCloseModal,
        isModalOpen,
        techniques,
        handleCreateSequenceStep,
        handleSaveSteps,
        isSubmitting,
        steps,
        stepForm,
        selectedTechniqueId,
        setSelectedTechniqueId
    }
}