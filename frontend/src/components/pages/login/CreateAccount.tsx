import React, { useState } from "react";
import { Form, Input, Button, Alert, Row, Col, Select, DatePicker } from "antd";
import { useNavigate } from "react-router-dom";
import dayjs from "dayjs";

import { createAccount } from "../../../services/authService";

const { Option } = Select;

interface CreateAccountForm {
    email: string;
    username: string;
    password: string;
    confirmPassword: string;
    first_name: string;
    last_name: string;
    dob: any;
    belt_rank: string;
    stripe_no: number;
}

function CreateAccount() {
    const navigate = useNavigate();

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleCreateAccount = async (
        values: CreateAccountForm
    ) => {

        setError("");
        setLoading(true);

        try {

            if (values.password !== values.confirmPassword) {
                throw new Error("Passwords do not match");
            }

            await createAccount({
                email: values.email,
                username: values.username,
                password_hash: values.password,
                first_name: values.first_name,
                last_name: values.last_name,
                dob: values.dob.format("YYYY-MM-DD"),
                belt_rank: values.belt_rank,
                stripe_no: values.stripe_no
            });

            navigate("/");

        } catch (error) {

            if (error instanceof Error) {
                setError(error.message);
            } else {
                setError("Failed to create account");
            }

        } finally {
            setLoading(false);
        }
    };

    return (
        <Row
            justify="center"
            align="middle"
            style={{ minHeight: "100vh" }}
        >
            <Col span={10}>

                <div className="form-container">

                    <h1
                        style={{
                            textAlign: "center",
                            color: "black"
                        }}
                    >
                        Create Account
                    </h1>

                    <Form
                        layout="vertical"
                        onFinish={handleCreateAccount}
                    >

                        <Form.Item
                            label="Email"
                            name="email"
                            rules={[
                                {
                                    required: true,
                                    type: "email"
                                }
                            ]}
                        >
                            <Input />
                        </Form.Item>

                        <Form.Item
                            label="Username"
                            name="username"
                            rules={[{ required: true }]}
                        >
                            <Input />
                        </Form.Item>

                        <Form.Item
                            label="First Name"
                            name="first_name"
                            rules={[{ required: true }]}
                        >
                            <Input />
                        </Form.Item>

                        <Form.Item
                            label="Last Name"
                            name="last_name"
                            rules={[{ required: true }]}
                        >
                            <Input />
                        </Form.Item>

                        <Form.Item
                            label="Date of Birth"
                            name="dob"
                            rules={[{ required: true }]}
                        >
                            <DatePicker
                                style={{ width: "100%" }}
                            />
                        </Form.Item>

                        <Form.Item
                            label="Belt Rank"
                            name="belt_rank"
                            rules={[{ required: true }]}
                        >
                            <Select>
                                <Option value="White">White</Option>
                                <Option value="Blue">Blue</Option>
                                <Option value="Purple">Purple</Option>
                                <Option value="Brown">Brown</Option>
                                <Option value="Black">Black</Option>
                            </Select>
                        </Form.Item>

                        <Form.Item
                            label="Number of Stripes"
                            name="stripe_no"
                            rules={[{ required: true }]}
                        >
                            <Select>
                                <Option value={0}>0</Option>
                                <Option value={1}>1</Option>
                                <Option value={2}>2</Option>
                                <Option value={3}>3</Option>
                                <Option value={4}>4</Option>
                            </Select>
                        </Form.Item>

                        <Form.Item
                            label="Password"
                            name="password"
                            rules={[{ required: true }]}
                        >
                            <Input.Password />
                        </Form.Item>

                        <Form.Item
                            label="Confirm Password"
                            name="confirmPassword"
                            rules={[{ required: true }]}
                        >
                            <Input.Password />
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
                            <Button
                                type="primary"
                                htmlType="submit"
                                loading={loading}
                                block
                            >
                                Create Account
                            </Button>
                        </Form.Item>

                    </Form>
                </div>

            </Col>
        </Row>
    );
}

export default CreateAccount;