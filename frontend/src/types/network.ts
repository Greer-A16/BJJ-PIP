export interface NetworkInspectorProps {
    selectedItem: any;
    onClose: () => void;
}

export interface SelectedItem {
    type: "position" | "technique";
    data: any;
}