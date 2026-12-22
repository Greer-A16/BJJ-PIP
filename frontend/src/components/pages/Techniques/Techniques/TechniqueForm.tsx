
import { Button, Col, Form, Input, Row, Select } from "antd";
import { ATTIRE_OPTIONS, TECHNIQUE_TYPE_OPTIONS, type TechniqueFormProps } from "../../../../types/technique";
import { useNavigate } from "react-router-dom";

export function TechniqueForm({
    form,
    positions,
    submitText,
    isSubmitting,
    onSubmit
}: TechniqueFormProps) {
    const navigate = useNavigate();
    return (
        <Form
            form={form}
            layout="vertical"
            style={{ marginTop: 24 }}
            onFinish={onSubmit}
        >
            <Row>
                <Col span={15}>
                    <div className="form-container">
                        <Row gutter={16}>
                            <Col xs={24} md={12}>
                                <Form.Item
                                    name="name"
                                    label="Name"
                                    rules={[{ required: true, message: "Please enter a technique name" }]}
                                >
                                    <Input placeholder="Technique Name" />
                                </Form.Item>
                            </Col>
                        </Row>

                        <Row gutter={16}>
                            <Col xs={24} md={12}>
                                <Form.Item
                                    name="starting_position"
                                    label="Starting Position"
                                    rules={[{ required: true, message: "Please select a starting position" }]}
                                >
                                    <Select
                                        showSearch
                                        optionFilterProp="label"
                                        placeholder="Select a position"
                                        options={positions.map(position => ({
                                            label: position.name,
                                            value: position._id
                                        }))}
                                    />
                                </Form.Item>
                            </Col>

                            <Col xs={24} md={12}>
                                <Form.Item
                                    name="ending_position"
                                    label="Ending Position"
                                    rules={[{ required: true, message: "Please select an ending position" }]}
                                >
                                    <Select
                                        showSearch
                                        optionFilterProp="label"
                                        placeholder="Select a position"
                                        options={positions.map(position => ({
                                            label: position.name,
                                            value: position._id
                                        }))}
                                    />
                                </Form.Item>
                            </Col>
                        </Row>

                        <Row gutter={16}>
                            <Col xs={24} md={12}>
                                <Form.Item
                                    name="attire"
                                    label="Attire"
                                    rules={[{ required: true, message: "Please select an attire" }]}
                                >
                                    <Select
                                        placeholder="Select Attire"
                                        options={ATTIRE_OPTIONS}
                                    />
                                </Form.Item>
                            </Col>

                            <Col xs={24} md={12}>
                                <Form.Item
                                    name="technique_type"
                                    label="Technique Type"
                                    rules={[{ required: true, message: "Please select a technique type" }]}
                                >
                                    <Select
                                        placeholder="Select Technique Type"
                                        options={TECHNIQUE_TYPE_OPTIONS}
                                    />
                                </Form.Item>
                            </Col>
                        </Row>

                        <Row gutter={16}>
                            <Col xs={24} md={12}>
                                <Form.Item
                                    name="description"
                                    label="Description"
                                >
                                    <Input.TextArea
                                        rows={4}
                                        placeholder="Enter technique description"
                                    />
                                </Form.Item>
                            </Col>
                        </Row>
                        <div>
                            <Row>
                                <Col span={5}>
                                    <Button
                                        type="primary"
                                        htmlType="submit"
                                        loading={isSubmitting}
                                    >
                                        {submitText}
                                    </Button>
                                </Col>
                                <Col span={1}>
                                    <Button
                                        onClick={(() => navigate("/techniques"))}
                                    >
                                        Cancel
                                    </Button>

                                </Col>
                            </Row>
                        </div>
                        
                    </div>
                </Col>
            </Row>
        </Form>
    );
}
