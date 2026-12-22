import { useState } from "react"
import { type TableProps } from "antd";
import { LoadingScreen } from "../../../layout/LoadingScreen";
import { useColumnSearch } from "../../../hooks/useColumnSearch";
import type { Position } from "../../../../types/position";
import { usePositions } from "../../../hooks/Positions/usePositions";
import { getPositionColumns } from "../../../../types/position";
import { PositionsTable } from "./PositionsTable";

type OnChange = NonNullable<TableProps<Position>['onChange']>;
type Filters = Parameters<OnChange>[1];

function Positions() {
    const { positions, loading, fetchPositions} = usePositions();
    const [filteredInfo, setFilteredInfo] = useState<Filters>({});
    const [ currentPage, setCurrentPage] = useState(1);
    const { getColumnSearchProps } = useColumnSearch<Position>();
    const positionColumns = getPositionColumns( filteredInfo, getColumnSearchProps);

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
                    <PositionsTable
                        currentPage={currentPage}
                        positions={positions}
                        positionColumns={positionColumns}
                        handleChange={handleChange}
                        loading={loading}
                        fetchPositions={fetchPositions}
                    />
                    
                </>
            )}
        </>
    )
}

export default Positions