import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { message } from "antd";

import {
    getPosition,
    updatePosition
} from "../../../../services/positionService";

import { PositionForm } from "../Positions/PositionForm";

import type {
    CreatePositionRequest
} from "../../../../types/position";
import { LoadingScreen } from "../../../layout/LoadingScreen";

function EditPosition() {
    const { id } = useParams();

    const navigate = useNavigate();

    const [loading, setLoading] =
        useState(true);

    const [position, setPosition] =
        useState<CreatePositionRequest>();

    useEffect(() => {
        loadPosition();
    }, []);

    const loadPosition = async () => {
        try {
            if (!id) return;

            const data =
                await getPosition(id);

            setPosition({
                name: data.name,
                description:
                    data.description,
                attire: data.attire,
                position_type:
                    data.position_type
            });
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (
        values: CreatePositionRequest
    ) => {
        try {
            if (!id) return;

            await updatePosition(
                id,
                values
            );

            message.success(
                "Position updated"
            );

            navigate("/positions");
        } catch (error) {
            console.error(error);

            message.error(
                "Failed to update position"
            );
        }
    };

    if (loading) {
        return LoadingScreen();
    }

    return (
        <>
            <h1 style={{marginBottom: 24}}>Edit Position</h1>

            <PositionForm
                initialValues={position}
                submitText="Update Position"
                onSubmit={handleSubmit}
            />
        </>
    );
}

export default EditPosition;