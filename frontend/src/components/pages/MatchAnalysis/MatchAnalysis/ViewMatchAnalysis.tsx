import { useState } from "react";
import { useParams } from "react-router-dom";
import {Card,Typography,Button,Form,Divider,message} from "antd";
import { createMatchEvent } from "../../../../services/matchEventService";
import { useRef } from "react";
import CreateEventModal from "../CreateEvent/CreateEventModal";
import MatchVideoPlayer from "./MatchVideoPlayer";
import EventTimeline from "./EventTimeline";
import { useMatchAnalysis } from "../../../hooks/MatchAnalysis/useMatchAnalysis";
const { Title, Text } = Typography;

function ViewMatchAnalysis() {
    const { id } = useParams<{ id: string }>();
    const videoRef = useRef<HTMLVideoElement | null>(null);
    const [eventModalOpen, setEventModalOpen] = useState(false);
    const [form] = Form.useForm();
    const {analysis, events, videoUrl, refreshEvents,} = useMatchAnalysis(id);

    const handleCreateEvent = async ( values: any) => {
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

            await refreshEvents
        } catch (error) {
            console.error(error);

            message.error(
                "Failed to create event"
            );
        }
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

            <MatchVideoPlayer
                videoRef={videoRef}
                videoUrl={videoUrl}
            />

            <Divider />

            <Card
                title="Match Events"
                extra={
                    <Button
                        type="primary"
                        onClick={() => {

                            form.setFieldsValue({
                                timestamp_seconds:
                                    Math.floor(
                                        videoRef.current?.currentTime || 0
                                    )
                            });

                            setEventModalOpen(true);
                        }}
                    >
                        Add Event
                    </Button>
                }
            >

            <EventTimeline 
                videoRef={videoRef} 
                events={events}                
            />
                
            </Card>

            <CreateEventModal 
                open={eventModalOpen}
                form={form}
                onCancel={() =>
                    setEventModalOpen(false)
                }
                onFinish={handleCreateEvent}
            
            />
        </>
    );
}

export default ViewMatchAnalysis;