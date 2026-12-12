import { useEffect, useState } from "react"
import { techniqueColumns, type Technique } from "../../../types/technique"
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

    const techniqueTableColumns = techniqueColumns({ filteredInfo, getColumnSearchProps})
    return (
        <>
            {loading && (
                LoadingScreen()
            )}
            {!loading && (
                <>
                    <h1>Techniques</h1>

                    <Table<Technique>
                        columns={techniqueTableColumns}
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