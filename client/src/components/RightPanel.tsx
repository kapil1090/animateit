import React from 'react';
import { Settings, Move, Trash2 } from 'lucide-react';
import { useEditorStore } from '../store/useEditorStore';

export const RightPanel: React.FC = () => {
  const { selectedElementId, project, updateElement, removeElement, addKeyframe, currentTime } = useEditorStore();

  const currentScene = project.scenes.find(s => s.id === project.currentSceneId);
  const selectedElement = currentScene?.elements.find(el => el.id === selectedElementId);

  if (!selectedElement) {
    return (
      <div className="w-80 bg-slate-900 border-l border-slate-800 flex flex-col items-center justify-center p-8 text-center">
        <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mb-4">
          <Settings className="text-slate-600" size={32} />
        </div>
        <p className="text-slate-500 text-sm">Select an element to edit its properties</p>
      </div>
    );
  }

  const handlePropChange = (key: string, value: any) => {
    updateElement(selectedElement.id, { [key]: value });
  };

  const handleAddKeyframe = () => {
     addKeyframe(selectedElement.id, currentTime, selectedElement.properties);
  };

  return (
    <div className="w-80 bg-slate-900 border-l border-slate-800 flex flex-col">
      <div className="p-4 border-b border-slate-800 flex items-center justify-between bg-slate-950/30">
        <h3 className="text-white font-medium text-sm flex items-center uppercase tracking-wider">
          <Settings size={16} className="mr-2 text-blue-500" />
          Properties
        </h3>
        <button
          onClick={() => removeElement(selectedElement.id)}
          className="p-2 text-slate-500 hover:text-red-400 transition-colors"
        >
          <Trash2 size={16} />
        </button>
      </div>

      <div className="p-6 space-y-6 overflow-y-auto flex-1 custom-scrollbar">
        {/* Transform Section */}
        <div className="space-y-4">
          <label className="text-[10px] text-slate-500 font-bold uppercase tracking-widest flex items-center">
             <Move size={12} className="mr-1.5" /> Transform
          </label>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs text-slate-400 mb-1.5 block">Pos X</label>
              <input
                type="number"
                value={selectedElement.properties.position.x}
                onChange={(e) => updateElement(selectedElement.id, { position: { ...selectedElement.properties.position, x: parseFloat(e.target.value) } })}
                className="w-full bg-slate-800 border border-slate-700 rounded px-2 py-1.5 text-sm text-slate-200 focus:outline-none focus:border-blue-500 transition-colors"
              />
            </div>
            <div>
              <label className="text-xs text-slate-400 mb-1.5 block">Pos Y</label>
              <input
                type="number"
                value={selectedElement.properties.position.y}
                onChange={(e) => updateElement(selectedElement.id, { position: { ...selectedElement.properties.position, y: parseFloat(e.target.value) } })}
                className="w-full bg-slate-800 border border-slate-700 rounded px-2 py-1.5 text-sm text-slate-200 focus:outline-none focus:border-blue-500 transition-colors"
              />
            </div>
          </div>
        </div>

        {/* Animation Control */}
        <div className="pt-4 border-t border-slate-800">
           <button
            onClick={handleAddKeyframe}
            className="w-full py-2.5 bg-blue-600/10 hover:bg-blue-600/20 text-blue-400 border border-blue-600/30 rounded-lg text-xs font-semibold transition-all flex items-center justify-center"
           >
             Capture Keyframe at {currentTime.toFixed(2)}s
           </button>
        </div>

        {/* Color Adjustments */}
        {selectedElement.type === 'character' && (
           <div className="space-y-4 pt-4 border-t border-slate-800">
              <label className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Colors</label>
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-400">Clothes</span>
                <input
                  type="color"
                  value={selectedElement.properties.clothesColor || '#3B82F6'}
                  onChange={(e) => handlePropChange('clothesColor', e.target.value)}
                  className="w-8 h-8 rounded cursor-pointer bg-transparent"
                />
              </div>
           </div>
        )}

        {/* Text Properties */}
        {selectedElement.type === 'text' && (
           <div className="space-y-4 pt-4 border-t border-slate-800">
              <label className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Text Content</label>
              <textarea
                value={selectedElement.properties.text}
                onChange={(e) => handlePropChange('text', e.target.value)}
                className="w-full h-24 bg-slate-800 border border-slate-700 rounded p-2 text-sm text-slate-200 focus:outline-none focus:border-blue-500"
              />
           </div>
        )}
      </div>
    </div>
  );
};
