import {
    Button,
    Col,
    DatePicker,
    Form,
    Input,
    InputNumber,
    Row,
    Select,
} from "antd";

import { ATTIRE_OPTIONS, SESSION_TYPE_OPTIONS } from "../../../../types/trainingSession"

import type { TrainingSessionFormProps } from "../../../../types/trainingSession";

export function TrainingSessionForm({
    form,
    isSubmitting,
    onSubmit,
    mode
}: TrainingSessionFormProps) {
    return (
        <div className="form-container">
            <Form
                form={form}
                layout="vertical"
                onFinish={onSubmit}
            >
                <Row gutter={16}>
                    <Col xs={24} md={12}>
                        <Form.Item
                            name="session_type"
                            label="Session Type"
                            rules={[{
                                required: true,
                                message: "Please select a session type",
                            }]}
                        >
                            <Select
                                placeholder="Select session type"
                                options={SESSION_TYPE_OPTIONS}
                            />
                        </Form.Item>
                    </Col>

                    <Col xs={24} md={12}>
                        <Form.Item
                            name="attire"
                            label="Attire"
                            rules={[{
                                required: true,
                                message: "Please select an attire",
                            }]}
                        >
                            <Select
                                placeholder="Select attire"
                                options={ATTIRE_OPTIONS}
                            />
                        </Form.Item>
                    </Col>
                </Row>

                <Row gutter={16}>
                    <Col xs={24} md={12}>
                        <Form.Item
                            name="session_date"
                            label="Session Date"
                            rules={[{
                                required: true,
                                message: "Please select a session date",
                            }]}
                        >
                            <DatePicker
                                style={{ width: "100%" }}
                                showTime={{
                                    format: "HH:mm",
                                    minuteStep: 30,
                                }}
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
                                message: "Please enter session duration",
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

                <Form.Item name="notes" label="Notes">
                    <Input.TextArea
                        rows={4}
                        placeholder="Enter training session notes"
                    />
                </Form.Item>

                <Row gutter={16}>
                    <Col xs={24} md={12}>
                        <Form.Item
                            name="class_session_id"
                            label="Class Session ID"
                        >
                            <Input placeholder="Optional class session ID" />
                        </Form.Item>
                    </Col>

                    <Col xs={24} md={12}>
                        <Form.Item name="gym_id" label="Gym ID">
                            <Input placeholder="Optional gym ID" />
                        </Form.Item>
                    </Col>
                </Row>

                <Button
                    type="primary"
                    htmlType="submit"
                    loading={isSubmitting}
                >
                    {mode === "create"
                        ? "Create Training Session"
                        : "Save Changes"}
                </Button>

            </Form>
        </div>
    );
}