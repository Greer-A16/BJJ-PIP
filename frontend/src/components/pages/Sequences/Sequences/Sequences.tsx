import { LoadingScreen } from "../../../layout/LoadingScreen";
import { useSequences } from "../../../hooks/Sequences/useSequences";
import { SequenceTable } from "./SequenceTable";

function Sequences() {

    const {sequences, loadingSequences, loadingSequenceSteps, fetchSequenceSteps, sequenceSteps, loading} = useSequences()

    return (
        <>
            {loading && (
                LoadingScreen()
            )}
            {!loading && (
                <>
                    <h1>Sequences</h1>
                    <SequenceTable 
                        sequences={sequences}
                        loadingSequences={loadingSequences}
                        loadingSequenceSteps={loadingSequenceSteps}
                        fetchSequenceSteps={fetchSequenceSteps}
                        sequenceSteps={sequenceSteps}
                    />
                </>
            )}
        </>
    )
}

export default Sequences;