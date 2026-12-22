import { useState } from "react";
import { message } from "antd";

import type { Technique } from "../../../types/technique";
import { getTechniques } from "../../../services/techniqueService";

export function useTrainingSessionTechniques() {
    const [selectedTechniques, setSelectedTechniques] = useState<Technique[]>([]);
    const [availableTechniques, setAvailableTechniques] = useState<Technique[]>([]);
    const [selectedTechniqueId, setSelectedTechniqueId] = useState<string>();

    const [isTechniqueModalOpen, setIsTechniqueModalOpen] = useState(false);
    const [isLoadingTechniques, setIsLoadingTechniques] = useState(false);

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
        selectedTechniques,
        setSelectedTechniques,
        availableTechniques,
        selectedTechniqueId,
        setSelectedTechniqueId,
        isTechniqueModalOpen,
        isLoadingTechniques,
        openTechniqueModal,
        addTechnique,
        removeTechnique,
        closeTechniqueModal,
    };
}