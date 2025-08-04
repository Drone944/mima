"use client";

import { useRouter } from "next/navigation";

interface DrawerButtonProps {
  label: string;
  onClick?: () => void;
}

export default function DrawerButton({ label, onClick }: DrawerButtonProps) {
  const router = useRouter();

  const handleClick = () => {
    if (onClick) onClick();
    router.push(`/district/${label.toLowerCase()}`);
  };

  return (
    <button
      onClick={handleClick}
      className="px-2 py-1 rounded bg-gray-100 hover:bg-gray-200 text-black text-left w-full"
    >
      {label}
    </button>
  );
}