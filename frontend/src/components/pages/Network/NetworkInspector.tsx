import type { NetworkInspectorProps } from "../../../types/network";

function NetworkInspector({
    selectedItem,
    onClose,
}: NetworkInspectorProps) {

    if (!selectedItem) {
        return null;
    }

    return (
        <div
            style={{
                width: "350px",
                backgroundColor: "#1f1f1f",
                borderLeft: "1px solid #333",
                padding: "1rem",
                overflowY: "auto",
                color: "white"
            }}
        >
            <div
                style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginBottom: "1rem",
                }}
            >
                <h2>Inspector</h2>

                <button onClick={onClose}>
                    X
                </button>
            </div>

            {selectedItem.type === "position" && (
                <>
                    <h3>
                        {selectedItem.data.data.label}
                    </h3>

                    <p>
                        <strong>Type:</strong>{" "}
                        {selectedItem.data.data.position.position_type}
                    </p>

                    <p>
                        <strong>Attire:</strong>{" "}
                        {selectedItem.data.data.position.attire}
                    </p>

                    <p>
                        <strong>Description:</strong>
                    </p>

                    <p>
                        {selectedItem.data.data.position.description}
                    </p>
                </>
            )}

            {selectedItem.type === "technique" && (
                <>
                    <h3>
                        {selectedItem.data.label}
                    </h3>

                    <p>
                        <strong>Type:</strong>{" "}
                        {selectedItem.data.data.technique.technique_type}
                    </p>

                    <p>
                        <strong>Attire:</strong>{" "}
                        {selectedItem.data.data.technique.attire}
                    </p>

                    <p>
                        <strong>Description:</strong>
                    </p>

                    <p>
                        {selectedItem.data.data.technique.description}
                    </p>
                </>
            )}
        </div>
    );
}

export default NetworkInspector;