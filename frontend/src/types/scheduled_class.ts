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

export interface CalendarClass {
    scheduled_class_id: string;
    name: string;
    description: string;
    start_time: string;
    duration_minutes: number;
    coach_id: string;
    capacity: number;
    class_type: string;
    attire: string;
}

export interface CalendarResponse {
    [date: string]: CalendarClass[];
}

export interface ScheduledClassInstance {
    scheduled_class_id: string;
    session_date: string;
    name: string;
    description: string;
    coach_id: string;
    start_time: string;
    duration_minutes: number;
    capacity: number;
    class_type: string;
    attire: string;
}