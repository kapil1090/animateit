import { create } from 'zustand';
import type { Project, Scene, AnimationElement, ElementProperties } from '../../../shared/types';
import { api } from '../lib/api';

interface EditorState {
  project: Project;
  selectedElementId: string | null;
  currentTime: number;
  isPlaying: boolean;
  zoom: number;
  history: Project[];
  historyIndex: number;

  // Actions
  setProject: (project: Project) => void;
  setSelectedElementId: (id: string | null) => void;
  setCurrentTime: (time: number) => void;
  setIsPlaying: (isPlaying: boolean) => void;
  setZoom: (zoom: number) => void;

  // Element Actions
  addElement: (element: Omit<AnimationElement, 'id'>) => void;
  updateElement: (id: string, properties: Partial<ElementProperties>) => void;
  removeElement: (id: string) => void;

  // Keyframe Actions
  addKeyframe: (elementId: string, time: number, properties: Partial<ElementProperties>) => void;
  removeKeyframe: (elementId: string, time: number) => void;

  // Scene Actions
  addScene: () => void;
  setCurrentScene: (id: string) => void;

  // History Actions
  undo: () => void;
  redo: () => void;
  saveHistory: () => void;

  // Persistence
  saveProject: (token: string) => Promise<void>;
  loadProject: (id: string, token: string) => Promise<void>;
}

const initialProject: Project = {
  id: 'default-project',
  title: 'Untitled Animation',
  aspectRatio: '16:9',
  scenes: [
    {
      id: 'scene-1',
      name: 'Scene 1',
      duration: 5,
      elements: [],
      backgroundColor: '#ffffff',
    },
  ],
  currentSceneId: 'scene-1',
};

export const useEditorStore = create<EditorState>((set, get) => ({
  project: initialProject,
  selectedElementId: null,
  currentTime: 0,
  isPlaying: false,
  zoom: 1,
  history: [initialProject],
  historyIndex: 0,

  setProject: (project) => set({ project }),
  setSelectedElementId: (id) => set({ selectedElementId: id }),
  setCurrentTime: (time) => set({ currentTime: time }),
  setIsPlaying: (isPlaying) => set({ isPlaying }),
  setZoom: (zoom) => set({ zoom }),

  saveHistory: () => {
    const { project, history, historyIndex } = get();
    const newHistory = history.slice(0, historyIndex + 1);
    newHistory.push(JSON.parse(JSON.stringify(project)));
    if (newHistory.length > 50) newHistory.shift();
    set({ history: newHistory, historyIndex: newHistory.length - 1 });
  },

  undo: () => {
    const { history, historyIndex } = get();
    if (historyIndex > 0) {
      const prevProject = history[historyIndex - 1];
      set({ project: JSON.parse(JSON.stringify(prevProject)), historyIndex: historyIndex - 1 });
    }
  },

  redo: () => {
    const { history, historyIndex } = get();
    if (historyIndex < history.length - 1) {
      const nextProject = history[historyIndex + 1];
      set({ project: JSON.parse(JSON.stringify(nextProject)), historyIndex: historyIndex + 1 });
    }
  },

  addElement: (elementData) => {
    const state = get();
    const currentScene = state.project.scenes.find(s => s.id === state.project.currentSceneId);
    if (!currentScene) return;

    const newElement: AnimationElement = {
      ...elementData,
      id: Math.random().toString(36).substr(2, 9),
    };

    const updatedScenes = state.project.scenes.map(s =>
      s.id === state.project.currentSceneId
        ? { ...s, elements: [...s.elements, newElement] }
        : s
    );

    set({
      project: { ...state.project, scenes: updatedScenes },
      selectedElementId: newElement.id
    });
    get().saveHistory();
  },

  updateElement: (id, properties) => {
    const state = get();
    const updatedScenes = state.project.scenes.map(s => ({
      ...s,
      elements: s.elements.map(el =>
        el.id === id ? { ...el, properties: { ...el.properties, ...properties } } : el
      )
    }));
    set({ project: { ...state.project, scenes: updatedScenes } });
  },

  removeElement: (id) => {
    const state = get();
    const updatedScenes = state.project.scenes.map(s => ({
      ...s,
      elements: s.elements.filter(el => el.id !== id)
    }));
    set({
      project: { ...state.project, scenes: updatedScenes },
      selectedElementId: state.selectedElementId === id ? null : state.selectedElementId
    });
    get().saveHistory();
  },

  addKeyframe: (elementId, time, properties) => {
    const state = get();
    const updatedScenes = state.project.scenes.map(s => ({
      ...s,
      elements: s.elements.map(el => {
        if (el.id !== elementId) return el;

        const existingKeyframeIndex = el.keyframes.findIndex(k => k.time === time);
        const newKeyframes = [...el.keyframes];

        if (existingKeyframeIndex >= 0) {
          newKeyframes[existingKeyframeIndex] = { ...newKeyframes[existingKeyframeIndex], properties: { ...newKeyframes[existingKeyframeIndex].properties, ...properties } };
        } else {
          newKeyframes.push({ time, properties, easing: 'linear' });
          newKeyframes.sort((a, b) => a.time - b.time);
        }

        return { ...el, keyframes: newKeyframes };
      })
    }));
    set({ project: { ...state.project, scenes: updatedScenes } });
    get().saveHistory();
  },

  removeKeyframe: (elementId, time) => {
    const state = get();
    const updatedScenes = state.project.scenes.map(s => ({
      ...s,
      elements: s.elements.map(el =>
        el.id === elementId
          ? { ...el, keyframes: el.keyframes.filter(k => k.time !== time) }
          : el
      )
    }));
    set({ project: { ...state.project, scenes: updatedScenes } });
    get().saveHistory();
  },

  addScene: () => {
    const state = get();
    const newScene: Scene = {
      id: Math.random().toString(36).substr(2, 9),
      name: `Scene ${state.project.scenes.length + 1}`,
      duration: 5,
      elements: [],
      backgroundColor: '#ffffff',
    };
    set({
      project: {
        ...state.project,
        scenes: [...state.project.scenes, newScene],
        currentSceneId: newScene.id
      }
    });
    get().saveHistory();
  },

  setCurrentScene: (id) => set((state) => ({
    project: { ...state.project, currentSceneId: id },
    currentTime: 0,
    isPlaying: false
  })),

  saveProject: async (token) => {
    const { project } = get();
    if (project.id === 'default-project') {
      const res = await api.post('/projects', project, token);
      set({ project: res });
    } else {
      await api.put(`/projects/${project.id}`, project, token);
    }
  },

  loadProject: async (id, token) => {
    const project = await api.get(`/projects/${id}`, token);
    set({ project, history: [project], historyIndex: 0 });
  }
}));
