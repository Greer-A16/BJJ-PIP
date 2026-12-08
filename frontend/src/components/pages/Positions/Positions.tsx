import { useEffect, useState } from "react"
import { Button, Table, type TableProps } from "antd";
import { getPositions } from "../../../services/positionService";
import { useNavigate } from "react-router-dom";
import { LoadingScreen } from "../../layout/LoadingScreen";
import { useColumnSearch } from "../../hooks/useColumnSearch";
import type { Position } from "../../../types/position";

type OnChange = NonNullable<TableProps<Position>['onChange']>;
type Filters = Parameters<OnChange>[1];

function Positions() {
    const [ positions, setPositions ] = useState([]);
    const [ loading, setLoading ] = useState(true);
    const [filteredInfo, setFilteredInfo] = useState<Filters>({});
    const [ currentPage, setCurrentPage] = useState(1);

    const navigate = useNavigate();

    const { getColumnSearchProps } = useColumnSearch<Position>();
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

    const handleChange: OnChange = (pagination, filters, sorter, extra) => {
        console.log("Various parameters", pagination, filters, sorter);
        setFilteredInfo(filters);
        if (extra.action === "filter") {
            setCurrentPage(1);
        } else {
            setCurrentPage(pagination.current ?? 1);
        }
    };

    const positionColumns: TableProps<Position>["columns"] = [
        {
            title: "Name",
            dataIndex: "name",
            key: "name",
            ...getColumnSearchProps("name", filteredInfo.name ?? null)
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
            title: "Type",
            dataIndex: "position_type",
            key: "position_type",
            filters: [
                { text: "Bottom Guard", value: "Bottom Guard"},
                { text: "Back Control Top", value: "Back Control Top"},
                { text: "Top Pin", value: "Top Pin"},
                { text: "Guard Off Balance", value: "Guard Off Balance"},
                { text: "Bottom Leg Entanglement", value: "Bottom Leg Entanglement"},
                { text: "Wrestling", value: "Wrestling"},
                { text: "Submission Position", value: "Submission Position"},
                { text: "Submission Hold", value: "Submission Hold"},
                { text: "Bottom Pin", value: "Bottom Pin"},
                { text: "Defending Submission", value: "Defending Submission"},
                { text: "Top Leg Entanglement", value: "Top Leg Entanglement"},
                { text: "Back Take", value: "Back Take"},
                { text: "Top Guard", value: "Top Guard"},
            ],
            filteredValue: filteredInfo.position_type || null,
            onFilter: (value, record) => record.position_type.includes(value as string),
            ellipsis: true,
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
                        onChange={handleChange}
                        size="small"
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