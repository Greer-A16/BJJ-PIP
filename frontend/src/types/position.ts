export interface Position {
    _id: string;
    user_id: string;
    name: string;
    description?: string;
    attire: string;
    position_type: string;
    created_at: string;
    updated_at: string;
}

export interface CreatePosition {
    name: string;
    description?: string;
    attire: string;
    position_type: string;
}