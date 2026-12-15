import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import type { Match } from "../../../types/match";
import type { MatchAnalysis } from "../../../types/match_analysis";
import { getMatch } from "../../../services/matchService";
import { message } from "antd";
import { createMatchAnalysis, getMatchAnalyses } from "../../../services/matchAnalysisService";
import { uploadMatchVideo } from "../../../services/matchVideoService";

export function useMatch() {
    const { id } = useParams<{ id: string }>();
    const [match, setMatch] = useState<Match | null>(null);
    const [analyses, setAnalyses] = useState<MatchAnalysis[]>([]);
    const [analysisModalOpen, setAnalysisModalOpen] = useState(false);
    const [selectedFile, setSelectedFile] = useState<File | null>(null);

    useEffect(() => {
        if (id) {
            fetchMatch();
            fetchAnalyses();
        }
    }, [id]);

    const fetchMatch = async () => {
        try {
            if (!id) return;

            const data = await getMatch(id);

            setMatch(data);
        } catch (error) {
            console.error(error);
            message.error("Failed to load match");
        }
    };

    const fetchAnalyses = async () => {
        try {
            if (!id) return;

            const data = await getMatchAnalyses(id);

            setAnalyses(data);
        } catch (error) {
            console.error(error);
            message.error("Failed to load analyses");
        }
    };

    const handleCreateAnalysis = async (
            values: any
        ) => {
            try {
                if (!id) return;
    
                const formData = new FormData();
    
                formData.append("match_id", id);
                formData.append("name", values.name);
                formData.append(
                    "description",
                    values.description || ""
                );
    
                await createMatchAnalysis(formData);
    
                message.success(
                    "Analysis created"
                );
        
                setAnalysisModalOpen(false);
    
                fetchAnalyses();
            } catch (error) {
                console.error(error);
    
                message.error(
                    "Failed to create analysis"
                );
            }
        };

    const handleUpload = async () => {

        if (!selectedFile) return;

        if (!match) return;

        const formData = new FormData();

        formData.append(
            "match_id",
            match._id
        );

        formData.append(
            "video",
            selectedFile
        );

        await uploadMatchVideo(
            formData
        );

        message.success(
            "Video uploaded"
        );
    };

    return {
        match,
        analyses,
        analysisModalOpen,
        selectedFile,
        setSelectedFile,
        setAnalysisModalOpen,
        handleUpload,
        handleCreateAnalysis
    }
}