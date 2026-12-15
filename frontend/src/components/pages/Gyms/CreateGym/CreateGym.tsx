import { Button, Col, Form, Input, message, Row } from "antd";
import { useNavigate } from "react-router-dom";
import { createNewGym } from "../../../../services/gymService";



function CreateGym() {
    const [gymForm] = Form.useForm();
    const navigate = useNavigate();

    const handleCreateGym = async (values: any) => {
        try {
            const newGym = await createNewGym(values);
            console.log("Created Gym: ", newGym)

            message.success("Gym Created Successfully");

            navigate('/my-gyms')
        } catch (error) {
            console.error(error);
            message.error("Failed to create gym")
        }
    };

    return(

        <>
            <Row>
                <Col span={12}>
                    <h1>Create Gym</h1>
                </Col>
                <Col span={10}></Col>
                <Col span={2}>
                    <Button
                        onClick={() => navigate("/my-gyms")}
                    >
                        Back
                    </Button>
                </Col>
            </Row>

            <Form
                form={gymForm}
                layout="vertical"
                style={{ marginTop: 24}}
                onFinish={handleCreateGym}
            >
                <Row>
                    <Col span={15}>
                        <div className="form-container">
                            <h2 style={{ color: "black"}}>Gym</h2>
                            <Row gutter={16}>
                                <Col xs={24} md={12}>
                                    <Form.Item
                                        name={"name"}
                                        label="Gym Name"
                                        rules={[{ required: true}]}
                                    >
                                        <Input
                                            placeholder="Gym Name"
                                        />
                                    </Form.Item>
                                </Col>
                            </Row>
                            <Row gutter={16}>
                                <Col xs={24} md={12}>
                                    <Form.Item
                                        name={"address"}
                                        label="Address"
                                    >
                                        <Input
                                            placeholder="Position Address"
                                        />
                                    </Form.Item>
                                </Col>
                            </Row>
                            <Row gutter={16}>
                                <Col xs={24} md={12}>
                                    <Form.Item
                                        name={"postcode"}
                                        label="Postcode"
                                    >
                                        <Input
                                            placeholder="Position Postcode"
                                        />
                                    </Form.Item>
                                </Col>
                            </Row>
                            <Row gutter={16}>
                                <Col xs={24} md={12}>
                                    <Form.Item
                                        name={"access_code"}
                                        label="Access Code"
                                    >
                                        <Input
                                            placeholder="Gym Access Code "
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
                                        Create Gym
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

export default CreateGym;