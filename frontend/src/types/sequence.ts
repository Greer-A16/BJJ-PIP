export interface Sequence {
    _id: string;
    user_id: string;
    name: string;
    attire?: string;
    description?: string;
    sequence_type?: string;
    created_at: string;
    updated_at: string;
}

export interface CreateSequence {
    name: string;
    attire?: string;
    description?: string;
    sequence_type?: string;
}