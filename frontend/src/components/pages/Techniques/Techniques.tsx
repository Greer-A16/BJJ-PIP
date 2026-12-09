import { useEffect, useState } from "react"
import type { Technique } from "../../../types/technique"
import { getTechniques } from "../../../services/techniqueService";
import { Button, Table, type TableProps,} from "antd";
import { useNavigate } from "react-router-dom";
import { LoadingScreen } from "../../layout/LoadingScreen";
import { useColumnSearch } from "../../hooks/useColumnSearch";

type OnChange = NonNullable<TableProps<Technique>['onChange']>;
type Filters = Parameters<OnChange>[1];

function Techniques() {
    const [ techniques, setTechniques ] = useState<Technique[]>([]);
    const [ loading, setLoading ] = useState(true);
    const [filteredInfo, setFilteredInfo] = useState<Filters>({});
    const [ currentPage, setCurrentPage] = useState(1);

    const { getColumnSearchProps } = useColumnSearch<Technique>();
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

    const handleChange: OnChange = (pagination, filters, sorter, extra) => {
        console.log("Various parameters", pagination, filters, sorter);
        setFilteredInfo(filters);

        if (extra.action === "filter") {
            setCurrentPage(1);
        } else {
            setCurrentPage(pagination.current ?? 1);
        }
    };

    const techniqueColumns: TableProps<Technique>["columns"] = [
        {
            title: "Technique",
            dataIndex: "name",
            key: "name",
            ...getColumnSearchProps("name", filteredInfo.name ?? null)
        },
        {
            title: "Type",
            dataIndex: "technique_type",
            key: "technique_type",
            filters: [
                { text: "Guard Off Balance", value: "Guard Off Balance"},
                { text: "Back Take", value: "Back Take"},
                { text: "Guard Transition", value: "Guard Transition"},
                { text: "Sweep", value: "Sweep"},
                { text: "Wrestle Up", value: "Wrestle Up"},
                { text: "Pin Transition", value: "Pin Transition"},
                { text: "Submission", value: "Submission"},
                { text: "Pin Escape", value: "Pin Escape"},
            ],
            filteredValue: filteredInfo.technique_type || null,
            onFilter: (value, record) => record.technique_type.includes(value as string),
            ellipsis: true,
        },
        {
            title: "Attire",
            dataIndex: "attire",
            key: "attire",
            filters: [
                { text: "No-Gi", value: "No-Gi"},
                { text: "Gi", value: "Gi"},
                { text: "Mixed", value: "Mixed"}
            ],
            filteredValue: filteredInfo.attire || null,
            onFilter: (value, record) => {
                if ( value === "No-Gi") {
                    return record.attire === "No-Gi" || record.attire === "Mixed";
                }
                if ( value === "Gi") {
                    return record.attire === "Gi" || record.attire === "Mixed";
                }

                return record.attire === value;
            },
            ellipsis: true,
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
            render: (date: string) =>
                new Date(date).toLocaleDateString("en-GB")
        },
        {
            title: "Updated",
            dataIndex: "updated_at",
            key: "updated_at",
            render: (date: string) =>
                new Date(date).toLocaleDateString("en-GB")
        }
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
                        onChange={handleChange}
                        pagination={{
                            current: currentPage,
                            pageSize: 10
                        }}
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