import { Badge, Button, message, Modal, Table, type TableProps } from "antd";
import type { Members as MemberType } from "../../../../types/members";
import type { GymRequest } from "../../../../types/gym_request";
import { useEffect, useState } from "react";
import { getUserId } from "../../../../services/authService";
import { getOneGym } from "../../../../services/gymService";
import { getGymMembers } from "../../../../services/membersService";
import { getGymRequests, updateGymRequest } from "../../../../services/gymRequestService";
import type { Gym } from "../../../../types/gym";


function Members (gym_id: any) {
    const [ gym, setGym] = useState<Gym | null>(null);
    const [ gymMembers, setGymMembers] = useState([]);
    const [ gymRequests, setGymRequests] = useState<GymRequest[]>([]);
    const [ requestNo, setRequestNo] = useState(0);
    const [ isModalOpen, setIsModalOpen] = useState(false);

    const currentUserId = getUserId();
    const isOwner = gym?.owner_user_id === currentUserId;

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

            } catch (error) {
                console.error(error);
            } finally {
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

    const memberColumns: TableProps<MemberType>["columns"] = [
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
    )
}

export default Members