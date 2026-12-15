import { Button, Card, Divider } from "antd";
import { useMatch } from "../../../hooks/Matches/useMatch";
import MatchDetailsCard from "./MatchDetailsCard";
import MatchVideoUpload from "./MatchVideoUpload";
import CreateAnalysisModal from "./CreateAnalysisModal";
import MatchAnalysisList from "./MatchAnalysisList";

function ViewMatch() {
    const {
        match,
        analyses,
        analysisModalOpen,
        selectedFile,
        setSelectedFile,
        setAnalysisModalOpen,
        handleUpload,
        handleCreateAnalysis
    } = useMatch();

    if (!match) {
        return <div>Loading...</div>;
    }

    return (
        <>
            <MatchDetailsCard match={match} />

            <MatchVideoUpload
                selectedFile={selectedFile}
                setSelectedFile={setSelectedFile}
                handleUpload={handleUpload}
            />

            <Divider />

            <Card
                title="Match Analyses"
                extra={
                    <Button
                        type="primary"
                        onClick={() =>
                            setAnalysisModalOpen(true)
                        }
                    >
                        Create Analysis
                    </Button>
                }
            >
                <MatchAnalysisList
                    analyses={analyses}
                />
            </Card>

            <CreateAnalysisModal
                open={analysisModalOpen}
                onClose={() =>
                    setAnalysisModalOpen(false)
                }
                onSubmit={handleCreateAnalysis}
            />
        </>
    );
}

export default ViewMatch;