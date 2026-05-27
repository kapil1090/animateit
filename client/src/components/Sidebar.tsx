import React from 'react';
import { User, Box, Image, Type, Smile, Music, Upload } from 'lucide-react';
import { useEditorStore } from '../store/useEditorStore';

const categories = [
  { id: 'characters', icon: <User size={20} />, label: 'Characters' },
  { id: 'props', icon: <Box size={20} />, label: 'Props' },
  { id: 'backgrounds', icon: <Image size={20} />, label: 'Backgrounds' },
  { id: 'text', icon: <Type size={20} />, label: 'Text' },
  { id: 'stickers', icon: <Smile size={20} />, label: 'Stickers' },
  { id: 'music', icon: <Music size={20} />, label: 'Music' },
  { id: 'uploads', icon: <Upload size={20} />, label: 'Uploads' },
];

export const Sidebar: React.FC = () => {
  const [activeCategory, setActiveCategory] = React.useState('characters');
  const { addElement } = useEditorStore();

  const handleAddCharacter = (name: string, skin: string, clothes: string) => {
    addElement({
      type: 'character',
      name,
      properties: {
        position: { x: 400, y: 225 },
        scale: { x: 1, y: 1 },
        rotation: 0,
        opacity: 1,
        skinColor: skin,
        clothesColor: clothes,
      },
      keyframes: [],
      layer: 1,
      visible: true,
      locked: false,
    });
  };

  const handleAddText = () => {
     addElement({
      type: 'text',
      name: 'New Text',
      properties: {
        position: { x: 300, y: 200 },
        scale: { x: 1, y: 1 },
        rotation: 0,
        opacity: 1,
        text: 'Enter Text Here',
        fontSize: 32,
        fill: '#000000',
      },
      keyframes: [],
      layer: 2,
      visible: true,
      locked: false,
    });
  }

  return (
    <div className="w-72 bg-slate-900 border-r border-slate-800 flex flex-col">
      <div className="flex-1 flex overflow-hidden">
        {/* Category Icons */}
        <div className="w-20 bg-slate-950 border-r border-slate-800 flex flex-col items-center py-4 space-y-4">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`p-3 rounded-xl transition-all duration-300 ${
                activeCategory === cat.id ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20' : 'text-slate-500 hover:text-slate-300'
              }`}
              title={cat.label}
            >
              {cat.icon}
            </button>
          ))}
        </div>

        {/* Content Panel */}
        <div className="flex-1 p-4 overflow-y-auto bg-slate-900">
          <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">{activeCategory}</h3>

          {activeCategory === 'characters' && (
            <div className="grid grid-cols-2 gap-3">
              {[
                { name: 'Business Man', skin: '#FFDBAC', clothes: '#3B82F6' },
                { name: 'Office Lady', skin: '#F1C27D', clothes: '#EC4899' },
                { name: 'Student', skin: '#E0AC69', clothes: '#10B981' },
                { name: 'Doctor', skin: '#FFDBAC', clothes: '#ffffff' },
              ].map((char) => (
                <button
                  key={char.name}
                  onClick={() => handleAddCharacter(char.name, char.skin, char.clothes)}
                  className="group relative bg-slate-800 rounded-lg p-4 hover:bg-slate-700 transition-all border border-slate-700/50 hover:border-blue-500/50 overflow-hidden"
                >
                  <div className="h-16 flex items-center justify-center mb-2">
                    <div className="w-8 h-8 rounded-full bg-slate-600 animate-pulse" />
                  </div>
                  <span className="text-xs text-slate-400 block text-center truncate">{char.name}</span>
                </button>
              ))}
            </div>
          )}

          {activeCategory === 'text' && (
             <div className="space-y-4">
               <button
                onClick={handleAddText}
                className="w-full py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-sm font-medium transition-colors"
               >
                 Add Heading
               </button>
               <div className="grid grid-cols-1 gap-2">
                  <div className="p-3 bg-slate-800 rounded-lg text-xs text-slate-400 border border-slate-700 border-dashed text-center">
                    More text presets coming soon
                  </div>
               </div>
             </div>
          )}
        </div>
      </div>
    </div>
  );
};
