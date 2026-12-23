"use client";

import { Plus, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

interface ProjectSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  onNewProject?: () => void;
}

export function ProjectSidebar({ isOpen, onClose, onNewProject }: ProjectSidebarProps) {
  return (
    <aside aria-label="Projects" aria-hidden={!isOpen} inert={!isOpen} className={cn("absolute inset-y-3 left-3 z-20 flex w-80 max-w-[calc(100%-1.5rem)] flex-col rounded-2xl border border-border bg-card/95 p-4 shadow-xl backdrop-blur transition-[transform,opacity,visibility] duration-200 motion-reduce:transition-none", isOpen ? "visible translate-x-0 opacity-100" : "invisible -translate-x-[calc(100%+0.75rem)] opacity-0")}>
      <div className="mb-4 flex items-center justify-between">
        <h2 className="font-semibold">Projects</h2>
        <Button type="button" variant="ghost" size="icon" className="rounded-xl" onClick={onClose} aria-label="Close project sidebar">
          <X className="h-5 w-5" />
        </Button>
      </div>
      <Tabs defaultValue="mine" className="min-h-0 flex-1">
        <TabsList className="w-full rounded-xl" aria-label="Project ownership">
          <TabsTrigger value="mine" className="rounded-xl">My Projects</TabsTrigger>
          <TabsTrigger value="shared" className="rounded-xl">Shared</TabsTrigger>
        </TabsList>
        <TabsContent value="mine" className="overflow-auto py-10 text-center text-muted-foreground">No projects yet.</TabsContent>
        <TabsContent value="shared" className="overflow-auto py-10 text-center text-muted-foreground">No shared projects yet.</TabsContent>
      </Tabs>
      <Button type="button" className="mt-4 w-full rounded-xl" onClick={onNewProject}>
        <Plus className="h-5 w-5" />
        New Project
      </Button>
    </aside>
  );
}
