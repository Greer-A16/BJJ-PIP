import { createTrainingSession } from "../../../services/trainingService";
import {Button,Col,DatePicker,Form,Input,InputNumber,Modal,Row,Select,Table,message} from "antd";
import type { Dayjs } from "dayjs";
import { useState } from "react";
import type { Technique } from "../../../types/technique";
import { getTechniques } from "../../../services/techniqueService";
import { createTrainingSessionTechnique } from "../../../services/trainingSessionService";
import { useNavigate } from "react-router-dom";
import { LoadingScreen } from "../../layout/LoadingScreen";

const generateSessionName = (
    sessionDate: Dayjs,
    attire: string,
    sessionType: string
): string => {

    const day = sessionDate.format("dddd");

    const hour = sessionDate.hour();
    const minute = sessionDate.minute();

    const totalMinutes = hour * 60 + minute;

    const timeOfDay =
        totalMinutes <= 720
            ? "Morning"
            : totalMinutes <= 1019
                ? "Afternoon"
                : "Evening";

    return `${day} ${timeOfDay} ${attire} ${sessionType}`;
};

function CreateTrainingSession() {
    const [form] = Form.useForm();
    const [ loading, setLoading] = useState(true);

    const [techniques, setTechniques] = useState<Technique[]>([]);
    const [selectedTechniqueId, setSelectedTechniqueId] = useState<string | null>(null);
    
    const [existingTechniques, setExistingTechniques] = useState<Technique[]>([]);
    const sessionDate = Form.useWatch("session_date", form);
    const attire = Form.useWatch("attire", form);
    const sessionType = Form.useWatch("session_type", form);
    const [ isTechniqueModalOpen, setIsTechniqueModalOpen] = useState(false);

    const navigate = useNavigate();
    const generatedName =
        sessionDate && attire && sessionType
            ? generateSessionName(sessionDate, attire, sessionType)
            : "";

    const handleCreateTrainingSession = async (values: any) => {
        console.log("Training session data:", values);
        try {
            
            const payload = {
                ...values,
                session_date: values.session_date.toISOString(),
                session_type: generatedName
            };

            // Step 1: Create training session
            const newSession = await createTrainingSession(payload);
            
            // Step 2: Get new training session ID
            const trainingSessionId = newSession._id;

            // Step 3: Create relationships for selected techniques
            for (const technique of techniques) {
                await createTrainingSessionTechnique({
                    training_session_id: trainingSessionId,
                    technique_id: technique._id
                });
            }

            message.success("Training session created successfully");

        } catch (error) {
            console.error(error);
            message.error("Failed to create training session");
        }
    };

    const showTechniqueModal = () => {
        setIsTechniqueModalOpen(true)
        handleGetTechniques();
    }

    const handleGetTechniques = async () => {
        try {
            const data = await getTechniques();
            setExistingTechniques(data)
            setLoading(false)
        } catch (error) {
            console.error(error);
        }
    }

    const handleAddTechnique = () => {
        if (!selectedTechniqueId) return;

        const techniqueToAdd = existingTechniques.find(
            t => t._id === selectedTechniqueId
        );

        if (!techniqueToAdd) return;

        setTechniques(prev => {
            const alreadyExists = prev.some(
                t => t._id === techniqueToAdd._id
            );

            if (alreadyExists) {
                message.warning("Technique already added");
                return prev;
            }

            return [...prev, techniqueToAdd];
        });

        setSelectedTechniqueId(null);
        setIsTechniqueModalOpen(false);
    };
    const handleCloseTechniqueModal = () => {
        setIsTechniqueModalOpen(false)
    }
    

    const techniqueColumns = [
        {
            title: "Technique",
            dataIndex: "name",
            key: "name"
        },
        {
            title: "Description",
            dataIndex: "description",
            key: "description"
        },
        {
            title: "Attire",
            dataIndex: "attire",
            key: "attire"
        },
        {
            title: "Starting Position",
            dataIndex: "starting_position",
            key: "starting_position"
        },
        {
            title: "Ending Position",
            dataIndex: "ending_position",
            key: "ending_position"
        },
        {
            title: "Actions",
            key: "actions",
            render: (_: unknown, record: Technique) => (
                <Button
                    danger
                    onClick={() => handleRemoveTechnique(record._id)}
                >
                    Remove
                </Button>
            )
        }
    ];

    const handleRemoveTechnique = (techniqueId: string) => {
        setTechniques(prev =>
            prev.filter(technique => technique._id !== techniqueId)
        );
    };

    return (
        <>
            <Row>
                <Col span={12}>
                    <h1>Create Training Session</h1>
                </Col>
                <Col span={10}></Col>
                <Col span={2}>
                    <Button
                        onClick={() => navigate("/training-sessions")}
                    >
                        Back
                    </Button>
                </Col>
            </Row>
        
            <Form
                form={form}
                layout="vertical"
                onFinish={handleCreateTrainingSession}
                style={{marginTop: 24}}
            >
                <Row>
                    <Col span={15}>
                        <div className="form-container">
                            <h2 style={{ color: "black"}}>Training Session</h2>
                            <Row gutter={16}>
                                <Col xs={24} md={12}>
                                
                                    <Form.Item
                                        name="session_type"
                                        label="Session Type"
                                        rules={[{ required: true }]}
                                    >
                                        <Select
                                            placeholder="Select session type"
                                            options={[
                                                { value: "Class", label: "Class" },
                                                { value: "Open Mat", label: "Open Mat" },
                                                { value: "Private", label: "Private" },
                                                { value: "Competition", label: "Competition" }
                                            ]}
                                        />
                                    </Form.Item>
                                </Col>

                                <Col xs={24} md={12}>
                                    <Form.Item
                                        name="attire"
                                        label="Attire"
                                        rules={[{ required: true }]}
                                    >
                                        <Select
                                            placeholder="Select attire"
                                            options={[
                                                { value: "Gi", label: "Gi" },
                                                { value: "No-Gi", label: "No-Gi" },
                                                { value: "Mixed", label: "Mixed" }
                                            ]}
                                        />
                                    </Form.Item>
                                </Col>
                            </Row>

                            <Row gutter={16}>
                                <Col xs={24} md={12}>
                                    <Form.Item
                                        name="session_date"
                                        label="Session Date"
                                        rules={[{ required: true }]}
                                    >
                                        <DatePicker
                                            style={{ width: "100%" }}
                                            showTime={{ format: "HH:mm", minuteStep: 30 }}
                                            format="DD/MM/YYYY HH:mm"
                                        />
                                    </Form.Item>
                                </Col>

                                <Col xs={24} md={12}>
                                    <Form.Item
                                        name="duration_minutes"
                                        label="Duration (Minutes)"
                                        rules={[{
                                            required: true,
                                            message: "Please enter session duration"
                                        }]}
                                    >
                                        <InputNumber
                                            min={1}
                                            style={{ width: "100%" }}
                                            placeholder="Enter duration in minutes"
                                        />
                                    </Form.Item>
                                </Col>
                            </Row>

                            <Row gutter={16}>
                                <Col span={24}>
                                    <Form.Item
                                        name="notes"
                                        label="Notes"
                                    >
                                        <Input.TextArea
                                            rows={4}
                                            placeholder="Enter training session notes"
                                        />
                                    </Form.Item>
                                </Col>
                            </Row>

                            <Row gutter={16}>
                                <Col xs={24} md={12}>
                                    <Form.Item
                                        name="class_session_id"
                                        label="Class Session ID"
                                    >
                                        <Input
                                            placeholder="Optional class session ID"
                                        />
                                    </Form.Item>
                                </Col>

                                <Col xs={24} md={12}>
                                    <Form.Item
                                        name="gym_id"
                                        label="Gym ID"
                                    >
                                        <Input
                                            placeholder="Optional gym ID"
                                        />
                                    </Form.Item>
                                </Col>
                            </Row>
                            <Button
                                type="primary"
                                htmlType="submit"
                            >
                                Create Training Session
                            </Button>
                        </div>
                    </Col>
                    <Col span={1}></Col>
                    <Col span={8}>
                        <div className="form-container">
                            <h2 style={{color: "black"}}>Summary</h2>
                            {generatedName && (
                                <Form.Item label="Training Session Name">
                                    <Input
                                        value={generatedName}
                                        readOnly
                                    />
                                </Form.Item>
                            )}
                        </div>
                    </Col>
                </Row>
            </Form>

            {/* Currently adding techniques table */}
            
            <h1 style={{ marginTop: 24}}>Techniques</h1>
            <Table
                columns={techniqueColumns}
                dataSource={techniques}
                rowKey="_id"
                style={{ marginTop: 24 }}
                scroll={{ x: "max-content" }}
                pagination={false}
                locale={{ emptyText: "No Techniques Yet" }}
                footer={() => (
                    <Button
                        type="primary"
                        onClick={showTechniqueModal}
                    >
                        Add New Technique
                    </Button>
                )}
            />

            <Modal
                open={isTechniqueModalOpen}
                onCancel={handleCloseTechniqueModal}
            >
                <>
                    {loading && (
                        LoadingScreen()
                    )}
                    {!loading && (
                        <>
                            <h3>Existing Techniques:</h3>
                            <Select
                                showSearch
                                optionFilterProp="label"
                                placeholder="Select a technique"
                                style={{ width: "100%" }}
                                value={selectedTechniqueId}
                                onChange={(value) =>
                                    setSelectedTechniqueId(value)
                                }
                                options={existingTechniques.map(technique => ({
                                    label: technique.name,
                                    value: technique._id
                                }))}
                            />
                            <Button
                                type="primary"
                                onClick={handleAddTechnique}
                            >
                                Add Technique
                            </Button>
                        </>
                    )}
                </>
            </Modal>
        </>
    );
}

export default CreateTrainingSession;