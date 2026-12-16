import { useState } from "react"
import { techniqueColumns, type Technique } from "../../../../types/technique"
import { type TableProps,} from "antd";

import { LoadingScreen } from "../../../layout/LoadingScreen";
import { useColumnSearch } from "../../../hooks/useColumnSearch";
import { useTechniques } from "../../../hooks/Techniques/useTechniques";
import { TechniqueTable } from "./TechniqueTable";

type OnChange = NonNullable<TableProps<Technique>['onChange']>;
type Filters = Parameters<OnChange>[1];

function Techniques() {
    const [ currentPage, setCurrentPage] = useState(1);
    const { techniques, loading, fetchTechniques} = useTechniques();
    const [filteredInfo, setFilteredInfo] = useState<Filters>({});
    const { getColumnSearchProps } = useColumnSearch<Technique>();
    const techniqueTableColumns = techniqueColumns({ filteredInfo, getColumnSearchProps})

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
                    <h1>Techniques</h1>
                    <TechniqueTable 
                        currentPage={currentPage}
                        techniques={techniques}
                        handleChange={handleChange}
                        loading={loading}
                        techniqueTableColumns={techniqueTableColumns}
                        fetchtechnique={fetchTechniques}
                    />
                    
                </>
            )}
        </>
    )
}

export default Techniques;