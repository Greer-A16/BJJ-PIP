import { Button, Table } from "antd";
import { useNavigate } from "react-router-dom";
import type { PositionTableProps } from "../../../../types/position";


export function PositionsTable({currentPage, positions, positionColumns, loading, handleChange}: PositionTableProps) {
    const navigate = useNavigate();
    return(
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
    )
}