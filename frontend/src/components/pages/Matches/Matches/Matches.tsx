import { Button, Card, List } from "antd"
import { useNavigate } from "react-router-dom";
import { LoadingScreen } from "../../../layout/LoadingScreen";
import { useMatches } from "../../../hooks/Matches/useMatches";

function Matches() {
    const { loading, matches } = useMatches()
    const navigate = useNavigate();

    return(
        <>
            {loading && (
                LoadingScreen()
            )}
            {!loading && (
                <>
                    <h1>Matches</h1>
                    <Button 
                        type="primary"
                        onClick={() => navigate("/matches/create")}
                        style={{marginTop: 24}}
                    >
                        Create Match
                    </Button>
                    <List
                        dataSource={matches}
                        renderItem={(match) => (
                            <List.Item>
                                <Card
                                    title={match.title}
                                    onClick={() =>
                                        navigate(
                                            `/matches/${match._id}`
                                        )
                                    }
                                >
                                    <p>{match.match_type}</p>
                                    <p>{match.result}</p>
                                </Card>
                            </List.Item>
                        )}
                    />
                </>
            )}
        </>
    )
}

export default Matches;