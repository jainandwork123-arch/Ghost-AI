'use client';

import { PanelLeftOpen, PanelLeftClose } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface EditorNavbarProps {
  isOpen: boolean;
  onToggleSidebar: () => void;
}

export function EditorNavbar({ isOpen, onToggleSidebar }: EditorNavbarProps) {
  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 h-14 z-40',
        'bg-slate-900 border-b border-slate-700',
        'flex items-center justify-between px-4'
      )}
    >
      {/* Left section - Sidebar toggle */}
      <div className="flex items-center">
        <Button
          variant="ghost"
          size="icon"
          onClick={onToggleSidebar}
          className="text-slate-400 hover:text-slate-200"
          aria-label="Toggle sidebar"
        >
          {isOpen ? (
            <PanelLeftOpen className="h-5 w-5" />
          ) : (
            <PanelLeftClose className="h-5 w-5" />
          )}
        </Button>
      </div>

      {/* Center section - Empty for now */}
      <div />

      {/* Right section - Empty for now */}
      <div />
    </nav>
  );
}
