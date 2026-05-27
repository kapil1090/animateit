import React from 'react';
import { Play, Pause, SkipBack, SkipForward, Plus, Layers } from 'lucide-react';
import { useEditorStore } from '../store/useEditorStore';

export const Timeline: React.FC = () => {
  const { project, currentTime, setCurrentTime, isPlaying, setIsPlaying } = useEditorStore();
  const currentScene = project.scenes.find(s => s.id === project.currentSceneId);
  const duration = currentScene?.duration || 5;

  const handleTogglePlay = () => setIsPlaying(!isPlaying);

  const handleTimeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCurrentTime(parseFloat(e.target.value));
  };

  return (
    <div className="h-64 bg-slate-900 border-t border-slate-800 flex flex-col text-white">
      {/* Controls */}
      <div className="h-12 border-b border-slate-800 flex items-center px-4 justify-between bg-slate-900/50 backdrop-blur-md">
        <div className="flex items-center space-x-4">
          <button onClick={() => setCurrentTime(0)} className="hover:text-blue-400 transition-colors">
            <SkipBack size={20} />
          </button>
          <button onClick={handleTogglePlay} className="w-8 h-8 flex items-center justify-center bg-blue-600 rounded-full hover:bg-blue-500 transition-colors">
            {isPlaying ? <Pause size={16} fill="white" /> : <Play size={16} className="ml-1" fill="white" />}
          </button>
          <button className="hover:text-blue-400 transition-colors">
            <SkipForward size={20} />
          </button>
          <div className="text-sm font-mono text-slate-400">
            {currentTime.toFixed(2)}s / {duration.toFixed(2)}s
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <button className="px-3 py-1 bg-slate-800 rounded text-xs hover:bg-slate-700 transition-colors flex items-center">
            <Plus size={14} className="mr-1" /> Add Keyframe
          </button>
        </div>
      </div>

      {/* Track Area */}
      <div className="flex-1 overflow-y-auto relative">
         <div className="flex">
            {/* Layer Labels */}
            <div className="w-48 border-r border-slate-800 sticky left-0 z-10 bg-slate-900">
              {currentScene?.elements.map((el) => (
                <div key={el.id} className="h-10 px-4 flex items-center border-b border-slate-800/50 text-xs truncate text-slate-300">
                  <Layers size={14} className="mr-2 opacity-50" />
                  {el.name}
                </div>
              ))}
            </div>

            {/* Time Grid */}
            <div className="flex-1 relative min-w-full h-full" style={{ width: `${duration * 100}px` }}>
              {/* Playhead */}
              <div
                className="absolute top-0 bottom-0 w-px bg-red-500 z-20 pointer-events-none"
                style={{ left: `${(currentTime / duration) * 100}%` }}
              >
                <div className="w-3 h-3 bg-red-500 rounded-full -ml-1.5 -mt-1.5" />
              </div>

              {/* Slider for seeking */}
              <input
                type="range"
                min={0}
                max={duration}
                step={0.01}
                value={currentTime}
                onChange={handleTimeChange}
                className="absolute inset-0 w-full opacity-0 cursor-pointer z-30"
              />

              {/* Keyframes visualization */}
              {currentScene?.elements.map((el) => (
                <div key={el.id} className="h-10 border-b border-slate-800/50 relative">
                  {el.keyframes.map((k, idx) => (
                    <div
                      key={idx}
                      className="absolute top-1/2 -translate-y-1/2 w-2 h-2 bg-blue-400 rotate-45 border border-white/20"
                      style={{ left: `${(k.time / duration) * 100}%` }}
                    />
                  ))}
                </div>
              ))}
            </div>
         </div>
      </div>
    </div>
  );
};
