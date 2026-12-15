import { useParams } from "react-router-dom"
import { useMembers } from "../../../hooks/Members/useMembers"
import MembersTable from "./MembersTable"

function Members () {
    const { gymMembers } = useMembers()
    const gym_id = useParams
    return(
        <div className="form-container">
            <h2 style={{color: "black"}}>Members</h2>
               <MembersTable 
                    gymMembers={gymMembers}
                    gym_id={gym_id}
               />

        </div>
    )
}

export default Members