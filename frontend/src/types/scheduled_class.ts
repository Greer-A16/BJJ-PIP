export interface CreateScheduledClass {
    gym_id: string;
    name: string;
    description?: string;
    coach_id: string;

    start_date: string;
    end_date: string;
    start_time: string;

    duration_minutes: number;
    capacity: number;

    class_type: string;
    attire: string;

    days_of_week: number[];
}
