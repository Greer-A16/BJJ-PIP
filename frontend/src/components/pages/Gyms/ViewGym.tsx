import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getOneGym } from "../../../services/gymService";
import { LoadingScreen } from "../../layout/LoadingScreen";
import { Button, Col, Row, Table, type TableProps } from "antd";
import type { Gym } from "../../../types/gym";
import type { Members } from "../../../types/membersType";
import { getGymMembers } from "../../../services/membersService";

function ViewGym () {
    const [ loading, setLoading ] = useState(true);
    const [ gym, setGym] = useState<Gym | null>(null);
    const [ gymMembers, setGymMembers] = useState([]);

    const navigate = useNavigate();
    const { gym_id} = useParams();

    useEffect(() => {
        const fetchOneGym = async () => {
            try {
                const data = await getOneGym(gym_id);
                setGym(data);
                console.log(gym)
                const memberData = await getGymMembers(gym_id);
                setGymMembers(memberData);
                console.log(memberData)
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        }
        fetchOneGym();
    }, [])

    const memberColumns: TableProps<Members>["columns"] = [
        {
            title: "Name",
            dataIndex: "name",
            key: "name",
        },
        {
            title: "Coach",
            dataIndex: "coach_role",
            key: "coach_role",
            render: (value) => value ? "Yes" : "No",
        },
        {
            title: "Owner",
            dataIndex: "owner_role",
            key: "owner_role",
            render: (value) => value ? "Yes" : "No",
        },
        {
            title: "Joined",
            dataIndex: "joined_at",
            key: "joined_at",
        }
    ];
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
                                        </Col>
                                    </Row>
                                </div>
                            </Col>
                            <Col span={1}></Col>
                            <Col span={8}>
                                <div className="form-container">
                                    <h2 style={{color: "black"}}>Members</h2>
                                    <Table
                                        columns={memberColumns}
                                        dataSource={gymMembers}
                                        rowKey="user_id"
                                        size="small"
                                    />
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