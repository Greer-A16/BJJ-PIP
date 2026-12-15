import { Card } from "antd";
import type { MatchVideoPlayerProps } from "../../../../types/match_analysis";

function MatchVideoPlayer({ videoUrl, videoRef}:MatchVideoPlayerProps) {

    return(
        
        <Card title="Video">
            <video
                ref={videoRef}
                controls
                width="100%"
                src={videoUrl}
            />
        </Card>
    )
}

export default MatchVideoPlayer;