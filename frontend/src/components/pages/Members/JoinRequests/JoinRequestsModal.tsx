import { Button, Modal, Table } from "antd"
import type { GymRequest } from "../../../../types/gym_request";
import type { JoinRequestModalProps } from "../../../../types/members";
    
function JoinRequestsModal ({isModalOpen, handleCloseModal, gymRequests, handleRequest}: JoinRequestModalProps) {

    const getRequestColumns = (
        handleRequest: (
            requestId: string,
            status: "approved" | "rejected"
        ) => Promise<void>
    ) => [
        {
            title: "User",
            dataIndex: "user_name",
            key: "user_name",
        },
        {
            title: "Status",
            dataIndex: "status",
            key: "status",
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
            ),
        },
    ];
    return(
        <Modal
            open={isModalOpen}
            onCancel={handleCloseModal}
        >
        <h2 style={{ color: "black" }}>
            Join Requests
        </h2>
        <Table
            columns={getRequestColumns(handleRequest)}
            dataSource={gymRequests}
            rowKey="request_id"
        />
    </Modal>
  )
}

export default JoinRequestsModal