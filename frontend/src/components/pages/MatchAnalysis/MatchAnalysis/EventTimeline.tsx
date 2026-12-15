import { Timeline } from "antd";
import type { EventTimelineProps } from "../../../../types/match_analysis";

function EventTimeline({events, videoRef}: EventTimelineProps) {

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
    
    return(
        <Timeline
            items={events.map(event => ({
                children: (
                    <div
                        onClick={() => {

                            if (videoRef.current) {

                                videoRef.current.currentTime =
                                    event.timestamp_seconds;

                                videoRef.current.play();
                            }
                        }}
                        style={{
                            cursor: "pointer"
                        }}
                    >
                        <strong>
                            {formatTimestamp(
                                event.timestamp_seconds
                            )}
                        </strong>

                        <div>
                            {event.event_type}
                        </div>

                        {event.annotation && (
                            <div>
                                {event.annotation}
                            </div>
                        )}
                    </div>
                )
            }))}
        />
    )
}

export default EventTimeline;