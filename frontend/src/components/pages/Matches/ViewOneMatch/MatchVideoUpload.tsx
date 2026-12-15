import { Upload, Button } from "antd";

interface Props {
    selectedFile: File | null;
    setSelectedFile: (file: File) => void;
    handleUpload: () => void;
}

function MatchVideoUpload({
    selectedFile,
    setSelectedFile,
    handleUpload
}: Props) {
    return (
        <>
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
        </>
    );
}

export default MatchVideoUpload;