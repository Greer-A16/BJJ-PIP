import { useNavigate } from "react-router-dom";
import { message } from "antd";
import  { createPosition } from "../../../../services/positionService";
import { PositionForm } from "../Positions/PositionForm";

import type { CreatePositionRequest } from "../../../../types/position";

function CreatePosition() {
    const navigate = useNavigate();

    const handleSubmit = async (
        values: CreatePositionRequest
    ) => {
        try {
            await createPosition(values);

            message.success(
                "Position created successfully"
            );

            navigate("/positions");
        } catch (error) {
            console.error(error);

            message.error(
                "Failed to create position"
            );
        }
    };

    return (
        <>
            <h1 style={{marginBottom: 24}}>Create Position</h1>

            <PositionForm
                submitText="Create Position"
                onSubmit={handleSubmit}
            />
        </>
    );
}

export default CreatePosition;
