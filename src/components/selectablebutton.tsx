import React from "react";

interface SelectableButtonProps {
  selected: boolean;
  onClick: () => void;
  children: React.ReactNode;
}

export default function SelectableButton({
  selected,
  onClick,
  children,
}: SelectableButtonProps) {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 rounded-t-md transition text-black border-b-2 ${
        selected
          ? "bg-gray-200 border-black"
          : "bg-white border-transparent"
      }`}
    >
      {children}
    </button>
  );
}
