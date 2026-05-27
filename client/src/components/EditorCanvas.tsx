import React from 'react';
import { Stage, Layer, Rect, Text } from 'react-konva';
import { useEditorStore } from '../store/useEditorStore';
import { useAnimationEngine } from '../hooks/useAnimationEngine';
import { ProfessionalCharacter } from './character/ProfessionalCharacter';

export const EditorCanvas: React.FC = () => {
  const { project, selectedElementId, setSelectedElementId, currentTime } = useEditorStore();
  const { getInterpolatedProperties } = useAnimationEngine();

  const currentScene = project.scenes.find(s => s.id === project.currentSceneId);
  const elements = currentScene?.elements || [];

  const handleSelect = (id: string | null) => {
    setSelectedElementId(id);
  };

  return (
    <div className="flex-1 bg-gray-900 overflow-hidden relative flex items-center justify-center p-8">
      <div className="bg-white shadow-2xl rounded-lg overflow-hidden" style={{ width: '800px', height: '450px' }}>
        <Stage width={800} height={450}>
          <Layer>
            <Rect width={800} height={450} fill={currentScene?.backgroundColor || '#ffffff'} />

            {elements.map((el) => {
              const props = getInterpolatedProperties(el, currentTime);

              if (el.type === 'character') {
                return (
                  <ProfessionalCharacter
                    key={el.id}
                    properties={props}
                    isSelected={selectedElementId === el.id}
                    onSelect={() => handleSelect(el.id)}
                    currentTime={currentTime}
                  />
                );
              }

              if (el.type === 'text') {
                return (
                   <Text
                     key={el.id}
                     text={props.text || 'New Text'}
                     x={props.position.x}
                     y={props.position.y}
                     fontSize={props.fontSize || 24}
                     fill={props.fill || '#000000'}
                     onClick={() => handleSelect(el.id)}
                     draggable
                   />
                );
              }

              return null;
            })}
          </Layer>
        </Stage>
      </div>
    </div>
  );
};
