import { Button, Col, Form, Input, message, Row, Select } from "antd";
import { createTechnique } from "../../../services/techniqueService";
import { getPositions } from "../../../services/positionService";
import { useEffect, useState } from "react";
import type { Position } from "../../../types/position";
import { useNavigate } from "react-router-dom";


function CreateTechnique() {

    const [techniqueForm] = Form.useForm();
    const [existingPositions, setExistingPositions] = useState<Position[]>([]);
    const [selectedPositionId, setSelectedPositionId] = useState<string | null>(null);
    
    const navigate = useNavigate();
    const handleCreateTechnique = async (values: any) => {
        console.log(values)
        try {
            const newTechnique = await createTechnique(values);

            console.log("Created technique:", newTechnique);

            message.success("Technique created successfully");
        } catch (error) {
            console.error(error);
            message.error("Failed to create technique");
        } finally {
            navigate("/techniques")
        }
    };
    
    

    useEffect(() => {
        const handleGetPositions = async () => {
            try {
                const data = await getPositions();
                setExistingPositions(data)
            } catch (error) {
                console.error(error);
            }
        }
        handleGetPositions();
    }, [])
    return(
        <>   
            <Row>
                <Col span={12}>
                    <h1>Create Technique</h1>
                </Col>
                <Col span={10}></Col>
                <Col span={2}>
                    <Button
                        onClick={() => navigate("/techniques")}
                    >
                        Back
                    </Button>
                </Col>
            </Row> 
            <Form
                form={techniqueForm}
                layout="vertical"
                style={{ marginTop: 24}}
                onFinish={handleCreateTechnique}

            >
                <Row>
                    <Col span={15}>
                        <div className="form-container">
                            <h2 style={{ color: "black"}}>Techniques</h2>
                            <Row gutter={16}>
                                <Col xs={24} md={12}>
                                    <Form.Item
                                        name={"name"}
                                        label="Name"
                                        rules={[{ required: true}]}
                                    >
                                        <Input
                                            placeholder="Technique Name"
                                        />
                                    </Form.Item>
                                </Col>
                                
                            </Row>
                            <Row gutter={16}>
                                <Col xs={24} md={12}>
                                    <Form.Item
                                        name="starting_position"
                                        label="Starting Position"
                                        rules={[{ required: true }]}
                                    >
                                        <Select
                                            showSearch
                                            optionFilterProp="label"
                                            placeholder="Select a position"
                                            style={{ width: "100%" }}
                                            value={selectedPositionId}
                                            onChange={(value) =>
                                                setSelectedPositionId(value)
                                            }
                                            options={existingPositions.map(position => ({
                                                label: position.name,
                                                value: position._id
                                            }))}
                                        />
                                    </Form.Item>
                                </Col>
                                <Col xs={24} md={12}>
                                    <Form.Item
                                        name={"ending_position"}
                                        label="Ending Position"
                                        rules={[{ required: true}]}
                                    >
                                        <Select
                                            showSearch
                                            optionFilterProp="label"
                                            placeholder="Select a position"
                                            style={{ width: "100%" }}
                                            value={selectedPositionId}
                                            onChange={(value) =>
                                                setSelectedPositionId(value)
                                            }
                                            options={existingPositions.map(positions => ({
                                                label: positions.name,
                                                value: positions._id
                                            }))}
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
                                            placeholder="Technique Attire"
                                        />
                                    </Form.Item>
                                </Col>
                                <Col xs={24} md={12}>
                                    <Form.Item
                                        name={"technique_type"}
                                        label="Technique Type"
                                        rules={[{ required: true}]}
                                    >
                                        <Input
                                            placeholder="Technique Type"
                                        />
                                    </Form.Item>
                                </Col>
                            </Row>
                            <Row gutter={16}>
                                <Col xs={24} md={12}>
                                    <Form.Item
                                        name={"description"}
                                        label="Description"
                                    >
                                        <Input.TextArea
                                            rows={4}
                                            placeholder="Enter technique description"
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
                                        Create Technique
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

export default CreateTechnique;