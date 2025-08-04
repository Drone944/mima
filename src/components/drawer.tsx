"use client";

import React from "react";

interface DrawerProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  side?: "left" | "right"; // can add "top" | "bottom" later if needed
}

export default function Drawer({
  isOpen,
  onClose,
  children,
  side = "right",
}: DrawerProps) {
  const positionClasses =
    side === "right"
      ? "right-0 translate-x-full"
      : "left-0 -translate-x-full"; // initial hidden state

  const openClasses =
    side === "right" ? "translate-x-0" : "translate-x-0"; // same for open

  return (
    <>
      {/* Overlay */}
      <div
        className={`fixed inset-0 bg-black/50 transition-opacity ${
          isOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        onClick={onClose}
      />

      {/* Drawer */}
      <div
        className={`fixed top-0 ${side}-0 h-full w-64 bg-white shadow-lg transform transition-transform duration-300 ${
          isOpen ? openClasses : positionClasses
        }`}
      >
        <div className="p-2 flex flex-col space-y-1 overflow-y-auto h-full">
          {children}
        </div>
      </div>
    </>
  );
}
