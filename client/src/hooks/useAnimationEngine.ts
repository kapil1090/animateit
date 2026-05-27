import { useEffect, useRef } from 'react';
import { useEditorStore } from '../store/useEditorStore';
import type { AnimationElement, ElementProperties, Keyframe } from '../../../shared/types';

export const useAnimationEngine = () => {
  const { isPlaying, currentTime, setCurrentTime, project, setIsPlaying } = useEditorStore();
  const requestRef = useRef<number | null>(null);
  const previousTimeRef = useRef<number | null>(null);

  const currentScene = project.scenes.find(s => s.id === project.currentSceneId);
  const duration = currentScene?.duration || 0;

  useEffect(() => {
    const animate = (time: number) => {
      if (previousTimeRef.current !== null) {
        const deltaTime = (time - previousTimeRef.current) / 1000;
        let nextTime = currentTime + deltaTime;

        if (nextTime >= duration) {
          nextTime = 0;
          setIsPlaying(false);
          setCurrentTime(0);
          previousTimeRef.current = null;
          return;
        }

        setCurrentTime(nextTime);
      }
      previousTimeRef.current = time;
      requestRef.current = requestAnimationFrame(animate);
    };

    if (isPlaying) {
      requestRef.current = requestAnimationFrame(animate);
    } else {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
      previousTimeRef.current = null;
    }
    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [isPlaying, currentTime, duration, setCurrentTime, setIsPlaying]);

  const interpolateValue = (v1: any, v2: any, alpha: number): any => {
    if (typeof v1 === 'number' && typeof v2 === 'number') {
      return v1 + (v2 - v1) * alpha;
    }
    if (typeof v1 === 'object' && typeof v2 === 'object' && v1 !== null && v2 !== null) {
      const result: any = {};
      for (const key in v1) {
        result[key] = interpolateValue(v1[key], v2[key], alpha);
      }
      return result;
    }
    return alpha < 0.5 ? v1 : v2;
  };

  const getInterpolatedProperties = (element: AnimationElement, time: number): ElementProperties => {
    if (element.keyframes.length === 0) return element.properties;

    // Find surrounding keyframes
    let prevKey: Keyframe | null = null;
    let nextKey: Keyframe | null = null;

    for (const key of element.keyframes) {
      if (key.time <= time) {
        if (!prevKey || key.time > prevKey.time) prevKey = key;
      } else {
        if (!nextKey || key.time < nextKey.time) nextKey = key;
      }
    }

    if (!prevKey && !nextKey) return element.properties;
    if (!prevKey) return { ...element.properties, ...nextKey!.properties } as ElementProperties;
    if (!nextKey) return { ...element.properties, ...prevKey.properties } as ElementProperties;

    const alpha = (time - prevKey.time) / (nextKey.time - prevKey.time);

    const interpolatedProps = interpolateValue(prevKey.properties, nextKey.properties, alpha);

    return {
      ...element.properties,
      ...interpolatedProps
    } as ElementProperties;
  };

  return {
    getInterpolatedProperties,
  };
};
