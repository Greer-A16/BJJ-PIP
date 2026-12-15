import { Button, Modal, Table } from "antd";
import { useCreateSequenceSteps } from "../../../hooks/SequenceSteps/useCreateSequenceSteps";
import { SequenceStepsForm } from "./SequenceStepsForm";

function CreateSequenceSteps() {

    const {
        techniques,
        handleCloseModal,
        showModal,
        isModalOpen,
        steps,
        handleSaveSteps,
        stepForm,
        isSubmitting,
        handleCreateSequenceStep,
        selectedTechniqueId,
        setSelectedTechniqueId
    } = useCreateSequenceSteps();    

    const stepColumns = [
        {
            title: "Technique",
            dataIndex: "name",
            key: "name"
        },
        {
            title: "Notes",
            dataIndex: "notes",
            key: "notes"
        },
    ]
    return(
        <>
            <h1 style={{ marginTop: 24}}>Techniques</h1>
            <Table
                columns={stepColumns}
                dataSource={steps}
                rowKey="_id"
                style={{ marginTop: 24 }}
                scroll={{ x: "max-content" }}
                pagination={false}
                locale={{ emptyText: "No Steps Yet" }}
                footer={() => (
                    <Button
                        type="primary"
                        onClick={showModal}
                    >
                        Add New Step
                    </Button>
                )}

            >
            </Table>
            <Button
                type="primary"
                onClick={handleSaveSteps}
            >
                Save Steps
            </Button>

            <Modal
                open={isModalOpen}
                onCancel={handleCloseModal}
            >
                <h3>Add Step</h3>
                <SequenceStepsForm
                    form={stepForm}
                    isSubmitting={isSubmitting}
                    techniques={techniques}
                    onSubmit={handleCreateSequenceStep}
                    selectedTechniqueId={selectedTechniqueId}
                    setSelectedTechniqueId={setSelectedTechniqueId}
                />

            </Modal>
        </>
    )
}

export default CreateSequenceSteps