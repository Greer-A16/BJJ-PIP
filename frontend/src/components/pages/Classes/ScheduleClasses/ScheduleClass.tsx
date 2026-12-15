import {Button,Col,Form,Input,InputNumber,message,Row,Select} from "antd";

import { useNavigate, useParams } from "react-router-dom";

import { createScheduledClass } from "../../../../services/scheduledClassService";

import type { CreateScheduledClass } from "../../../../types/scheduled_class";
import { useEffect, useState } from "react";
import { getGymMembers } from "../../../../services/membersService";
import type { Members } from "../../../../types/members";

function ScheduleClass() {

    const [form] = Form.useForm();
    const [ coaches, setCoaches] = useState<Members[]>([]);
    const navigate = useNavigate();

    const { gym_id } = useParams();

    useEffect(() => {
        const fetchCoaches = async () => {
            if (!gym_id) return;

            try {
                const members = await getGymMembers(gym_id);

                const coachMembers = members.filter(
                    (member: Members) => member.coach_role || member.owner_role
                );

                setCoaches(coachMembers)
            } catch (error) {
                console.error(error)
            }

        };

        fetchCoaches()

    }, [gym_id]);

    const handleCreateScheduledClass = async (values: CreateScheduledClass ) => {
        try {

            const payload = {
                ...values,

                gym_id: gym_id!,
            };
            console.log("gym id:", gym_id)
            await createScheduledClass(payload);

            // console.log(result);

            message.success(
                "Scheduled class created successfully"
            );

            navigate(`/gym/${gym_id}`);

        } catch (error) {

            console.error(error);

            message.error(
                "Failed to create scheduled class"
            );
        }
    };

    return (
        <>
            <Row>
                <Col span={12}>
                    <h1>Create Scheduled Class</h1>
                </Col>

                <Col span={10}>
                <Form
                    form={form}
                    layout="vertical"
                    onFinish={handleCreateScheduledClass}
                >
                    <Form.Item
                        name="name"
                        label="Class Name"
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
                    <Form.Item
                        name="coach_id"
                        label="Coach"
                        rules={[{ required: true }]}
                    >
                        <Select
                            placeholder="Select Coach"
                            options={
                                coaches.map(coach => ({
                                    label: coach.name,
                                    value: coach.user_id
                                }))
                            }
                        />

                    </Form.Item>
                    <Form.Item
                        name="start_date"
                        label="Start Date"
                        rules={[{ required: true }]}
                    >
                        <Input type="date" />
                    </Form.Item>
                    <Form.Item
                        name="end_date"
                        label="End Date"
                        rules={[{ required: true }]}
                    >
                        <Input type="date" />
                    </Form.Item>
                    <Form.Item
                        name="start_time"
                        label="Start Time"
                        rules={[{ required: true }]}
                    >
                        <Input type="time" />
                    </Form.Item>
                    <Form.Item
                        name="duration_minutes"
                        label="Duration (Minutes)"
                        rules={[{ required: true }]}
                    >
                        <InputNumber
                            min={15}
                            style={{ width: "100%" }}
                        />
                    </Form.Item>
                    <Form.Item
                        name="capacity"
                        label="Capacity"
                        rules={[{ required: true }]}
                    >
                        <InputNumber
                            min={1}
                            style={{ width: "100%" }}
                        />
                    </Form.Item>
                    <Form.Item
                        name="class_type"
                        label="class_type"
                        rules={[{ required: true }]}
                    >
                        <Select
                            placeholder="Select Type"
                            options={[
                                { label: "Class", value: "Class"},
                                { label: "Open Mat", value: "Open Mat"},
                                { label: "Competition Class", value: "Competition Class"},
                                { label: "Private Lesson", value: "Private Lesson"},
                            ]}
                        />
                    </Form.Item>
                    <Form.Item
                        name="attire"
                        label="Class attire"
                        rules={[{ required: true }]}
                    >
                        <Select
                            placeholder="Select Attire"
                            options={[
                                { label: "Gi", value: "Gi"},
                                { label: "No-Gi", value: "No-Gi"},
                                { label: "Mixed", value: "Mixed"},
                            ]}
                        />
                    </Form.Item>
                    <Form.Item
                        name="days_of_week"
                        label="Days"
                        rules={[{ required: true }]}
                    >
                        <Select
                            mode="multiple"
                            placeholder="Select days"
                            options={[
                                { label: "Monday", value: 1 },
                                { label: "Tuesday", value: 2 },
                                { label: "Wednesday", value: 3 },
                                { label: "Thursday", value: 4 },
                                { label: "Friday", value: 5 },
                                { label: "Saturday", value: 6 },
                                { label: "Sunday", value: 7 }
                            ]}
                        />
                    </Form.Item>
                    <Form.Item>
                        <Button
                            type="primary"
                            htmlType="submit"
                        >
                            Create Scheduled Class
                        </Button>
                    </Form.Item>



                </Form>
                </Col>

                <Col span={2}>
                    <Button
                        onClick={() =>
                            navigate(`/gym/${gym_id}`)
                        }
                    >
                        Back
                    </Button>
                </Col>
            </Row>
        </>
    )
}

export default ScheduleClass