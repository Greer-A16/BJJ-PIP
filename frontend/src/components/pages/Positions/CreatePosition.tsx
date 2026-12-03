import { Button, Col, Form, Input, message, Row } from "antd";
import { createPosition } from "../../../services/positionService";
import { useNavigate } from "react-router-dom";


function CreatePosition() {

    const [positionForm] = Form.useForm();
    
    const navigate = useNavigate();
    
    const handleCreatePosition = async (values: any) => {
        try {
            const newPosition = await createPosition(values);

            console.log("Created position", newPosition);

            message.success("Position created successfully");

            navigate("/positions")
        } catch (error) {
            console.error(error);
            message.error("Failed to create position")
        }
    }

    return(
        <>

            <Row>
                <Col span={12}>
                    <h1>Create Position</h1>
                </Col>
                <Col span={10}></Col>
                <Col span={2}>
                    <Button
                        onClick={() => navigate("/positions")}
                    >
                        Back
                    </Button>
                </Col>
            </Row>
        

            <Form
                form={positionForm}
                layout="vertical"
                style={{marginTop: 24}}
                onFinish={handleCreatePosition}
            >
        
                <Row>
                    <Col span={15}>
                        <div className="form-container">
                            <h2 style={{ color: "black"}}>Positions</h2>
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
                                        name={"position_type"}
                                        label="Position Type"
                                        rules={[{ required: true}]}
                                    >
                                        <Input
                                            placeholder="Position Type"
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
                                        Create Position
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

export default CreatePosition;