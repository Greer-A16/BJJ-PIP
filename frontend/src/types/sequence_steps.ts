export interface SequenceSteps {
    _id: string;
    userId: string;
    sequence_id: string;
    technique_id: string;
    step_no: number;
    notes?: string;
    created_at: string;
    updated_at: string;
}

export interface CreateSequenceStep {
    sequence_id: string;
    technique_id: string;
    notes?: string;
    step_no: number;
}

export interface SequenceStepTable {
    _id: string;
    sequence_id: string;
    technique_id: string;
    name: string;
    notes?: string;
    step_no: number;
}