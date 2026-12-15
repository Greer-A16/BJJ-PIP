import {
    Modal,
    Form,
    Input,
    Button
} from "antd";

interface Props {
    open: boolean;
    onClose: () => void;
    onSubmit: (values: any) => Promise<void>;
}

function CreateAnalysisModal({
    open,
    onClose,
    onSubmit
}: Props) {

    const [form] = Form.useForm();

    return (
        <Modal
            open={open}
            onCancel={onClose}
            footer={null}
            title="Create Analysis"
        >
            <Form
                form={form}
                onFinish={onSubmit}
                layout="vertical"
            >
                <Form.Item
                    name="name"
                    label="Name"
                    rules={[{ required: true }]}
                >
                    <Input />
                </Form.Item>

                <Form.Item
                    name="description"
                    label="Description"
                >
                    <Input.TextArea />
                </Form.Item>

                <Button
                    type="primary"
                    htmlType="submit"
                    block
                >
                    Create Analysis
                </Button>
            </Form>
        </Modal>
    );
}

export default CreateAnalysisModal;