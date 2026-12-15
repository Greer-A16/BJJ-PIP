import { useEffect, useState } from "react";
import { LoadingScreen } from "../../../layout/LoadingScreen"
import { useNavigate } from "react-router-dom";
import { Button, Table, type TableProps } from "antd";
import { getUserGyms } from "../../../../services/gymService";


function MyGyms () {
    const [ loading, setLoading ] = useState(true);
    const [ gyms, setGyms] = useState([]);
    const navigate = useNavigate();


    useEffect(() => {
        const fetchUserGyms = async () => {
            try {
                const data = await getUserGyms();

                const formattedGyms = data.map((item: any) => ({
                    key: item.gym._id,
                    gym_id: item.gym._id,
                    gym_name: item.gym.name,
                    address: item.gym.address,
                    joined_at: item.member.joined_at,
                    coach_role: item.member.coach_role,
                    owner_role: item.member.owner_role,
                    role: item.member.role,
                    access_code: item.gym.access_code
                }));

                setGyms(formattedGyms);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };
        fetchUserGyms();
    }, [])
    const gymColumns: TableProps<any>["columns"] = [
        {
            title: "Gym",
            dataIndex: "gym_name",
            key: "gym_name",
        },
        {
            title: "Address",
            dataIndex: "address",
            key: "address",
        },
        {
            title: "Join Date",
            dataIndex: "joined_at",
            key: "joined_at",
        },
        {
            title: "Role",
            dataIndex: "role",
            key: "role",
        },
        {
            title: "Coach?",
            dataIndex: "coach_role",
            key: "coach_role",
            render: (value) => value ? "Yes" : "No",
        },
        {
            title: "Owner?",
            dataIndex: "owner_role",
            key: "owner_role",
            render: (value) => value ? "Yes" : "No",
        },
        {
            title: "Actions",
            key: "actions",
            render: (_: any, record: any) => (
                <Button
                    color="primary"
                    variant="outlined"
                    onClick={() => navigate(`/gym/${record.gym_id}`)}
                >
                    View
                </Button>
            )
        }
    ];


    return (
        <>
            {loading && (
                LoadingScreen()
            )}
            {!loading && (
                <>
                    <h1>My Gyms</h1>

                    <Table
                        columns={gymColumns}
                        dataSource={gyms}
                        rowKey="gym_id"
                        loading={loading}
                        style={{ marginTop: 24}}
                        size="small"
                        onRow={() => ({
                            style: { fontSize: 15}
                        })}
                        scroll={{ x: "max-content"}}
                        footer={() => (
                            <Button
                                type="primary"      
                                onClick={() => navigate("/create-gym")}
                            >
                                Add New Gym
                            </Button>
                        )}
                    />
                    <Button
                        type="primary"
                        onClick={() => navigate("/join-gym")}
                    >
                        Join Gm
                    </Button>
                </>
            )}
        </>
    )
}

export default MyGyms