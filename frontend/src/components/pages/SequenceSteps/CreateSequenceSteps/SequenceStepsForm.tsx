import { Button, Col, Form, Input, Row, Select } from "antd";
import type { SequenceStepsFormProps } from "../../../../types/sequence_steps"; 

export function SequenceStepsForm({
    form,
    techniques,
    isSubmitting,
    onSubmit,
    selectedTechniqueId,
    setSelectedTechniqueId
}: SequenceStepsFormProps) {

    return(
        <Form
            form={form}
            layout="vertical"
            style={{ marginTop: 24}}
            onFinish={onSubmit}
        >
            <Row>
                <Col span={24}>
                    <div className="form-container">
                        <h2 style={{ color: "black"}}>Techniques</h2>
                        <Row gutter={16}>
                            <Col span={24}>
                                <Form.Item>
                                    <h3>Technique</h3>
                                    <Select
                                        showSearch
                                        optionFilterProp="label"
                                        placeholder="Select a technique"
                                        style={{ width: "100%" }}
                                        value={selectedTechniqueId}
                                        onChange={(value) =>
                                            setSelectedTechniqueId(value)
                                        }
                                        options={techniques.map(technique => ({
                                            label: technique.name,
                                            value: technique._id
                                        }))}
                                    />
                                </Form.Item>

                                <Form.Item
                                    name={"notes"}
                                    label="Notes"
                                >
                                    <Input
                                        placeholder="Step Notes"
                                    />
                                </Form.Item>
                            </Col>
                        </Row>
                    </div>
                </Col>
            </Row>
            <Button
                type="primary"
                htmlType="submit"
                style={{ marginTop: 24}}
                loading={isSubmitting}
            >
                Add Step
            </Button>
        </Form>   
    )
}