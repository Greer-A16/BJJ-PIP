import { useEffect, useState } from "react"
import type { Technique } from "../../../types/technique"
import { getTechniques } from "../../../services/techniqueService";
import { Button, Table, type TableProps } from "antd";
import { useNavigate } from "react-router-dom";
import { LoadingScreen } from "../../layout/LoadingScreen";

function Techniques() {
    const [ techniques, setTechniques ] = useState<Technique[]>([]);
    const [ loading, setLoading ] = useState(true);

    const navigate = useNavigate();
    useEffect(() => {
        const fetchTechniques = async () => {
            try {
                const data = await getTechniques();
                setTechniques(data);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        }

        fetchTechniques();
    }, [])
    const techniqueColumns: TableProps<Technique>["columns"] = [
        {
            title: "Technique",
            dataIndex: "name",
            key: "name",
        },
        {
            title: "Type",
            dataIndex: "technique_type",
            key: "technique_type",
        },
        {
            title: "Attire",
            dataIndex: "attire",
            key: "attire",
        },
        {
            title: "Description",
            dataIndex: "description",
            key: "description",
        },
        {
            title: "Starting Position",
            dataIndex: "starting_position_name",
            key: "starting_position_name",
        },
        {
            title: "Ending Position",
            dataIndex: "ending_position_name",
            key: "ending_position_name",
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
                    <h1>Techniques</h1>

                    <Table<Technique>
                        columns={techniqueColumns}
                        dataSource={techniques}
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
                                onClick={() => navigate("/techniques/create")}
                            >
                                Add New Technique
                            </Button>
                        )}
                    />
                </>
            )}
        </>
    )
}

export default Techniques;