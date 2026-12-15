import { useEffect, useState } from "react";
import { getGymRequests, updateGymRequest } from "../../../services/gymRequestService";
import { getOneGym } from "../../../services/gymService";
import { getGymMembers } from "../../../services/membersService";
import { useParams } from "react-router-dom";
import { getUserId } from "../../../services/authService";
import type { GymRequest } from "../../../types/gym_request";
import type { Gym } from "../../../types/gym";
import { message } from "antd";

export function useMembers() {
    const [ gym, setGym] = useState<Gym | null>(null);
    const [ gymMembers, setGymMembers] = useState([]);
    const [gymRequests, setGymRequests] = useState<GymRequest[]>([]);
    const [ requestNo, setRequestNo] = useState(0);
    const [ isModalOpen, setIsModalOpen] = useState(false);

    const currentUserId = getUserId();

    const isOwner = gym?.owner_user_id === currentUserId;

    const { gym_id } = useParams<{ gym_id: string }>();        
    
    const handleOpenModal = () => {
        setIsModalOpen(true);
    }

    const handleCloseModal = () => {
        setIsModalOpen(false);
    }

    useEffect(() => {
        const fetchOneGym = async () => {
            if (!gym_id) return;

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
            }
        }
        fetchOneGym();
    }, [gym_id])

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

    return {
        gym, 
        isOwner, 
        gymMembers,
        gymRequests,
        requestNo,
        isModalOpen,
        handleOpenModal,
        handleCloseModal,
        gym_id,
        handleRequest
    }
}