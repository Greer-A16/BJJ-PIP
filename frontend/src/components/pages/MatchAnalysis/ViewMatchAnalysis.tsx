import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import {
    Card,
    Typography,
    List,
    Button,
    Modal,
    Form,
    Input,
    InputNumber,
    Select,
    Space,
    Divider,
    message,
} from "antd";
import type { MatchAnalysis } from "../../../types/match_analysis";
import type { MatchEvent } from "../../../types/match_event";
import { getMatchAnalysis } from "../../../services/matchAnalysisService";
import { createMatchEvent, getAnalysisEvents } from "../../../services/matchEventService";

const { Title, Text } = Typography;

function ViewMatchAnalysis() {
    const { id } = useParams<{ id: string }>();

    const [analysis, setAnalysis] =
        useState<MatchAnalysis | null>(null);

    const [events, setEvents] =
        useState<MatchEvent[]>([]);

    const [eventModalOpen, setEventModalOpen] =
        useState(false);

    const [form] = Form.useForm();

    useEffect(() => {
        if (id) {
            fetchAnalysis();
            fetchEvents();
        }
    }, [id]);

    const fetchAnalysis = async () => {
        try {
            if (!id) return;

            const data =
                await getMatchAnalysis(id);

            setAnalysis(data);
        } catch (error) {
            console.error(error);

            message.error(
                "Failed to load analysis"
            );
        }
    };

    const fetchEvents = async () => {
        try {
            if (!id) return;

            const data =
                await getAnalysisEvents(id);

            setEvents(data);
        } catch (error) {
            console.error(error);

            message.error(
                "Failed to load events"
            );
        }
    };

    const handleCreateEvent = async (
        values: any
    ) => {
        try {
            if (!id) return;

            const formData = new FormData();

            formData.append(
                "analysis_id",
                id
            );

            Object.entries(values).forEach(
                ([key, value]) => {
                    if (
                        value !== undefined &&
                        value !== null
                    ) {
                        formData.append(
                            key,
                            String(value)
                        );
                    }
                }
            );

            await createMatchEvent(formData);

            message.success(
                "Event created"
            );

            form.resetFields();

            setEventModalOpen(false);

            fetchEvents();
        } catch (error) {
            console.error(error);

            message.error(
                "Failed to create event"
            );
        }
    };

    const formatTimestamp = (
        seconds: number
    ) => {
        const mins = Math.floor(
            seconds / 60
        );

        const secs = Math.floor(
            seconds % 60
        );

        return `${mins
            .toString()
            .padStart(2, "0")}:${secs
            .toString()
            .padStart(2, "0")}`;
    };

    if (!analysis) {
        return <div>Loading...</div>;
    }

    return (
        <>
            <Card>
                <Title level={2}>
                    {analysis.name}
                </Title>

                <Text>
                    {analysis.description}
                </Text>
            </Card>

            <Divider />

            <Card title="Video">
                <Text type="secondary">
                    Video player coming next...
                </Text>
            </Card>

            <Divider />

            <Card
                title="Match Events"
                extra={
                    <Button
                        type="primary"
                        onClick={() =>
                            setEventModalOpen(
                                true
                            )
                        }
                    >
                        Add Event
                    </Button>
                }
            >
                <List
                    dataSource={events}
                    locale={{
                        emptyText:
                            "No events created",
                    }}
                    renderItem={(event) => (
                        <List.Item>
                            <Card
                                style={{
                                    width:
                                        "100%",
                                }}
                            >
                                <Space
                                    direction="vertical"
                                >
                                    <Text strong>
                                        {formatTimestamp(
                                            event.timestamp_seconds
                                        )}
                                    </Text>

                                    <Text>
                                        {
                                            event.event_type
                                        }
                                    </Text>

                                    {event.annotation && (
                                        <Text>
                                            {
                                                event.annotation
                                            }
                                        </Text>
                                    )}

                                    {event.points_for !==
                                        undefined && (
                                        <Text>
                                            Points
                                            For:
                                            {" "}
                                            {
                                                event.points_for
                                            }
                                        </Text>
                                    )}

                                    {event.points_against !==
                                        undefined && (
                                        <Text>
                                            Points
                                            Against:
                                            {" "}
                                            {
                                                event.points_against
                                            }
                                        </Text>
                                    )}
                                </Space>
                            </Card>
                        </List.Item>
                    )}
                />
            </Card>

            <Modal
                open={eventModalOpen}
                title="Create Match Event"
                footer={null}
                onCancel={() =>
                    setEventModalOpen(false)
                }
            >
                <Form
                    form={form}
                    layout="vertical"
                    onFinish={
                        handleCreateEvent
                    }
                >
                    <Form.Item
                        name="timestamp_seconds"
                        label="Timestamp (seconds)"
                        rules={[
                            {
                                required: true,
                            },
                        ]}
                    >
                        <InputNumber
                            min={0}
                            style={{
                                width:
                                    "100%",
                            }}
                        />
                    </Form.Item>

                    <Form.Item
                        name="event_type"
                        label="Event Type"
                        rules={[
                            {
                                required: true,
                            },
                        ]}
                    >
                        <Select
                            options={[
                                {
                                    value:
                                        "position",
                                    label:
                                        "Position",
                                },
                                {
                                    value:
                                        "technique",
                                    label:
                                        "Technique",
                                },
                                {
                                    value:
                                        "sweep",
                                    label:
                                        "Sweep",
                                },
                                {
                                    value:
                                        "pass",
                                    label:
                                        "Pass",
                                },
                                {
                                    value:
                                        "submission_attempt",
                                    label:
                                        "Submission Attempt",
                                },
                                {
                                    value:
                                        "submission_finish",
                                    label:
                                        "Submission Finish",
                                },
                                {
                                    value:
                                        "score",
                                    label:
                                        "Score",
                                },
                                {
                                    value:
                                        "note",
                                    label:
                                        "Note",
                                },
                            ]}
                        />
                    </Form.Item>

                    <Form.Item
                        name="annotation"
                        label="Annotation"
                    >
                        <Input.TextArea
                            rows={4}
                        />
                    </Form.Item>

                    <Form.Item
                        name="points_for"
                        label="Points For"
                    >
                        <InputNumber
                            min={0}
                            style={{
                                width:
                                    "100%",
                            }}
                        />
                    </Form.Item>

                    <Form.Item
                        name="points_against"
                        label="Points Against"
                    >
                        <InputNumber
                            min={0}
                            style={{
                                width:
                                    "100%",
                            }}
                        />
                    </Form.Item>

                    <Button
                        type="primary"
                        htmlType="submit"
                        block
                    >
                        Create Event
                    </Button>
                </Form>
            </Modal>
        </>
    );
}

export default ViewMatchAnalysis;