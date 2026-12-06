import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getOneGym } from "../../../services/gymService";
import { LoadingScreen } from "../../layout/LoadingScreen";
import { Badge, Button, Col, message, Modal, Row, Table, type TableProps } from "antd";
import type { Gym } from "../../../types/gym";
import type { Members } from "../../../types/membersType";
import { getGymMembers } from "../../../services/membersService";
import type { GymRequest } from "../../../types/gym_request";
import { getGymRequests, updateGymRequest } from "../../../services/gymRequestService";
import { getUserId } from "../../../services/authService";

function ViewGym () {
    const [ loading, setLoading ] = useState(true);
    const [ gym, setGym] = useState<Gym | null>(null);
    const [ gymMembers, setGymMembers] = useState([]);
    const [ gymRequests, setGymRequests] = useState<GymRequest[]>([]);
    const [ requestNo, setRequestNo] = useState(0);
    const [ isModalOpen, setIsModalOpen] = useState(false);

    const navigate = useNavigate();
    const { gym_id} = useParams();

    const currentUserId = getUserId();

    const isOwner = gym?.owner_user_id === currentUserId;
    useEffect(() => {
        const fetchOneGym = async () => {
            try {
                const data = await getOneGym(gym_id);
                setGym(data);
                const memberData = await getGymMembers(gym_id);
                setGymMembers(memberData);

                const requests = await getGymRequests();
                setGymRequests(requests);

                
                setRequestNo(requests.length);
                console.log(requestNo)
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        }
        fetchOneGym();
    }, [])
    
    const handleOpenModal = () => {
        setIsModalOpen(true);
    }

    const handleCloseModal = () => {
        setIsModalOpen(false);
    }

    const handleRequest = async (requestId: string,status: "approved" | "rejected") => {
        try {

            await updateGymRequest(
                requestId,
                status
            );

            setGymRequests(prev =>
                prev.map(request =>
                    request.request_id === requestId
                        ? {
                            ...request,
                            status
                        }
                        : request
                )
            );

            message.success(
                `Request ${status}`
            );

        } catch (error: any) {

            message.error(
                error.message
            );

        }

    };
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
            title: "Belt",
            dataIndex: "belt_rank",
            key: "belt_rank",
        },
        {
            title: "Joined",
            dataIndex: "joined_at",
            key: "joined_at",
        }
    ];

    const requestColumns = [
        {
            title: "User",
            dataIndex: "user_name",
            key: "user_name"
        },
        {
            title: "Status",
            dataIndex: "status",
            key: "status"
        },
        {
            title: "Actions",
            key: "actions",
            render: (_: any, record: GymRequest) => (
                <>
                    <Button
                        type="primary"
                        style={{ marginRight: 8 }}
                        onClick={() =>
                            handleRequest(record.request_id, "approved")
                        }
                    >
                        Accept
                    </Button>

                    <Button
                        danger
                        onClick={() =>
                            handleRequest(record.request_id, "rejected")
                        }
                    >
                        Decline
                    </Button>
                </>
            )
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
                                        footer={() => (
                                            <>
                                            {isOwner && (
                                                <Badge
                                                    count={requestNo}
                                                >
                                                    <Button
                                                        onClick={handleOpenModal}
                                                    >
                                                        View Requests
                                                    </Button>
                                                </Badge>
                                            )}
                                                
                                            </>
                                        )}
                                    />      
                                    <Modal
                                        open={isModalOpen}
                                        onCancel={handleCloseModal}
                                    >
                                        <h2 style={{ color: "black" }}>
                                            Join Requests
                                        </h2>

                                        <Table
                                            columns={requestColumns}
                                            dataSource={gymRequests}
                                            rowKey="request_id"
                                        />
                                    </Modal>
                                    
                                </div>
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