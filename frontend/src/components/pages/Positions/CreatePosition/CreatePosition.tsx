import { Button, Col, Form, Input, message, Row, Select } from "antd";
import { createPosition } from "../../../../services/positionService";
import { useNavigate } from "react-router-dom";
import type { Position } from "../../../../types/position";


function CreatePosition() {

    const [positionForm] = Form.useForm();
    
    const navigate = useNavigate();
    
    const handleCreatePosition = async (values: Position) => {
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
                                        <Select
                                            placeholder="Select Attire"
                                            options={[
                                                { label: "Gi", value: "Gi"},
                                                { label: "No-Gi", value: "No-Gi"},
                                                { label: "Mixed", value: "Mixed"},
                                            ]}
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
                                        <Select
                                            placeholder="Select Type"
                                            options={[
                                                { label: "Bottom Guard", value: "Bottom Guard"},
                                                { label: "Guard Off Balance", value: "Guard Off Balance"},
                                                { label: "Back Control Top", value: "Back Control Top"},
                                                { label: "Top Pin", value: "Top Pin"},
                                                { label: "Top Guard", value: "Top Guard"},
                                                { label: "Bottom Pin", value: "Bottom Pin"},
                                                { label: "Bottom Leg Entanglement", value: "Bottom Leg Entanglement"},
                                                { label: "Wrestling", value: "Wrestling"},
                                                { label: "Submission Position", value: "Submission Position"},
                                                { label: "Submission Hold", value: "Submission Hold"},
                                                { label: "Defending Subsmission", value: "Defending Subsmission"},
                                                { label: "Top Leg Entanglement", value: "Top Leg Entanglement"},
                                            ]}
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