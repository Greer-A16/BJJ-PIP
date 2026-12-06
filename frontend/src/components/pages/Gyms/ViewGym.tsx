import { useEffect, useState } from "react";
import { Form, useNavigate, useParams } from "react-router-dom";
import { getOneGym } from "../../../services/gymService";
import { LoadingScreen } from "../../layout/LoadingScreen";
import { Button, Col, Row } from "antd";
import type { Gym } from "../../../types/gym";

function ViewGym () {
    const [ loading, setLoading ] = useState(true);
    const [ gym, setGym] = useState<Gym[]>([]);

    const navigate = useNavigate();
    const { gym_id} = useParams();

    useEffect(() => {
        const fetchOneGym = async () => {
            try {
                const data = await getOneGym(gym_id);
                setGym(data);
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
                                    <h2 style={{ color: "black"}}>{gym["name"]}</h2>
                                    <Row gutter={16}>
                                        <Col>
                                        </Col>
                                    </Row>
                                </div>
                            </Col>
                            <Col span={1}></Col>
                            <Col span={8}>
                                <div className="form-container">
                                    <h2 style={{color: "black"}}>Summary</h2>
                                    
                                </div>
                            </Col>
                        </Row>

                    </>
                )
            }
            
        </>
    )
}

export default ViewGym