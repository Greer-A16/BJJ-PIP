import { useEffect, useState } from "react";
import { getSequences } from "../../../services/sequenceService";
import type { Sequence } from "../../../types/sequence";
import type { SequenceSteps } from "../../../types/sequence_steps";
import { getSequenceSteps } from "../../../services/sequenceStepsService";
import { message } from "antd";

    
export function useSequences() {
    const [sequences, setSequences] = useState<Sequence[]>([]);
    const [loadingSequences, setLoadingSequences] = useState(true);
    const [ loadingSequenceSteps, setLoadingSequenceSteps ] = useState<Record<string, boolean>>({});
    const [ loading, setLoading] = useState(true);
    const [ sequenceSteps, setSequenceSteps ] = useState<Record<string, SequenceSteps[]>>({});

    useEffect(() => {
        const fetchSequences = async () => {
            try {
                const data = await getSequences();
                setSequences(data);
            } catch (error) {
                console.error(error);
            } finally {
                setLoadingSequences(false);
                setLoading(false);
            }
        };

        
        fetchSequences();
    }, []);

    const fetchSequenceSteps = async (sequenceId: string) => {
        if (sequenceSteps[sequenceId] !== undefined) {
            return;
        }

        setLoadingSequenceSteps(prev => ({
            ...prev,
            [sequenceId]: true
        }));

        try {
            const data = await getSequenceSteps(sequenceId);

            console.log("Sequence ID:", sequenceId);
            console.log("Sequence Steps Response:", data);
            setSequenceSteps(prev => ({
                ...prev,
                [sequenceId]: data
            }));
        } catch (error) {
            console.error(error);
            message.error("Failed to load sequence steps");
        } finally {
            setLoadingSequenceSteps(prev => ({
                ...prev,
                [sequenceId]: false
            }));
        }
    };

    return{
        sequences,
        loadingSequences,
        loadingSequenceSteps,
        loading,
        sequenceSteps,
        fetchSequenceSteps
    }
}