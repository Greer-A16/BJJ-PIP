import { useEffect, useState } from "react";

import type { MatchAnalysis } from "../../../types/match_analysis";
import type { MatchEvent } from "../../../types/match_event";

import { getMatchAnalysis } from "../../../services/matchAnalysisService";
import { getAnalysisEvents } from "../../../services/matchEventService";
import { getMatchVideo } from "../../../services/matchVideoService";

export function useMatchAnalysis(id: string | undefined) {

    const [analysis, setAnalysis] = useState<MatchAnalysis | null>(null);

    const [events, setEvents] = useState<MatchEvent[]>([]);

    const [videoUrl, setVideoUrl] = useState("");

    const refreshEvents = async () => {
        if (!id) return;

        const data = await getAnalysisEvents(id);

        setEvents(data);
    };

    useEffect(() => {

        if (!id) return;

        let cancelled = false;

        const loadData = async () => {

            const [analysisData, eventsData] = await Promise.all([
                getMatchAnalysis(id),
                getAnalysisEvents(id)
            ]);

            if (cancelled) return;

            setAnalysis(analysisData);
            setEvents(eventsData);
        };

        void loadData();

        return () => {
            cancelled = true;
        };

    }, [id]);

    // Fetch match video
    useEffect(() => {

        const matchId = analysis?.match_id;

        if (!matchId) return;

        let cancelled = false;

        const loadVideo = async () => {

            try {

                const video = await getMatchVideo(matchId);

                if (cancelled) return;

                setVideoUrl(
                    `http://localhost:5001/api/v1.0/video_stream/${video._id}`
                );

            } catch {

                if (!cancelled) {
                    setVideoUrl("");
                }

            }

        };

        void loadVideo();

        return () => {
            cancelled = true;
        };

    }, [analysis?.match_id]);

    return {
        analysis,
        events,
        videoUrl,
        refreshEvents
    };
}