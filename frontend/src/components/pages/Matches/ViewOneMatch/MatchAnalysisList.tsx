import {
    Card,
    List,
    Typography
} from "antd";

import { useNavigate } from "react-router-dom";
import type { MatchAnalysis } from "../../../../types/match_analysis";

const { Title, Text } = Typography;
interface MatchAnalysisListProps {
    analyses: MatchAnalysis[];
}
function MatchAnalysisList({ analyses }: MatchAnalysisListProps) {
    const navigate = useNavigate();

    return (
        <List
            dataSource={analyses}
            renderItem={(analysis) => (
                <List.Item>
                    <Card
                        hoverable
                        style={{ width: "100%" }}
                        onClick={() =>
                            navigate(
                                `/match-analysis/${analysis._id}`
                            )
                        }
                    >
                        <Title level={5}>
                            {analysis.name}
                        </Title>

                        <Text>
                            {analysis.description}
                        </Text>
                    </Card>
                </List.Item>
            )}
        />
    );
}

export default MatchAnalysisList