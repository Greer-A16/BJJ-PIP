import { Card, Space, Typography } from "antd";
import type { Match } from "../../../../types/match";

const { Text, Title } = Typography;

interface Props {
    match: Match;
}

function MatchDetailsCard({ match }: Props) {
    return (
        <Card>
            <Title level={2}>{match.title}</Title>

            <Space direction="vertical">
                <Text>
                    <strong>Competition:</strong>{" "}
                    {match.competition || "N/A"}
                </Text>

                <Text>
                    <strong>Opponent:</strong>{" "}
                    {match.opponent_name || "N/A"}
                </Text>

                <Text>
                    <strong>Date:</strong>{" "}
                    {match.match_date}
                </Text>

                <Text>
                    <strong>Result:</strong>{" "}
                    {match.result}
                </Text>
            </Space>
        </Card>
    );
}

export default MatchDetailsCard;