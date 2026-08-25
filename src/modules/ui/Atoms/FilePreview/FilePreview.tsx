import { CustomModal } from "@ui/CustomModal/CustomModal";
import Image from "next/image";

interface Props {
  open: boolean;
  handleClose: () => void;
  file?: File;
  fileUrl?: string;
}

export const FilePreview = ({ handleClose, open, file, fileUrl }: Props) => {
  const fileUrlPreview = fileUrl ? fileUrl : URL.createObjectURL(file);

  const extension = file?.type;

  const getViewUrl = () => {
    if (fileUrlPreview.endsWith(".docx")) {
      const encodedUrl = encodeURIComponent(fileUrlPreview);
      const viewerUrl = `https://docs.google.com/gview?url=${encodedUrl}&embedded=true`;
      return viewerUrl;
    }
    return fileUrlPreview;
  };

  return (
    <CustomModal
      open={open}
      width="900px"
      variant="secondary"
      className="h-full"
      onClose={handleClose}
    >
      <div className="w-full h-full bg-white flex items-center justify-center">
        {file && extension === "image/png" ? (
          <Image
            src={fileUrlPreview}
            alt={file.name}
            width={800}
            height={800}
          />
        ) : (
          <iframe
            className="w-full h-full"
            src={getViewUrl()}
            title="Document Viewer"
          />
        )}
      </div>
    </CustomModal>
  );
};
