export interface TrainingSession {
    _id: string;
    user_id: string;
    class_session_id?: string;
    gym_id?: string;
    session_date: string;
    session_type: string;
    duration_minutes: number;
    attire: string;
    notes?: string;
    created_at: string;
    updated_at: string;
}

export interface CreateTrainingSessionData {
    session_type: string;
    session_date: string;
    duration_minutes: number;
    attire: string;
    notes?: string;
    class_session_id?: string;
    gym_id?: string;
}
