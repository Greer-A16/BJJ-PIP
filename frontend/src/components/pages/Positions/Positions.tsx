import { useState } from "react"
import { Button, Table, type TableProps } from "antd";
import { useNavigate } from "react-router-dom";
import { LoadingScreen } from "../../layout/LoadingScreen";
import { useColumnSearch } from "../../hooks/useColumnSearch";
import type { Position } from "../../../types/position";
import { usePositions } from "../../hooks/Positions/usePositions";
import { getPositionColumns } from "../../../types/position";

type OnChange = NonNullable<TableProps<Position>['onChange']>;
type Filters = Parameters<OnChange>[1];

function Positions() {
    const { positions, loading} = usePositions();
    const [filteredInfo, setFilteredInfo] = useState<Filters>({});
    const [ currentPage, setCurrentPage] = useState(1);
    const { getColumnSearchProps } = useColumnSearch<Position>();
    const positionColumns = getPositionColumns( filteredInfo, getColumnSearchProps);

    const navigate = useNavigate();

    const handleChange: OnChange = (pagination, filters, sorter, extra) => {
        console.log("Various parameters", pagination, filters, sorter);
        setFilteredInfo(filters);
        if (extra.action === "filter") {
            setCurrentPage(1);
        } else {
            setCurrentPage(pagination.current ?? 1);
        }
    };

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