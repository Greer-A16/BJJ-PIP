import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getOneGym } from "../../../services/gymService";


function ViewGym () {
    const [ loading, setLoading ] = useState(true);
    const [ gym, setGym] = useState([]);

    const navigate = useNavigate();
    const { gym_id} = useParams();

    useEffect(() => {
        const fetchOneGym = async () => {
            try {
                const data = await getOneGym(gym_id);
                setGym(data);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        }
        fetchOneGym();
    }, [])

    return(
        <>
            <h1>View Gym</h1>
        </>
    )
}

export default ViewGym