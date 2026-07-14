'use client';

import { X, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { cn } from '@/lib/utils';

interface ProjectSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ProjectSidebar({ isOpen, onClose }: ProjectSidebarProps) {
  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          'fixed left-0 top-14 bottom-0 w-64 z-40',
          'bg-slate-900 border-r border-slate-800',
          'flex flex-col',
          'transform transition-transform duration-200 ease-out',
          isOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between h-14 px-4 border-b border-slate-800">
          <h2 className="text-sm font-semibold text-slate-200">Projects</h2>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="text-slate-400 hover:text-slate-200"
            aria-label="Close sidebar"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>

        {/* Tabs */}
        <div className="flex-1 overflow-hidden flex flex-col px-4 pt-4">
          <Tabs defaultValue="my-projects" className="flex flex-col h-full">
            <TabsList className="grid w-full grid-cols-2 mb-4">
              <TabsTrigger value="my-projects">My Projects</TabsTrigger>
              <TabsTrigger value="shared">Shared</TabsTrigger>
            </TabsList>

            {/* My Projects Tab */}
            <TabsContent
              value="my-projects"
              className="flex-1 flex flex-col items-center justify-center text-center"
            >
              <div className="space-y-2">
                <p className="text-sm text-slate-400">No projects yet</p>
                <p className="text-xs text-slate-500">
                  Create your first project to get started
                </p>
              </div>
            </TabsContent>

            {/* Shared Tab */}
            <TabsContent
              value="shared"
              className="flex-1 flex flex-col items-center justify-center text-center"
            >
              <div className="space-y-2">
                <p className="text-sm text-slate-400">No shared projects</p>
                <p className="text-xs text-slate-500">
                  Projects shared with you will appear here
                </p>
              </div>
            </TabsContent>
          </Tabs>
        </div>

        {/* Footer - New Project Button */}
        <div className="p-4 border-t border-slate-800">
          <Button className="w-full" size="sm">
            <Plus className="h-4 w-4 mr-2" />
            New Project
          </Button>
        </div>
      </aside>
    </>
  );
}
