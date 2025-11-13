// src/components/DeleteConfirmModal.tsx

'use client';

import { AlertTriangle, X } from 'lucide-react';

interface DeleteConfirmModalProps {
  isOpen: boolean;
  bookTitle: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export default function DeleteConfirmModal({
  isOpen,
  bookTitle,
  onConfirm,
  onCancel,
}: DeleteConfirmModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in">
      <div 
        className="absolute inset-0 bg-black/50 backdrop-blur-custom" 
        onClick={onCancel}
      ></div>
      
      <div className="relative bg-white rounded-2xl shadow-elegant max-w-md w-full p-8 animate-scale-in">
        <button
          onClick={onCancel}
          className="absolute top-4 right-4 p-1 hover:bg-warm-100 rounded-full transition-colors"
        >
          <X className="w-5 h-5 text-warm-500" />
        </button>

        <div className="flex flex-col items-center text-center mb-6">
          <div className="w-16 h-16 bg-accent-100 rounded-full flex items-center justify-center mb-4">
            <AlertTriangle className="w-8 h-8 text-accent-600" strokeWidth={2} />
          </div>
          <h3 className="text-2xl font-display font-bold text-warm-800 mb-2">
            Delete Book?
          </h3>
          <p className="text-warm-600">
            Are you sure you want to remove
          </p>
          <p className="font-semibold text-warm-800 mt-2 book-title">
            "{bookTitle}"
          </p>
          <p className="text-warm-600 mt-2 text-sm">
            This action cannot be undone.
          </p>
        </div>

        <div className="flex gap-3">
          <button
            onClick={onCancel}
            className="btn-secondary flex-1"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 px-4 py-3 bg-accent-600 hover:bg-accent-700 text-white rounded-lg transition-all hover:shadow-lg font-semibold"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
