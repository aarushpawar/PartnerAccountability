"use client";

import { ReactNode, useState } from "react";

interface WidgetContainerProps {
  title: string;
  children: ReactNode;
  defaultCollapsed?: boolean;
  onToggleCollapse?: (collapsed: boolean) => void;
}

export default function WidgetContainer({
  title,
  children,
  defaultCollapsed = false,
  onToggleCollapse,
}: WidgetContainerProps) {
  const [collapsed, setCollapsed] = useState(defaultCollapsed);

  const handleToggle = () => {
    const newCollapsed = !collapsed;
    setCollapsed(newCollapsed);
    if (onToggleCollapse) {
      onToggleCollapse(newCollapsed);
    }
  };

  return (
    <div className="glass rounded-lg overflow-hidden">
      <div className="flex items-center justify-between p-4 border-b border-neutral-800/50">
        <h2 className="text-base font-semibold text-neutral-100">{title}</h2>
        <button
          onClick={handleToggle}
          className="text-neutral-500 hover:text-neutral-300 transition-colors"
          aria-label={collapsed ? "Expand" : "Collapse"}
        >
          <svg
            className={`w-4 h-4 transition-transform ${
              collapsed ? "rotate-180" : ""
            }`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 15l7-7 7 7"
            />
          </svg>
        </button>
      </div>
      {!collapsed && <div className="p-4">{children}</div>}
    </div>
  );
}
