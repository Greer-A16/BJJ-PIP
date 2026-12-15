import { Button, Table, } from "antd";
import { type Technique, type TechniqueTableProps } from "../../../../types/technique";
import { useNavigate } from "react-router-dom";

export function TechniqueTable ({
    currentPage,
    techniques,
    handleChange,
    loading,
    techniqueTableColumns
    }: TechniqueTableProps
) {
    
    const navigate = useNavigate();
    return(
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
    )
}