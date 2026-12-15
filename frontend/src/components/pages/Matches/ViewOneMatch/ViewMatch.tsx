import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

import {Card,Typography,Divider,List,Button,Modal,Form,Input,message,Space, Upload,} from "antd";
import type { Match } from "../../../../types/match";
import type { MatchAnalysis } from "../../../../types/match_analysis";
import { getMatch } from "../../../../services/matchService";
import { createMatchAnalysis, getMatchAnalyses } from "../../../../services/matchAnalysisService";
import { uploadMatchVideo } from "../../../../services/matchVideoService";


const { Title, Text } = Typography;

function ViewMatch() {
    const { id } = useParams<{ id: string }>();

    const navigate = useNavigate();

    const [match, setMatch] = useState<Match | null>(null);

    const [analyses, setAnalyses] = useState<MatchAnalysis[]>([]);

    const [analysisModalOpen, setAnalysisModalOpen] =
        useState(false);

    const [form] = Form.useForm();
    const [selectedFile, setSelectedFile] =useState<File | null>(null);
    useEffect(() => {
        if (id) {
            fetchMatch();
            fetchAnalyses();
        }
    }, [id]);

    const fetchMatch = async () => {
        try {
            if (!id) return;

            const data = await getMatch(id);

            setMatch(data);
        } catch (error) {
            console.error(error);
            message.error("Failed to load match");
        }
    };

    const fetchAnalyses = async () => {
        try {
            if (!id) return;

            const data = await getMatchAnalyses(id);

            setAnalyses(data);
        } catch (error) {
            console.error(error);
            message.error("Failed to load analyses");
        }
    };

    const handleCreateAnalysis = async (
        values: any
    ) => {
        try {
            if (!id) return;

            const formData = new FormData();

            formData.append("match_id", id);
            formData.append("name", values.name);
            formData.append(
                "description",
                values.description || ""
            );

            await createMatchAnalysis(formData);

            message.success(
                "Analysis created"
            );

            form.resetFields();

            setAnalysisModalOpen(false);

            fetchAnalyses();
        } catch (error) {
            console.error(error);

            message.error(
                "Failed to create analysis"
            );
        }
    };

    const handleUpload = async () => {

        if (!selectedFile) return;

        if (!match) return;

        const formData = new FormData();

        formData.append(
            "match_id",
            match._id
        );

        formData.append(
            "video",
            selectedFile
        );

        await uploadMatchVideo(
            formData
        );

        message.success(
            "Video uploaded"
        );
    };

    if (!match) {
        return <div>Loading...</div>;
    }

    return (
        <>
            <Card>
                <Title level={2}>
                    {match.title}
                </Title>

                <Space
                    direction="vertical"
                    size="small"
                >
                    <Text>
                        <strong>Competition:</strong>{" "}
                        {match.competition ||
                            "N/A"}
                    </Text>

                    <Text>
                        <strong>Opponent:</strong>{" "}
                        {match.opponent_name ||
                            "N/A"}
                    </Text>

                    <Text>
                        <strong>Date:</strong>{" "}
                        {match.match_date}
                    </Text>

                    <Text>
                        <strong>Match Type:</strong>{" "}
                        {match.match_type}
                    </Text>

                    <Text>
                        <strong>Attire:</strong>{" "}
                        {match.attire}
                    </Text>

                    <Text>
                        <strong>Result:</strong>{" "}
                        {match.result}
                    </Text>

                    <Text>
                        <strong>
                            Result Method:
                        </strong>{" "}
                        {match.result_method}
                    </Text>

                    <Text>
                        <strong>
                            Duration:
                        </strong>{" "}
                        {
                            match.duration_seconds
                        }{" "}
                        seconds
                    </Text>

                    <Text>
                        <strong>Notes:</strong>{" "}
                        {match.notes ||
                            "No notes"}
                    </Text>
                    <Upload
                        beforeUpload={(file) => {

                            setSelectedFile(file);

                            return false;
                        }}
                        maxCount={1}
                    >
                        <Button>
                            Select Video
                        </Button>
                    </Upload>
                    <Button
                        type="primary"
                        onClick={handleUpload}
                        disabled={!selectedFile}
                    >
                        Upload Video
                    </Button>
                </Space>
            </Card>

            <Divider />

            <Card
                title="Match Analyses"
                extra={
                    <Button
                        type="primary"
                        onClick={() =>
                            setAnalysisModalOpen(
                                true
                            )
                        }
                    >
                        Create Analysis
                    </Button>
                }
            >
                <List
                    dataSource={analyses}
                    locale={{
                        emptyText:
                            "No analyses created",
                    }}
                    renderItem={(analysis) => (
                        <List.Item>
                            <Card
                                hoverable
                                style={{
                                    width: "100%",
                                }}
                                onClick={() =>
                                    navigate(
                                        `/match-analysis/${analysis._id}`
                                    )
                                }
                            >
                                <Title level={5}>
                                    {
                                        analysis.name
                                    }
                                </Title>

                                <Text>
                                    {
                                        analysis.description
                                    }
                                </Text>
                            </Card>
                        </List.Item>
                    )}
                />
            </Card>

            <Modal
                open={analysisModalOpen}
                title="Create Analysis"
                onCancel={() =>
                    setAnalysisModalOpen(false)
                }
                footer={null}
            >
                <Form
                    form={form}
                    layout="vertical"
                    onFinish={
                        handleCreateAnalysis
                    }
                >
                    <Form.Item
                        name="name"
                        label="Name"
                        rules={[
                            {
                                required: true,
                            },
                        ]}
                    >
                        <Input />
                    </Form.Item>

                    <Form.Item
                        name="description"
                        label="Description"
                    >
                        <Input.TextArea
                            rows={4}
                        />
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
        </>
    );
}

export default ViewMatch;