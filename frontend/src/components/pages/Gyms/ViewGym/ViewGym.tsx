import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getOneGym } from "../../../../services/gymService";
import { LoadingScreen } from "../../../layout/LoadingScreen";
import { Button, Col, Row } from "antd";
import type { Gym } from "../../../../types/gym";
import Members from "../../Members/GymMembers/Members";
import { getMyGymInfo } from "../../../../services/membersService";

function ViewGym () {
    const [ loading, setLoading ] = useState(true);
    const [ gym, setGym] = useState<Gym | null>(null);
    const [ memberInfo, setMemberInfo] = useState<any>(null);

    const navigate = useNavigate();
    const { gym_id} = useParams();

    useEffect(() => {
        const fetchOneGym = async () => {
            try {
                const data = await getOneGym(gym_id);
                setGym(data);

                const memberData = await getMyGymInfo(gym_id!)
                setMemberInfo(memberData)
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        }
        fetchOneGym();
    }, [])

    return(
        <>
            {loading && (
                    LoadingScreen()
                )}
                {!loading && (
                    <>
                        

                        <Row>
                            <Col span={12}>
                                <h1>View Gym</h1>
                            </Col>
                            <Col span={10}></Col>
                            <Col span={2}>
                                <Button
                                    onClick={() => navigate("/my-gyms")}
                                >
                                    Back
                                </Button>
                            </Col>
                        </Row>
                    
                        <Row style={{ marginTop: 24}}>
                            <Col span={15}>
                                <div className="form-container">
                                    <h2 style={{ color: "black"}}>{gym?.name}</h2>
                                    <Row gutter={16}>
                                        <Col>
                                            <Button
                                                onClick={() => navigate(`/gym/${gym_id}/register-classes`)}
                                            >
                                                See Gym Classes
                                            </Button>
                                            {(memberInfo?.coach_role ||memberInfo?.owner_role) && (
                                                <Button
                                                    type="primary"
                                                    onClick={() =>
                                                        navigate(
                                                            `/gym/${gym_id}/schedule-classes`
                                                        )
                                                    }
                                                >
                                                    Create Schedule
                                                </Button>
                                            )}
                                        </Col>
                                    </Row>
                                </div>
                            </Col>
                            <Col span={1}></Col>
                            <Col span={8}>
                                <Button
                                    type="primary"
                                    onClick={() => navigate(`/gym/${gym_id}/members`)}
                                > 
                                    View Members
                                </Button>
                            </Col>
                        </Row>
                        <Row style={{ marginTop: 24}}>
                            <Col span={15}></Col>
                            <Col span={1}></Col>
                            <Col span={8}>
                                
                            </Col>
                        </Row>
                        

                    </>
                )
            }
            
        </>
    )
}

export default ViewGym