import { Button, Card, List } from "antd"
import { useEffect, useState } from "react"
import { getMyMatches } from "../../../../services/matchService"
import { useNavigate } from "react-router-dom";
import type { Match } from "../../../../types/match";
import { LoadingScreen } from "../../../layout/LoadingScreen";


function Matches() {

    const [ matches, setMatches] = useState<Match[]>([])
    const [ loading, setLoading ] = useState(true);

    const navigate = useNavigate();
    useEffect(() => {
        const fetchMatches = async () => {
            try{
                const matches = await getMyMatches();
                setMatches(matches);
            } catch (error) {
                console.log(error);
            } finally {
                setLoading(false);
            }
        }
        fetchMatches();
    }, [])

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