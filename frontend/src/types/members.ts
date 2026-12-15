import type { TableProps } from "antd";
import type { GymRequest } from "./gym_request";

export interface Members {
    user_id: string;
    name: string;
    coach_role: boolean;
    owner_role: boolean;
    joined_at: string;
}

export const memberColumns: TableProps<Members>["columns"] = [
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

export interface MembersTableProps {
    gymMembers: Members[];
    gym_id?: string;
    isOwner: boolean;
    requestNo: number;
    handleOpenModal: () => void;
}


export interface JoinRequestModalProps {
    isModalOpen: boolean;
    handleCloseModal: () => void;
    handleRequest: (
        requestId: string,
        status: "approved" | "rejected"
    ) => Promise<void>;
    gymRequests: GymRequest[];
}
