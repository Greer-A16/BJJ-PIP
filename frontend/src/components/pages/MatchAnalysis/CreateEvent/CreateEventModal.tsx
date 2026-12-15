import { Button, Form, Input, InputNumber, Modal, Select } from "antd";
import type { CreateEventModalProps } from "../../../../types/match_analysis";

function CreateEventModal({open, form, onCancel, onFinish}: CreateEventModalProps) {
    return(
        <Modal
            open={open}
            title="Create Match Event"
            footer={null}
            onCancel={onCancel}
        >
            <Form
                form={form}
                layout="vertical"
                onFinish={
                    onFinish
                }
            >
                <Form.Item
                    name="timestamp_seconds"
                    label="Timestamp (seconds)"
                    rules={[
                        {
                            required: true,
                        },
                    ]}
                >
                    <InputNumber
                        min={0}
                        style={{
                            width:
                                "100%",
                        }}
                    />
                </Form.Item>

                <Form.Item
                    name="event_type"
                    label="Event Type"
                    rules={[
                        {
                            required: true,
                        },
                    ]}
                >
                    <Select
                        options={[
                            {
                                value:
                                    "position",
                                label:
                                    "Position",
                            },
                            {
                                value:
                                    "technique",
                                label:
                                    "Technique",
                            },
                            {
                                value:
                                    "sweep",
                                label:
                                    "Sweep",
                            },
                            {
                                value:
                                    "pass",
                                label:
                                    "Pass",
                            },
                            {
                                value:
                                    "submission_attempt",
                                label:
                                    "Submission Attempt",
                            },
                            {
                                value:
                                    "submission_finish",
                                label:
                                    "Submission Finish",
                            },
                            {
                                value:
                                    "score",
                                label:
                                    "Score",
                            },
                            {
                                value:
                                    "note",
                                label:
                                    "Note",
                            },
                        ]}
                    />
                </Form.Item>

                <Form.Item
                    name="annotation"
                    label="Annotation"
                >
                    <Input.TextArea
                        rows={4}
                    />
                </Form.Item>

                <Form.Item
                    name="points_for"
                    label="Points For"
                >
                    <InputNumber
                        min={0}
                        style={{
                            width:
                                "100%",
                        }}
                    />
                </Form.Item>

                <Form.Item
                    name="points_against"
                    label="Points Against"
                >
                    <InputNumber
                        min={0}
                        style={{
                            width:
                                "100%",
                        }}
                    />
                </Form.Item>

                <Button
                    type="primary"
                    htmlType="submit"
                    block
                >
                    Create Event
                </Button>
            </Form>
        </Modal>
    )
}

export default CreateEventModal;