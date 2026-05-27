import React, { useState } from 'react';
import { Save, Download, Undo, Redo, Play, Monitor } from 'lucide-react';
import { useEditorStore } from '../store/useEditorStore';
import { ExportModal } from './ExportModal';

export const TopBar: React.FC = () => {
  const { project, undo, redo, saveProject } = useEditorStore();
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = async () => {
    setIsSaving(true);
    try {
      // Mock token for now
      await saveProject('mock-token');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="h-16 bg-slate-950 border-b border-slate-800 flex items-center justify-between px-6 z-50">
      <div className="flex items-center space-x-6">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <Play fill="white" size={16} className="ml-0.5" />
          </div>
          <span className="font-bold text-white tracking-tight">Studio Pro <span className="text-[10px] bg-blue-600/20 text-blue-400 px-1.5 py-0.5 rounded ml-1">BETA</span></span>
        </div>

        <div className="h-6 w-px bg-slate-800" />

        <div className="flex flex-col">
          <span className="text-sm text-slate-100 font-medium">{project.title}</span>
          <span className="text-[10px] text-slate-500 flex items-center italic">
            <div className={`w-1.5 h-1.5 ${isSaving ? 'bg-yellow-500' : 'bg-green-500'} rounded-full mr-1.5 animate-pulse`} />
            {isSaving ? 'Saving...' : 'Auto-saved'}
          </span>
        </div>
      </div>

      <div className="flex items-center space-x-4">
        <div className="flex items-center bg-slate-900 rounded-lg p-1 mr-4">
          <button onClick={undo} className="p-2 text-slate-400 hover:text-white transition-colors">
            <Undo size={18} />
          </button>
          <button onClick={redo} className="p-2 text-slate-400 hover:text-white transition-colors">
            <Redo size={18} />
          </button>
        </div>

        <button className="flex items-center space-x-2 bg-slate-900 border border-slate-800 text-slate-300 px-3 py-2 rounded-lg text-sm hover:bg-slate-800 transition-colors">
          <Monitor size={16} />
          <span>{project.aspectRatio} (16:9)</span>
        </button>

        <button
          onClick={handleSave}
          className="flex items-center space-x-2 text-slate-300 hover:text-white transition-colors px-3 py-2 disabled:opacity-50"
          disabled={isSaving}
        >
          <Save size={18} />
          <span className="text-sm">Save</span>
        </button>

        <button
          onClick={() => setIsExportModalOpen(true)}
          className="bg-blue-600 hover:bg-blue-500 text-white px-5 py-2 rounded-lg text-sm font-semibold transition-all shadow-lg shadow-blue-600/20 flex items-center space-x-2"
        >
          <Download size={18} />
          <span>Export</span>
        </button>
      </div>

      <ExportModal
        isOpen={isExportModalOpen}
        onClose={() => setIsExportModalOpen(false)}
      />
    </div>
  );
};
