import { getTrainingSessions } from "../../../services/trainingService";
import { getTrainingSessionTechniques } from "../../../services/techniqueService";

import type { TrainingSession } from "../../../types/trainingSession";
import type { Technique } from "../../../types/technique";
import { useEffect, useState } from "react";
import { Button, message, Table, type TableProps } from "antd";
import { useNavigate } from "react-router-dom";
import { LoadingScreen } from "../../layout/LoadingScreen";

function TrainingSessions() {

    const [sessions, setSessons] = useState<TrainingSession[]>([]);
    const [ loading, setLoading ] = useState(true);

    const [ techniques, setTechniques ] = useState<Record<string, Technique[]>>({});
    const [ loadingTechniques, setLoadingTechniques ] = useState<Record<string, boolean>>({});
    
    
    const navigate = useNavigate();
    useEffect(() => {
        const fetchSessions = async () => {
            try {
                const data = await getTrainingSessions();
                setSessons(data);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };

        fetchSessions();
    }, []);

    const fetchTechniques = async (sessionId: string) => {

        if (techniques[sessionId] !== undefined) {
            return;
        }

        setLoadingTechniques(prev => ({
            ...prev,
            [sessionId]: true
        }));

        try {
            const data = await getTrainingSessionTechniques(sessionId);

            setTechniques(prev => ({
                ...prev,
                [sessionId]: data
            }));

        } catch (error) {
            console.error(error);
            message.error("Failed to load techniques");

        } finally {
            setLoadingTechniques(prev => ({
                ...prev,
                [sessionId]: false
            }));
        }
    };

    const columns: TableProps<TrainingSession>["columns"] = [
        {
            title: "Session Type",
            dataIndex: "session_type",
            key: "session_type",
        },
        {
            title: "Date",
            dataIndex: "session_date",
            key: "session_date",
            sorter: (a, b) =>
                new Date(a.session_date).getTime() -
                new Date(b.session_date).getTime(),
            defaultSortOrder: "descend" as const,
            render: (date: string) => new Date(date).toLocaleDateString("en-GB"),
        },
        {
            title: "Duration (Minutes)",
            dataIndex: "duration_minutes",
            key: "duration_minutes",
        },
        {
            title: "Attire",
            dataIndex: "attire",
            key: "attire",
        },
        {
            title: "Notes",
            dataIndex: "notes",
            key: "notes",
        },
    ];

    const techniqueColumns: TableProps<Technique>["columns"] = [
        {
            title: "Technique",
            dataIndex: "name",
            key: "name",
        },
        {
            title: "Type",
            dataIndex: "technique_type",
            key: "technique_type",
        },
        {
            title: "Attire",
            dataIndex: "attire",
            key: "attire",
        },
        {
            title: "Description",
            dataIndex: "description",
            key: "description",
        },
        {
            title: "Starting Position",
            dataIndex: "starting_position_name",
            key: "starting_position_name",
        },
                {
            title: "Ending Position",
            dataIndex: "ending_position_name",
            key: "ending_position_name",
        },
    ];
    return (
        <>
            {loading && (
                LoadingScreen()
            )}
            {!loading && (
                <>  
                    <h1>Training Sessions</h1>

                    <Table<TrainingSession>
                        columns={columns}
                        dataSource={sessions}
                        rowKey="_id"
                        loading={loading}
                        style={{ marginTop: 24}}
                        scroll={{ x: "max-content"}}
                        expandable={{
                            expandedRowRender: (session) => (
                                <Table<Technique>
                                    columns={techniqueColumns}
                                    dataSource={techniques[session._id] || []}
                                    rowKey="_id"
                                    pagination={false}
                                    loading={loadingTechniques[session._id]}
                                    onRow={() => ({style: { fontSize: 14}})}
                                />
                            ),

                            onExpand: (expanded, session) => {
                                if (expanded) {
                                    fetchTechniques(session._id);
                                }
                            },

                            expandRowByClick: false
                        }}
                        footer={() => (
                            <Button
                                type="primary"      
                                onClick={() => navigate("/training-sessions/create")}
                            >
                                Add New Training Session
                            </Button>
                        )}
                    />
                </>
            )}
        </>
    );
}

export default TrainingSessions;