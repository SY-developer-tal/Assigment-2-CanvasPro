import { useEffect, useRef } from 'react';
import { ToolSidebar } from './components/ToolSidebar';
import { Stage } from './components/Stage';
import { InspectorPanel } from './components/InspectorPanel';
import { useCanvasStore } from './hooks/useCanvasStore';

function App() {
  const {
    state,
    addElement,
    moveElement,
    updateElement,
    deleteElement,
    setActive,
    activeElement
  } = useCanvasStore();

  const stageContainerRef = useRef<HTMLDivElement>(null);

  // Handle keyboard shortcuts
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if ((e.key === 'Delete' || e.key === 'Backspace') && state.activeElementId) {
        if (['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement).tagName)) return;
        deleteElement(state.activeElementId);
      }
      if (e.key === 'Escape') setActive(null);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [state.activeElementId, deleteElement, setActive]);

  const handleSidebarDragEnd = (type: string, x: number, y: number) => {
    // Check if dropped on stage
    if (!stageContainerRef.current) return;
    const rect = stageContainerRef.current.getBoundingClientRect();

    if (
      x >= rect.left &&
      x <= rect.right &&
      y >= rect.top &&
      y <= rect.bottom
    ) {
      // Calculate relative position
      const relativeX = x - rect.left;
      const relativeY = y - rect.top;
      // Center the element roughly (assuming standard size)
      addElement(type, relativeX - 50, relativeY - 25);
    }
  };


  return (
    <div className="h-screen flex flex-col bg-slate-950 text-slate-100 font-sans overflow-hidden">
      {/* Header */}
      <header className="h-14 bg-slate-900 border-b border-slate-800 px-6 flex items-center justify-between shrink-0 z-10">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center font-bold text-white shadow-lg shadow-indigo-500/20">
            CP
          </div>
          <div>
            <h1 className="text-lg font-bold leading-none">CanvasPro</h1>
            <span className="text-[10px] text-slate-500 uppercase tracking-widest font-semibold">Builder</span>
          </div>
        </div>
        <div className="flex gap-3">
          <button
            className="px-4 py-1.5 text-sm font-medium text-slate-300 hover:text-white transition-colors"
            onClick={() => { /* Preview Logic - maybe later */ }}
          >
            Preview
          </button>
          <button className="px-4 py-1.5 text-sm font-medium bg-indigo-600 hover:bg-indigo-500 text-white rounded-md shadow-lg shadow-indigo-500/20 transition-all">
            Publish
          </button>
        </div>
      </header>

      {/* Main Layout */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Sidebar */}
        <ToolSidebar
          onToolDrag={(_type) => { /* Optional: add drag start logic here */ }}
          onToolDrop={handleSidebarDragEnd}
        />

        {/* Stage Area */}
        <div className="flex-1 bg-slate-950 relative overflow-hidden flex flex-col">
          <div className="flex-1 relative overflow-auto custom-scrollbar flex items-center justify-center p-8" ref={stageContainerRef}>
            <Stage
              elements={state.elements}
              activeId={state.activeElementId}
              onSelect={setActive}
              onElementMove={moveElement}
              onElementAdd={addElement} // Dropping within stage
              onDelete={deleteElement}
            />
          </div>
        </div>

        {/* Right Inspector */}
        <InspectorPanel
          element={activeElement}
          onUpdate={(updates) => {
            if (activeElement) updateElement(activeElement.uid, updates);
          }}
        />
      </div>
    </div>
  );
}

export default App;
