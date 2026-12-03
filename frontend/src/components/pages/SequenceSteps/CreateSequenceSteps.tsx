import { Button, Col, Form, Input, Modal, Row, Select, Table } from "antd";
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import type {Technique} from "../../../types/technique";
import type { SequenceStepTable } from "../../../types/sequence_steps";
import { getTechniques } from "../../../services/techniqueService";
import { createSequenceStep } from "../../../services/sequenceStepsService";


function CreateSequenceSteps() {
    const [stepForm] = Form.useForm();
    const navigate = useNavigate();
    const { sequenceId} = useParams();
    const [techniques, setTechniques] = useState<Technique[]>([]);
    const [selectedTechniqueId, setSelectedTechniqueId] = useState<string | null>(null);
    const [steps, setSteps] = useState<SequenceStepTable[]>([]);
    const [isSequenceStepsModalOpen, setIsSequenceStepsModalOpen] = useState(false);

    const handleGetTechniques = async () => {
        try {
            const data = await getTechniques();
            setTechniques(data)
        } catch (error) {
            console.error(error);
        }
    }

    const handleCreateSequenceStep = async (values: any) => {
        const selectedTechnique = techniques.find(
            t => t._id === selectedTechniqueId
        );

        if (!selectedTechnique) return;

        const newStep: SequenceStepTable = {
            _id: crypto.randomUUID(), // temporary frontend id
            sequence_id: sequenceId!,
            technique_id: selectedTechnique._id,
            name: selectedTechnique.name,
            notes: values.notes,
            step_no: steps.length + 1
        };

        setSteps(prev => [...prev, newStep]);

        stepForm.resetFields();
        setSelectedTechniqueId(null);
        setIsSequenceStepsModalOpen(false);
    };

    const showStepModal = () => {
        setIsSequenceStepsModalOpen(true);
        handleGetTechniques();
    }

    const handleCloseStepModal = () => {
        setIsSequenceStepsModalOpen(false);
    }

    const handleSaveSteps = async () => {
        try {
            for (const step of steps) {
                await createSequenceStep({
                    sequence_id: step.sequence_id,
                    technique_id: step.technique_id,
                    notes: step.notes,
                    step_no: step.step_no
                });
            }

            navigate("/sequences");
        } catch (error) {
            console.error(error);
        }
    };
    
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
                        onClick={showStepModal}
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
                open={isSequenceStepsModalOpen}
                onCancel={handleCloseStepModal}
            >
                <h3>Add Step</h3>
                <Form
                    form={stepForm}
                    layout="vertical"
                    style={{ marginTop: 24}}
                    onFinish={handleCreateSequenceStep}
                >
                    <Row>
                        <Col span={24}>
                            <div className="form-container">
                                <h2 style={{ color: "black"}}>Techniques</h2>
                                <Row gutter={16}>
                                    <Col span={24}>
                                        <Form.Item>
                                            <h3>Technique</h3>
                                            <Select
                                                showSearch
                                                optionFilterProp="label"
                                                placeholder="Select a technique"
                                                style={{ width: "100%" }}
                                                value={selectedTechniqueId}
                                                onChange={(value) =>
                                                    setSelectedTechniqueId(value)
                                                }
                                                options={techniques.map(technique => ({
                                                    label: technique.name,
                                                    value: technique._id
                                                }))}
                                            />
                                        </Form.Item>

                                        <Form.Item
                                            name={"notes"}
                                            label="Notes"
                                        >
                                            <Input
                                                placeholder="Step Notes"
                                            />
                                        </Form.Item>
                                    </Col>
                                </Row>
                            </div>
                        </Col>
                    </Row>
                    <Button
                        type="primary"
                        htmlType="submit"
                        style={{ marginTop: 24}}
                    >
                        Add Step
                    </Button>
                </Form>   

            </Modal>
        </>
    )
}

export default CreateSequenceSteps