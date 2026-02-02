# CanvasPro Structure

## 📂 Source Layout (`src/`)

### `/components`
*   **App.tsx**: Main layout orchestrator and event bridge.
*   **ToolSidebar.tsx**: Left panel containing draggable tools (`Headline`, `Media`, etc.).
*   **Stage.tsx**: Central canvas area with grid background and element rendering.
*   **InspectorPanel.tsx**: Right panel for context-aware property editing.
*   **ElementRenderer.tsx**: Visual presentation logic for `CanvasElement` types.

### `/hooks`
*   **useCanvasStore.ts**: Central state management (CRUD operations, Selection, Persistence).
*   **useDragMechanics.ts**: Low-level mouse event handling for drag operations.

### `/data`
*   **registry.ts**: Definitions and default properties for all available tools.

### `/utils`
*   **persistence.ts**: Robust wrapper for `localStorage` I/O.
*   **htmlGenerator.ts**: (Legacy/Export) Logic for generating output code.
*   **errorHandler.ts**: Error boundary utilities.

### `/types`
*   **index.ts**: Core TypeScript definitions (`CanvasElement`, `BaseEntity`, `CanvasState`).

## 🔄 core Flows

1.  **Tool Drag**: `ToolSidebar` initiates drag via `useDragMechanics`. `App` listens for drop coordinates.
2.  **Element Rendering**: `Stage` maps `state.elements` to `ElementRenderer` components.
3.  **Property Updates**: `InspectorPanel` emits changes -> `useCanvasStore` updates state -> `Stage` re-renders.
