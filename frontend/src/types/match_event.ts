export interface MatchEvent {
    _id: string;
    analysis_id: string;
    user_id: string;
    timestamp_seconds: number;
    event_type: string;
    technique_id?: string;
    position_id?: string;
    competitor?: string;
    points_for?: number;
    points_against?: number;
    annotation?: string;
}