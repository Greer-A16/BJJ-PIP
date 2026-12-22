import { useEffect, useState } from "react";
import { Form, message } from "antd";
import { useNavigate } from "react-router-dom";
import dayjs from "dayjs";

import type { TrainingSessionFormValues } from "../../../types/trainingSession";

import {
    getTrainingSessionById,
    updateTrainingSession,
} from "../../../services/trainingSessionService";

export function useEditTrainingSession(sessionId: string | undefined) {
    const [form] = Form.useForm<TrainingSessionFormValues>();

    const navigate = useNavigate();

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        if (!sessionId) {
            setIsLoading(false);
            return;
        }

        let cancelled = false;

        const loadTrainingSession = async () => {
            setIsLoading(true);

            try {
                const session = await getTrainingSessionById(sessionId);

                if (cancelled) return;

                form.setFieldsValue({
                    session_type: session.session_type,
                    attire: session.attire,
                    session_date: dayjs(session.session_date),
                    duration_minutes: session.duration_minutes,
                    notes: session.notes,
                    class_session_id: session.class_session_id,
                    gym_id: session.gym_id,
                });

            } catch (error) {
                if (!cancelled) {
                    message.error("Failed to load training session");
                    console.error(error);
                }
            } finally {
                if (!cancelled) {
                    setIsLoading(false);
                }
            }
        };

        loadTrainingSession();

        return () => {
            cancelled = true;
        };

    }, [sessionId, form]);

    const handleSubmit = async (values: TrainingSessionFormValues) => {
        if (!sessionId) return;

        setIsSubmitting(true);

        try {
            await updateTrainingSession(sessionId, {
                ...values,
                session_date: values.session_date.toISOString(),
            });

            message.success("Training session updated successfully");

            navigate("/training-sessions");

        } catch (error) {
            message.error("Failed to update training session");
            console.error(error);

        } finally {
            setIsSubmitting(false);
        }
    };

    return {
        form,
        isSubmitting,
        isLoading,
        handleSubmit,
    };
}