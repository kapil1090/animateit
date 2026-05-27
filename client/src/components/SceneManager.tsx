import React from 'react';
import { Plus, Layout, Copy, Trash2 } from 'lucide-react';
import { useEditorStore } from '../store/useEditorStore';

export const SceneManager: React.FC = () => {
  const { project, setCurrentScene, addScene } = useEditorStore();

  return (
    <div className="w-64 bg-slate-900 border-r border-slate-800 flex flex-col">
      <div className="p-4 border-b border-slate-800 flex items-center justify-between bg-slate-950/30">
        <h3 className="text-white font-medium text-xs uppercase tracking-widest flex items-center">
          <Layout size={14} className="mr-2 text-blue-500" />
          Scenes
        </h3>
        <button
          onClick={addScene}
          className="p-1.5 bg-blue-600/10 hover:bg-blue-600/20 text-blue-400 rounded-md transition-all"
        >
          <Plus size={14} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-3 space-y-3 custom-scrollbar">
        {project.scenes.map((scene, index) => (
          <div
            key={scene.id}
            onClick={() => setCurrentScene(scene.id)}
            className={`group relative rounded-xl overflow-hidden cursor-pointer transition-all border-2 ${
              project.currentSceneId === scene.id ? 'border-blue-500 shadow-lg shadow-blue-500/10' : 'border-slate-800 hover:border-slate-700'
            }`}
          >
            {/* Scene Thumbnail Preview */}
            <div className="aspect-video bg-slate-800 flex items-center justify-center overflow-hidden">
               <div className="text-[10px] text-slate-600 font-mono">SCENE {index + 1}</div>
               {/* Elements indicator */}
               <div className="absolute bottom-2 left-2 flex -space-x-1">
                  {scene.elements.slice(0, 3).map((_, i) => (
                    <div key={i} className="w-3 h-3 rounded-full bg-blue-500/50 border border-slate-900" />
                  ))}
               </div>
            </div>

            <div className="p-2.5 bg-slate-900/90 backdrop-blur-sm flex items-center justify-between">
               <div className="flex flex-col">
                 <span className="text-xs font-semibold text-slate-200 truncate w-32">{scene.name}</span>
                 <span className="text-[9px] text-slate-500">{scene.duration}s</span>
               </div>
               <div className="opacity-0 group-hover:opacity-100 transition-opacity flex items-center space-x-1">
                  <button className="p-1 hover:text-blue-400 text-slate-500"><Copy size={12} /></button>
                  <button className="p-1 hover:text-red-400 text-slate-500"><Trash2 size={12} /></button>
               </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
