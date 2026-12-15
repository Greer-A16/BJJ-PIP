import { Table } from "antd";
import type { MembersTableProps } from "../../../../types/members";
import { memberColumns } from "../../../../types/members";
function MembersTable({gymMembers}: MembersTableProps) {
    return(
        <Table
            columns={memberColumns}
            dataSource={gymMembers}
            rowKey="user_id"
            size="small"
            footer={() => (
                <>
                    {/* {isOwner && (
                        <Badge
                            count={requestNo}
                        >
                            <Button
                                onClick={handleOpenModal}
                            >
                                View Requests
                            </Button>
                        </Badge>
                    )} */}
                </>
            )}
        />   
    )
}

export default MembersTable