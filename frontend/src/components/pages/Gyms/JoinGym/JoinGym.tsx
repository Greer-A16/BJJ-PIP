import { Button, Form, Input, message } from "antd";
import { sendGymRequest } from "../../../../services/gymRequestService";


function JoinGym() {

    const sendRequest = async (values: any) => {
        try {
            await sendGymRequest(values)

            message.success("Request Submitted");
        } catch (error: any) {
            message.error(error.message)
        }
    };

    return (
        <>
            <h1>Request to Join Gym</h1>
            <Form
                style={{marginTop: 24}}
                onFinish={sendRequest}
            >
                <Form.Item
                    label="Access Code"
                    name="access_code"
                >
                    <Input />
                </Form.Item>
                <Form.Item
                >
                    <Button
                        type="primary"
                        htmlType="submit"
                        
                    >
                        Request Access
                    </Button>
                </Form.Item>
            </Form>
        </>
    )
}

export default JoinGym