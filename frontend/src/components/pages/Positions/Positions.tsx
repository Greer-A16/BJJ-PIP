import { useEffect, useState } from "react"
import { Button, Table, type TableProps } from "antd";
import { getPositions } from "../../../services/positionService";
import { useNavigate } from "react-router-dom";
import { LoadingScreen } from "../../layout/LoadingScreen";

function Positions() {
    const [ positions, setPositions ] = useState([]);
    const [ loading, setLoading ] = useState(true);
    
    const navigate = useNavigate();
    useEffect(() => {
        const fetchPositions = async () => {
            try {
                const data = await getPositions();
                setPositions(data);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        }
        fetchPositions();
    }, [])

    const positionColumns: TableProps["columns"] = [
        {
            title: "Name",
            dataIndex: "name",
            key: "name",
        },
        {
            title: "Description",
            dataIndex: "description",
            key: "description",
        },
        {
            title: "Attire",
            dataIndex: "attire",
            key: "attire",
        },
        {
            title: "Type",
            dataIndex: "position_type",
            key: "position_type",
        },
        {
            title: "Created",
            dataIndex: "created_at",
            key: "created_at",
            render: (date: string) => new Date(date).toLocaleDateString("en-GB")
        },
        {
            title: "Updated",
            dataIndex: "updated_at",
            key: "updated_at",
            render: (date: string) => new Date(date).toLocaleDateString("en-GB")
        },
    ];

    return (
        <>
            {loading && (
                LoadingScreen()
            )}
            {!loading && (
                <>
                    <h1>Positions</h1>

                    <Table
                        columns={positionColumns}
                        dataSource={positions}
                        rowKey="_id"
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
                                onClick={() => navigate("/positions/create")}
                            >
                                Add New Position
                            </Button>
                        )}
                    />
                </>
            )}
        </>
    )
}

export default Positions