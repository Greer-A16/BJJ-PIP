import { Card, Space, Typography } from "antd";
import type { TrainingSession } from "../../../../types/trainingSession";
const { Text, Title } = Typography;

interface Props {
    trainingSession: TrainingSession;
}

function TrainingSessionDisplay({trainingSession}: Props) {
    return(
        <>
            <Card>
                <Title level={2}>{trainingSession.session_type}</Title>

                <Space>
                    <Text>
                        <strong>Date:</strong>{" "}
                        {trainingSession.session_date || "N/A"}
                    </Text>

                    <Text>
                        <strong>Class Length:</strong>{" "}
                        {trainingSession.duration_minutes || "N/A"} Minutes
                    </Text>
                    
                    <Text>
                        <strong>Attire:</strong>{" "}
                        {trainingSession.attire || "N/A"}
                    </Text>
                </Space>
                <Space>
                    <Text>
                        <strong>Notes:</strong>{" "}
                        {trainingSession.notes || "N/A"}
                    </Text>
                </Space>
            </Card>
        </>
    )
}

export default TrainingSessionDisplay