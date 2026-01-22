import * as React from 'react';
import { X } from 'lucide-react';
import { cn } from '../lib/utils';

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  widthClass?: string;
}

export const Modal: React.FC<ModalProps> = ({ open, onClose, title, children, widthClass }) => {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
      <div className={cn('glass relative max-h-[85vh] w-full max-w-3xl overflow-hidden rounded-2xl border border-white/10 p-6 shadow-2xl', widthClass)}>
        <div className="mb-4 flex items-center justify-between">
          <h3 className="font-display text-xl text-white">{title}</h3>
          <button type="button" aria-label="Close" className="text-gray-400 hover:text-white" onClick={onClose}>
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="space-y-3 overflow-y-auto pr-2 scrollbar-thin">{children}</div>
      </div>
    </div>
  );
};
