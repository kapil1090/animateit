import { Sidebar } from './components/Sidebar';
import { EditorCanvas } from './components/EditorCanvas';
import { RightPanel } from './components/RightPanel';
import { Timeline } from './components/Timeline';
import { TopBar } from './components/TopBar';
import { SceneManager } from './components/SceneManager';
import { AudioEngine } from './components/AudioEngine';

/**
 * Main Application Component
 *
 * Provides the core layout for the professional animation studio,
 * including sidebar for assets, scene management, canvas for editing,
 * property panel, and the multi-track timeline.
 */
function App() {
  return (
    <div className="flex flex-col h-screen bg-slate-950 font-sans text-slate-200 selection:bg-blue-500/30">
      <TopBar />

      <div className="flex-1 flex overflow-hidden">
        <Sidebar />
        <SceneManager />
        <EditorCanvas />
        <RightPanel />
      </div>

      <Timeline />

      {/* Background engines */}
      <AudioEngine />
    </div>
  );
}

export default App;
