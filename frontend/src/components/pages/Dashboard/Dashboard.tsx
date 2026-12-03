import { Card, Col, Row, Statistic } from "antd";
import { useEffect, useState } from "react";
import { getTrainingSessions } from "../../../services/trainingService";
import { getTechniques } from "../../../services/techniqueService";
import { LoadingScreen } from "../../layout/LoadingScreen";
import { getPositions } from "../../../services/positionService";
import { getSequences } from "../../../services/sequenceService";
import { getAllUserSequenceSteps, getSequenceSteps } from "../../../services/sequenceStepsService";

function Dashboard() {

    const [ loading, setLoading] = useState(true);

    // Row 1
    const [ trainingSessionCount, setTrainingSessionCount] = useState(0);
    const [ techniqueCount, setTechniqueCount] = useState(0);
    const [ positionCount, setPositionCount] = useState(0);
    const [ averageTechniqueCount, setAverageTechniqueCount] = useState(0)
    const [ sequenceCount, setSequenceCount] = useState(0);
    const [ averageSequenceStepCount, setAverageSequenceStepCount] = useState(0);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const sessions = await getTrainingSessions();
                const techniques = await getTechniques();
                const positions = await getPositions();
                const sequences = await getSequences();
                const sequenceSteps = await getAllUserSequenceSteps();
                
                setTrainingSessionCount(sessions.length)
                setTechniqueCount(techniques.length)
                setPositionCount(positions.length)

                const avgTechniques = techniques.length > 0 ? techniques.length / sessions.length : 0;
                setAverageTechniqueCount(avgTechniques)

                setSequenceCount(sequences.length)
                console.log("STEPS: ", sequenceSteps.length)
                console.log("SEQ: ", sequences.length)
                const avgCounts = sequenceSteps.length > 0 ? sequenceSteps.length / sequences.length : 0;
                setAverageSequenceStepCount(avgCounts)

                setLoading(false)
            } catch ( error) {
                console.error(error)
            }
        };
        fetchStats();
    }, []);

    return (
        <>
            {loading && (
                LoadingScreen()
            )}
            {!loading && (
                <>
                    <h1>Dashboard</h1>
                    <Row
                        style={{ marginTop: 24}}
                    >
                        {/* <Col span={1}></Col> */}
                        <Col span={5}>
                            <Card variant="borderless">
                                <Statistic
                                    title="Training Sessions"
                                    value={trainingSessionCount}
                                >
                                </Statistic>
                            </Card>
                        </Col>
                        <Col span={1}></Col>
                        <Col span={5}>
                            <Card variant="borderless">
                                <Statistic
                                    title="Techniques"
                                    value={techniqueCount}
                                >
                                </Statistic>
                            </Card>
                        </Col>
                        <Col span={1}></Col>
                        <Col span={5}>
                            <Card variant="borderless">
                                <Statistic
                                    title="Positions"
                                    value={positionCount}
                                >
                                </Statistic>
                            </Card>
                        </Col>
                        <Col span={1}></Col>
                        <Col span={5}>
                            <Card variant="borderless">
                                <Statistic
                                    title="Average Techniques Per Training Session"
                                    value={averageTechniqueCount}
                                >
                                </Statistic>
                            </Card>
                        </Col>
                        <Col span={1}></Col>
                        <Col span={5}>
                            <Card variant="borderless">
                                <Statistic
                                    title="Sequences"
                                    value={sequenceCount}
                                >
                                </Statistic>
                            </Card>
                        </Col>
                        <Col span={1}></Col>
                        <Col span={5}>
                            <Card variant="borderless">
                                <Statistic
                                    title="Average Steps per Sequence"
                                    value={averageSequenceStepCount}
                                >
                                </Statistic>
                            </Card>
                        </Col>
                    </Row>


                   
                </>
            )}
            
                
        </>
        
    );
}

export default Dashboard;