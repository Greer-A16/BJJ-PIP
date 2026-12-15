import { useMembers } from "../../../hooks/Members/useMembers"
import JoinRequestsModal from "../JoinRequests/JoinRequestsModal"
import MembersTable from "./MembersTable"

function Members () {
    const { gymMembers, gym_id, isOwner, handleOpenModal, requestNo, isModalOpen, handleCloseModal, gymRequests, handleRequest  } = useMembers()
    return(
        <div className="form-container">
            <h2 style={{color: "black"}}>Members</h2>
               <MembersTable 
                    gymMembers={gymMembers}
                    gym_id={gym_id}
                    isOwner={isOwner}
                    handleOpenModal={handleOpenModal}
                    requestNo={requestNo}
               />
               <JoinRequestsModal
                    isModalOpen={isModalOpen}
                    handleCloseModal={handleCloseModal}
                    gymRequests={gymRequests}
                    handleRequest={handleRequest}
               
               />

        </div>
    )
}

export default Members