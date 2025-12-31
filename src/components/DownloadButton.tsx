import React from "react";
import { exportElementAsImage } from "@/utils/exportImage";

interface DownloadButtonProps {
  targetId: string;
}

const DownloadButton: React.FC<DownloadButtonProps> = ({ targetId }) => {
  const handleDownload = async () => {
    const element = document.getElementById(targetId);
    if (element) {
      await exportElementAsImage(element);
    }
  };

  return (
    <button
      type="button"
      onClick={handleDownload}
      className="mt-4 px-4 py-2 rounded bg-green-500 text-white hover:bg-green-600 transition-colors text-sm"
    >
      Download Card as Image
    </button>
  );
};

export default DownloadButton;
