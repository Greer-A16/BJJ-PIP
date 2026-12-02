import { createTrainingSession } from "../../../services/trainingService";
import {Button,Col,DatePicker,Form,Input,InputNumber,Row,Select,message} from "antd";
import type { Dayjs } from "dayjs";
import type {CreateTrainingSessionData} from "../../../types/trainingSession";

interface TrainingSessionFormValues
    extends Omit<CreateTrainingSessionData, "session_date"> {
    session_date: Dayjs;
}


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

    const sessionDate = Form.useWatch("session_date", form);
    const attire = Form.useWatch("attire", form);
    const sessionType = Form.useWatch("session_type", form);

    const generatedName =
        sessionDate && attire && sessionType
            ? generateSessionName(sessionDate, attire, sessionType)
            : "";

    const handleCreateTrainingSession = async (values: TrainingSessionFormValues) => {
        try {

            // Generate the session name
            const sessionName = generateSessionName(
                values.session_date,
                values.attire,
                values.session_type
            );

            const result = await createTrainingSession({
                ...values,
                session_type: sessionName,
                session_date: values.session_date.toISOString()
            });

            message.success("Training session created successfully");

            console.log("Created training session:", result);

        } catch (error) {

            message.error("Failed to create training session");

            console.error(error);

        }
    };

    return (
        <>
            <Form
                form={form}
                layout="vertical"
                onFinish={handleCreateTrainingSession}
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
            {/* Add Technique ( modal?) */}
            {/* Add Position Modal */}
        </>
    );
}

export default CreateTrainingSession;