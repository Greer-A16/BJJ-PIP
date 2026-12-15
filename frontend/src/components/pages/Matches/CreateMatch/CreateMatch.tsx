import { Form, Input, Button, Select, InputNumber, DatePicker } from "antd";
import { useNavigate } from "react-router-dom";
import { createMatch } from "../../../../services/matchService";


function CreateMatch() {
    const navigate = useNavigate();

    const onFinish = async (values: any) => {
        const formData = new FormData();

        Object.entries(values).forEach(([key, value]) => {
            formData.append(key, String(value));
        });

        await createMatch(formData);

        navigate("/matches");
    };

    return (
        <Form
            layout="vertical"
            onFinish={onFinish}
        >
            <Form.Item
                name="title"
                label="Title"
                rules={[{ required: true }]}
            >
                <Input />
            </Form.Item>

            <Form.Item
                name="competition"
                label="Competition"
            >
                <Input />
            </Form.Item>

            <Form.Item
                name="opponent_name"
                label="Opponent"
            >
                <Input />
            </Form.Item>

            <Form.Item
                name="match_date"
                label="Match Date"
                rules={[{ required: true }]}
            >
                <DatePicker style={{ width: "100%" }} />
            </Form.Item>

            <Form.Item
                name="match_type"
                label="Match Type"
                rules={[{ required: true }]}
            >
                <Select
                    options={[
                        {
                            label: "Competition",
                            value: "competition",
                        },
                        {
                            label: "Training",
                            value: "training",
                        },
                        {
                            label: "Sparring",
                            value: "sparring",
                        },
                    ]}
                />
            </Form.Item>

            <Form.Item
                name="attire"
                label="Attire"
                rules={[{ required: true }]}
            >
                <Select
                    options={[
                        { label: "Gi", value: "Gi" },
                        { label: "No-Gi", value: "No-Gi" },
                        { label: "Mixed", value: "Mixed" },
                    ]}
                />
            </Form.Item>

            <Form.Item
                name="result"
                label="Result"
                rules={[{ required: true }]}
            >
                <Select
                    options={[
                        { label: "Win", value: "win" },
                        { label: "Loss", value: "loss" },
                        { label: "Draw", value: "draw" },
                    ]}
                />
            </Form.Item>

            <Form.Item
                name="result_method"
                label="Result Method"
                rules={[{ required: true }]}
            >
                <Select
                    options={[
                        {
                            label: "Submission",
                            value: "submission",
                        },
                        {
                            label: "Points",
                            value: "points",
                        },
                        {
                            label: "Advantage",
                            value: "advantage",
                        },
                        {
                            label: "Decision",
                            value: "decision",
                        },
                    ]}
                />
            </Form.Item>

            <Form.Item
                name="duration_seconds"
                label="Duration (Seconds)"
                rules={[{ required: true }]}
            >
                <InputNumber
                    style={{ width: "100%" }}
                />
            </Form.Item>

            <Form.Item
                name="notes"
                label="Notes"
            >
                <Input.TextArea rows={4} />
            </Form.Item>

            <Button
                type="primary"
                htmlType="submit"
            >
                Create Match
            </Button>
        </Form>
    );
}

export default CreateMatch;