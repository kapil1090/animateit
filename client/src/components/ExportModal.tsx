import React, { useState } from 'react';
import { Video, Image, X, Download, CheckCircle2, Loader2 } from 'lucide-react';

interface ExportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ExportModal: React.FC<ExportModalProps> = ({ isOpen, onClose }) => {
  const [status, setStatus] = useState<'idle' | 'rendering' | 'completed'>('idle');
  const [progress, setProgress] = useState(0);

  if (!isOpen) return null;

  const handleExport = () => {
    setStatus('rendering');
    let p = 0;
    const interval = setInterval(() => {
      p += 5;
      setProgress(p);
      if (p >= 100) {
        clearInterval(interval);
        setStatus('completed');
      }
    }, 150);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-lg shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-300">
        <div className="p-8">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h2 className="text-2xl font-bold text-white mb-1">Export Project</h2>
              <p className="text-slate-400 text-sm">Choose your preferred export format</p>
            </div>
            <button onClick={onClose} className="p-2 hover:bg-slate-800 rounded-full transition-colors">
              <X size={24} className="text-slate-500" />
            </button>
          </div>

          {status === 'idle' && (
            <div className="space-y-4">
              <button
                onClick={() => {}}
                className="w-full flex items-center p-5 bg-slate-800/50 border border-slate-700 hover:border-blue-500/50 rounded-2xl transition-all group"
              >
                <div className="w-12 h-12 bg-blue-600/10 rounded-xl flex items-center justify-center mr-4 group-hover:bg-blue-600/20">
                  <Video className="text-blue-500" size={24} />
                </div>
                <div className="text-left">
                  <div className="text-white font-semibold">MP4 Video</div>
                  <div className="text-slate-500 text-xs">High quality 1080p animation</div>
                </div>
              </button>

              <button
                onClick={() => {}}
                className="w-full flex items-center p-5 bg-slate-800/50 border border-slate-700 hover:border-blue-500/50 rounded-2xl transition-all group"
              >
                <div className="w-12 h-12 bg-emerald-600/10 rounded-xl flex items-center justify-center mr-4 group-hover:bg-emerald-600/20">
                  <Image className="text-emerald-500" size={24} />
                </div>
                <div className="text-left">
                  <div className="text-white font-semibold">GIF Animation</div>
                  <div className="text-slate-500 text-xs">Perfect for social media</div>
                </div>
              </button>

              <div className="pt-8 flex space-x-3">
                <button onClick={onClose} className="flex-1 py-3 text-slate-400 font-semibold hover:text-white transition-colors">
                  Cancel
                </button>
                <button
                  onClick={handleExport}
                  className="flex-1 py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl shadow-lg shadow-blue-600/20 flex items-center justify-center space-x-2"
                >
                  <Download size={18} />
                  <span>Export Now</span>
                </button>
              </div>
            </div>
          )}

          {status === 'rendering' && (
            <div className="py-12 flex flex-col items-center">
              <div className="relative w-24 h-24 mb-8">
                <Loader2 className="w-24 h-24 text-blue-500 animate-spin absolute inset-0 opacity-20" />
                <div className="absolute inset-0 flex items-center justify-center text-xl font-bold text-white">
                  {progress}%
                </div>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Rendering your masterpiece...</h3>
              <p className="text-slate-400 text-sm mb-8 text-center max-w-xs">
                We're stitching everything together. This might take a few moments.
              </p>
              <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                <div
                  className="bg-blue-600 h-full transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          )}

          {status === 'completed' && (
             <div className="py-12 flex flex-col items-center text-center">
               <div className="w-20 h-20 bg-emerald-500/10 rounded-full flex items-center justify-center mb-6">
                 <CheckCircle2 className="text-emerald-500" size={40} />
               </div>
               <h3 className="text-2xl font-bold text-white mb-2">Ready for download!</h3>
               <p className="text-slate-400 text-sm mb-8">
                 Your animation has been successfully rendered and is ready to share.
               </p>
               <button
                className="w-full py-4 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl shadow-lg shadow-emerald-600/20 flex items-center justify-center space-x-2"
               >
                 <Download size={20} />
                 <span>Download Animation</span>
               </button>
             </div>
          )}
        </div>
      </div>
    </div>
  );
};
