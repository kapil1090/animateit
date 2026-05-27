import React, { useEffect, useRef } from 'react';
import { useEditorStore } from '../store/useEditorStore';

export const AudioEngine: React.FC = () => {
  const { project, currentTime, isPlaying } = useEditorStore();
  const audioRefs = useRef<{ [key: string]: HTMLAudioElement }>({});

  const currentScene = project.scenes.find(s => s.id === project.currentSceneId);
  const audioElements = currentScene?.elements.filter(el => el.type === 'audio') || [];

  useEffect(() => {
    audioElements.forEach(el => {
      if (!audioRefs.current[el.id] && el.properties.src) {
        audioRefs.current[el.id] = new Audio(el.properties.src);
      }

      const audio = audioRefs.current[el.id];
      if (!audio) return;

      audio.volume = el.properties.volume || 1;
      const startTime = el.properties.startTime || 0;
      const sceneTime = currentTime;

      if (isPlaying && sceneTime >= startTime) {
         const offset = sceneTime - startTime;
         if (Math.abs(audio.currentTime - offset) > 0.1) {
           audio.currentTime = offset;
         }
         if (audio.paused) audio.play().catch(() => {});
      } else {
        audio.pause();
      }
    });

    // Cleanup orphaned audio
    Object.keys(audioRefs.current).forEach(id => {
      if (!audioElements.find(el => el.id === id)) {
        audioRefs.current[id].pause();
        delete audioRefs.current[id];
      }
    });
  }, [isPlaying, currentTime, audioElements]);

  return null;
};
