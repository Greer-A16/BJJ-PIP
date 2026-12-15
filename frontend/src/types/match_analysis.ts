import type { FormInstance } from "antd";
import type { RefObject } from "react";
import type { MatchEvent } from "./match_event";

export interface MatchAnalysis {
    _id: string;
    match_id: string;
    user_id: string;
    name: string;
    description: string;
}

export interface CreateEventModalProps {
    open: boolean;
    form: FormInstance;
    onCancel: () => void;
    onFinish: (values: any) => void; 
}

export interface MatchVideoPlayerProps {
    videoRef: RefObject<HTMLVideoElement | null>;
    videoUrl: string;
}

export interface EventTimelineProps {
    videoRef: RefObject<HTMLVideoElement | null>;
    events: MatchEvent[];
}