import { Form, Input } from "antd";

interface SessionSummaryProps {
    generatedName: string;
}

export function SessionSummary({
    generatedName,
}: SessionSummaryProps) {
    return (
        <div className="form-container">
            <h2>Summary</h2>

            {generatedName && (
                <Form.Item label="Training Session Name">
                    <Input
                        value={generatedName}
                        readOnly
                    />
                </Form.Item>
            )}
        </div>
    );
}