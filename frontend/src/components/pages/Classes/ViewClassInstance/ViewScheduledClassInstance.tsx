import {
    Button,
    Card,
    Descriptions,
    message,
    Spin
} from "antd";

import {
    useEffect,
    useState
} from "react";

import {
    useNavigate,
    useParams
} from "react-router-dom";

import {
    getScheduledClassInstance
} from "../../../../services/scheduledClassService";

import type {
    ScheduledClassInstance
} from "../../../../types/scheduled_class";
import { registerForClass } from "../../../../services/classSessionService";

function ViewScheduledClassInstance() {

    const {
        gym_id,
        scheduled_class_id,
        session_date
    } = useParams();

    const navigate = useNavigate();

    const [
        scheduledClass,
        setScheduledClass
    ] = useState<ScheduledClassInstance | null>(
        null
    );

    const [loading, setLoading] =
        useState(true);

    useEffect(() => {

        const fetchClass = async () => {

            if (
                !scheduled_class_id ||
                !session_date
            ) {
                return;
            }

            try {

                const result =
                    await getScheduledClassInstance(
                        scheduled_class_id,
                        session_date
                    );

                setScheduledClass(result);

            } catch (error) {

                console.error(error);

                message.error(
                    "Failed to load class"
                );

            } finally {

                setLoading(false);
            }
        };

        fetchClass();

    }, [
        scheduled_class_id,
        session_date
    ]);

    if (loading) {
        return <Spin />;
    }

    if (!scheduledClass) {
        return <h2>Class not found</h2>;
    }

    const handleRegister = async () => {
        try {

            await registerForClass(
                scheduledClass.scheduled_class_id,
                scheduledClass.session_date
            );

            message.success(
                "Successfully registered"
            );

        } catch (error) {

            console.error(error);

            message.error(
                "Registration failed"
            );
        }
    };

    return (
        <Card
            title={scheduledClass.name}
        >

            <Descriptions
                column={1}
                bordered
            >

                <Descriptions.Item
                    label="Date"
                >
                    {scheduledClass.session_date}
                </Descriptions.Item>

                <Descriptions.Item
                    label="Time"
                >
                    {scheduledClass.start_time}
                </Descriptions.Item>

                <Descriptions.Item
                    label="Duration"
                >
                    {
                        scheduledClass.duration_minutes
                    } mins
                </Descriptions.Item>

                <Descriptions.Item
                    label="Type"
                >
                    {
                        scheduledClass.class_type
                    }
                </Descriptions.Item>

                <Descriptions.Item
                    label="Attire"
                >
                    {
                        scheduledClass.attire
                    }
                </Descriptions.Item>

                <Descriptions.Item
                    label="Capacity"
                >
                    {
                        scheduledClass.capacity
                    }
                </Descriptions.Item>

                <Descriptions.Item
                    label="Description"
                >
                    {
                        scheduledClass.description
                    }
                </Descriptions.Item>

            </Descriptions>

            <div
                style={{
                    marginTop: 20
                }}
            >

                <Button
                    type="primary"
                    onClick={handleRegister}
                >
                    Register Attendance
                </Button>

                <Button
                    style={{
                        marginLeft: 8
                    }}
                    onClick={() =>
                        navigate(
                            `/gym/${gym_id}/register-classes`
                        )
                    }
                >
                    Back
                </Button>

            </div>

        </Card>
    );
}

export default ViewScheduledClassInstance;