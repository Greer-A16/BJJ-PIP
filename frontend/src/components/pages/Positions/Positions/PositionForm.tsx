import { Button, Col, Form, Input, Row, Select } from "antd";
import type { CreatePositionRequest } from "../../../../types/position";
import { useNavigate } from "react-router-dom";

const { TextArea } = Input;

interface PositionFormProps {
    initialValues?: CreatePositionRequest;
    loading?: boolean;
    submitText: string;
    onSubmit: (values: CreatePositionRequest) => Promise<void>;
}

export function PositionForm({
    initialValues,
    loading,
    submitText,
    onSubmit
}: PositionFormProps) {

    const navigate = useNavigate();
    return (
        <Form
            layout="vertical"
            initialValues={initialValues}
            onFinish={onSubmit}
        >
            <div className="form-container">
                <Form.Item
                    label="Name"
                    name="name"
                    rules={[
                        {
                            required: true,
                            message: "Please enter a name"
                        }
                    ]}
                >
                    <Input />
                </Form.Item>

                <Form.Item
                    label="Description"
                    name="description"
                >
                    <TextArea rows={4} />
                </Form.Item>

                <Form.Item
                    label="Attire"
                    name="attire"
                    rules={[
                        {
                            required: true,
                            message: "Please select attire"
                        }
                    ]}
                >
                    <Select
                        options={[
                            {
                                label: "Gi",
                                value: "Gi"
                            },
                            {
                                label: "No-Gi",
                                value: "No-Gi"
                            },
                            {
                                label: "Mixed",
                                value: "Mixed"
                            }
                        ]}
                    />
                </Form.Item>

                <Form.Item
                    label="Position Type"
                    name="position_type"
                    rules={[
                        {
                            required: true,
                            message: "Please select a position type"
                        }
                    ]}
                >
                    <Select
                        options={[
                            {
                                label: "Bottom Guard",
                                value: "Bottom Guard"
                            },
                            {
                                label: "Top Guard",
                                value: "Top Guard"
                            },
                            {
                                label: "Top Pin",
                                value: "Top Pin"
                            }
                        ]}
                    />
                </Form.Item>
                <div>
                    <Row>
                        <Col span={3}>
                            <Button
                                type="primary"
                                htmlType="submit"
                                loading={loading}
                            >
                                {submitText}
                            </Button>
                        </Col>

                        <Col span={1}>
                            <Button
                                onClick={(() => navigate("/positions"))}
                            >Cancel</Button>
                        </Col>
                    </Row>
                </div>
            </div>
        </Form>
    );
}