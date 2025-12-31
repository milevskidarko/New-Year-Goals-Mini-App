import React from "react";

interface CopyCaptionButtonProps {
  goals: string[];
  role: string;
}

const CopyCaptionButton: React.FC<CopyCaptionButtonProps> = ({ goals, role }) => {
  const handleCopy = async () => {
    const filteredGoals = goals.filter(Boolean);
    const caption = `🎯 My 2025 goals as a ${role || "[your role]"}\n\n${filteredGoals.map(g => `• ${g}`).join("\n")}\n\nConsistency > motivation.`;
    await navigator.clipboard.writeText(caption);
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="mt-4 px-4 py-2 rounded bg-blue-500 text-white hover:bg-blue-600 transition-colors text-sm"
    >
      Copy LinkedIn Caption
    </button>
  );
};

export default CopyCaptionButton;
