import { Button, message, Modal, Table } from "antd"
import { updateGymRequest } from "../../../../services/gymRequestService";
import type { GymRequest } from "../../../../types/gym_request";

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
    
function JoinRequestsModal () {
  return(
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
  )
}

export default JoinRequestsModal