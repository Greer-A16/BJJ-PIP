import { Button, Col, Form, Input, message, Row } from "antd";
import { createSequence } from "../../../../services/sequenceService"
import { useNavigate } from "react-router-dom";


function CreateSequence() {

    const [sequenceForm] = Form.useForm();
    const navigate = useNavigate();
    
    const handleCreateSequence = async (values: any) => {
        try {
            const newSequence = await createSequence(values);
            console.log("Created Sequence", newSequence);

            message.success("Sequence created successfully");

            navigate(`/sequences/steps/create/${newSequence.id}`)
        } catch (error) {
            console.error(error);
            message.error("Failed to create sequence")
        }
    };

    return (
        <>
            <Row>
                <Col span={12}>
                    <h1>Create Sequences</h1>
                </Col>
                <Col span={10}></Col>
                <Col span={2}>
                    <Button
                        onClick={() => navigate("/sequences")}
                    >
                        Back
                    </Button>
                </Col>
            </Row>

            <Form
                form={sequenceForm}
                layout="vertical"
                style={{ marginTop: 24}}
                onFinish={handleCreateSequence}
            >
                <Row>
                    <Col span={15}>
                        <div className="form-container">
                            <h2 style={{ color: "black"}}>Sequence</h2>
                            <Row gutter={16}>
                                <Col xs={24} md={12}>
                                    <Form.Item
                                        name={"name"}
                                        label="Name"
                                        rules={[{ required: true}]}
                                    >
                                        <Input
                                            placeholder="Position Name"
                                        />
                                    </Form.Item>
                                </Col>
                            </Row>
                            <Row gutter={16}>
                                <Col xs={24} md={12}>
                                    <Form.Item
                                        name={"description"}
                                        label="Description"
                                        rules={[{ required: true}]}
                                    >
                                        <Input.TextArea
                                            placeholder="Position Description"
                                        />
                                    </Form.Item>
                                </Col>
                            </Row>
                            <Row gutter={16}>
                                <Col xs={24} md={12}>
                                    <Form.Item
                                        name={"attire"}
                                        label="Attire"
                                        rules={[{ required: true}]}
                                    >
                                        <Input
                                            placeholder="Position Attire"
                                        />
                                    </Form.Item>
                                </Col>
                            </Row>
                            <Row gutter={16}>
                                <Col xs={24} md={12}>
                                    <Form.Item
                                        name={"sequence_type"}
                                        label="Sequence Type"
                                        rules={[{ required: true}]}
                                    >
                                        <Input
                                            placeholder="Sequence Type"
                                        />
                                    </Form.Item>
                                </Col>
                            </Row>
                            <Row gutter={16}>
                                <Col xs={24} md={12}>
                                    <Button
                                        type="primary"
                                        htmlType="submit"
                                    >
                                        Create Sequence
                                    </Button>
                                </Col>
                            </Row>
                        </div>
                    </Col>
                </Row>
            </Form>
        </>
    )
}

export default CreateSequence;