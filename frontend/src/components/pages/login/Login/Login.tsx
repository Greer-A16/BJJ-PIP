import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { login } from "../../../../services/authService";
import { Input, Form, Button, Alert, Col, Row } from "antd";

interface LoginDetails {
    username: string;
    password: string;
}

function Login() {

    const [ error, setError] = useState("");
    const [ loading, setLoading] = useState(false);

    const navigate = useNavigate();
    const handleLogin = async (details: LoginDetails) => {
        setError("");
        setLoading(true);

        try {
            const response = await login({
                username: details.username,
                password: details.password
            });
            localStorage.setItem("token", response.token);
            navigate("/dashboard");
        } catch (error) {
            console.error("Login error: ", error)

            if (error instanceof Error) {
                setError(error.message)
            } else {
                setError("Login Failed")
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <Row justify="center" align="middle" style={{ minHeight: "100vh"}}>
                <Col span={8}></Col>
                <Col span={8}>
                    <div className="form-container">
                
                        <h1 style={{color: "black", textAlign: "center"}}>Login</h1>
                        <div>
                            <Form
                            name="login"
                            layout="vertical"
                            onFinish={handleLogin}
                            style={{ marginTop: "24px"}}
                            >
                                <Form.Item 
                                    label="Username"
                                    name="username"
                                    rules={[
                                        {
                                            required: true,
                                            message: "Please enter your Username"
                                        },
                                    ]}
                                >
                                    <Input/>
                                </Form.Item>
                                <Form.Item 
                                    label="Password"
                                    name="password"
                                    rules={[
                                        {
                                            required: true,
                                            message: "Please enter your Password"
                                        },
                                    ]}
                                >
                                    <Input.Password/>
                                </Form.Item>
                                {error && (
                                    <Form.Item>
                                        <Alert
                                            message={error}
                                            type="error"
                                            showIcon
                                        />
                                    </Form.Item>
                                )}
                                <Form.Item>
                                    <Button type="primary" htmlType="submit" loading={loading}>
                                        Login
                                    </Button>
                                </Form.Item>
                                <Form.Item>
                                    <div style={{ textAlign: "center" }}>
                                        Don't have an account?{" "}
                                        <Link to="/create-account">
                                            Create new account?
                                        </Link>
                                    </div>
                                </Form.Item>
                            </Form>
                        </div>
                    </div>
                </Col>
                <Col span={8}></Col>
            </Row>
        </>
    )
};

export default Login;