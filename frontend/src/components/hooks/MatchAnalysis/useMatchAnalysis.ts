import { useEffect, useState } from "react";

import type { MatchAnalysis } from "../../../types/match_analysis";
import type { MatchEvent } from "../../../types/match_event";

import { getMatchAnalysis } from "../../../services/matchAnalysisService";
import { getAnalysisEvents } from "../../../services/matchEventService";
import { getMatchVideo } from "../../../services/matchVideoService";

export function useMatchAnalysis(
    id: string | undefined
) {
    const [analysis, setAnalysis] =
        useState<MatchAnalysis | null>(null);

    const [events, setEvents] =
        useState<MatchEvent[]>([]);

    const [videoUrl, setVideoUrl] =
        useState("");

    const fetchAnalysis = async () => {
        if (!id) return;

        const data =
            await getMatchAnalysis(id);

        setAnalysis(data);
    };

    const refreshEvents = async () => {
        if (!id) return;

        const data =
            await getAnalysisEvents(id);

        setEvents(data);
    };

    const fetchVideo = async (
        matchId: string
    ) => {
        try {

            const video =
                await getMatchVideo(
                    matchId
                );

            setVideoUrl(
                `http://localhost:5001/api/v1.0/video_stream/${video._id}`
            );

        } catch {
            setVideoUrl("");
        }
    };

    useEffect(() => {

        fetchAnalysis();
        refreshEvents();

    }, [id]);

    useEffect(() => {

        if (
            analysis?.match_id
        ) {

            fetchVideo(
                analysis.match_id
            );
        }

    }, [analysis?.match_id]);

    return {
        analysis,
        events,
        videoUrl,
        refreshEvents,
    };
}