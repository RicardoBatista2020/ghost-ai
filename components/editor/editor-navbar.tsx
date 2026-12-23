"use client";

import { PanelLeftClose, PanelLeftOpen } from "lucide-react";
import { Button } from "@/components/ui/button";

interface EditorNavbarProps {
  isSidebarOpen: boolean;
  onToggleSidebar: () => void;
}

export function EditorNavbar({ isSidebarOpen, onToggleSidebar }: EditorNavbarProps) {
  const ToggleIcon = isSidebarOpen ? PanelLeftClose : PanelLeftOpen;

  return (
    <header className="relative z-30 grid h-14 shrink-0 grid-cols-[1fr_auto_1fr] items-center border-b border-border bg-card px-4">
      <div className="flex items-center">
        <Button type="button" variant="ghost" size="icon" className="rounded-xl" onClick={onToggleSidebar} aria-label={isSidebarOpen ? "Close project sidebar" : "Open project sidebar"} aria-expanded={isSidebarOpen}>
          <ToggleIcon className="h-5 w-5" />
        </Button>
      </div>
      <div />
      <div className="flex items-center justify-end" />
    </header>
  );
}
