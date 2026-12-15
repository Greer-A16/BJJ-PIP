import { Button, Modal, Select } from "antd";

import type { TechniqueModalProps } from "../../../../types/trainingSession";
import { LoadingScreen } from "../../../layout/LoadingScreen";

// import type { TechniqueModalProps } from "../types/trainingSession";
// import { LoadingScreen } from "../../../layout/LoadingScreen";

export function AddTechniqueModal({
    open,
    loading,
    techniques,
    selectedTechniqueId,
    onSelect,
    onAdd,
    onClose,
}: TechniqueModalProps) {
    return (
        <Modal
            title="Add Technique"
            open={open}
            onCancel={onClose}
            footer={null}
            destroyOnClose
        >
            {loading ? (
                <LoadingScreen />
            ) : (
                <>
                    <h3>Existing Techniques</h3>

                    <Select
                        showSearch
                        optionFilterProp="label"
                        placeholder="Select a technique"
                        style={{
                            width: "100%",
                            marginBottom: 16,
                        }}
                        value={selectedTechniqueId}
                        onChange={onSelect}
                        options={techniques.map((technique) => ({
                            label: technique.name,
                            value: technique._id,
                        }))}
                        notFoundContent="No techniques available"
                    />

                    <Button
                        type="primary"
                        onClick={onAdd}
                        disabled={!selectedTechniqueId}
                    >
                        Add Technique
                    </Button>
                </>
            )}
        </Modal>
    );
}