export type ElementType = 'character' | 'prop' | 'background' | 'text' | 'shape' | 'sticker' | 'audio';

export interface Vector2D {
  x: number;
  y: number;
}

export interface ElementProperties {
  position: Vector2D;
  scale: Vector2D;
  rotation: number;
  opacity: number;
  fill?: string;
  text?: string;
  fontSize?: number;
  fontFamily?: string;
  volume?: number;
  startTime?: number;
  src?: string;
  [key: string]: any;
}

export interface Keyframe {
  time: number; // in seconds
  properties: Partial<ElementProperties>;
  easing?: 'linear' | 'ease-in' | 'ease-out' | 'ease-in-out';
}

export interface AnimationElement {
  id: string;
  type: ElementType;
  name: string;
  properties: ElementProperties;
  keyframes: Keyframe[];
  layer: number;
  visible: boolean;
  locked: boolean;
  assetId?: string;
}

export interface Scene {
  id: string;
  name: string;
  duration: number; // in seconds
  elements: AnimationElement[];
  backgroundColor: string;
}

export interface Project {
  id: string;
  title: string;
  aspectRatio: '16:9' | '9:16' | '1:1';
  scenes: Scene[];
  currentSceneId: string;
}
