# CanvasPro Architecture

## 📐 Design Philosophy

CanvasPro is built on an **Entity-Component-like** data structure, prioritizing flat state and clean separation between "Data" (Store) and "View" (Stage/Inspector).

### Core Principles
1.  **State Sovereignty**: `useCanvasStore` is the single source of truth.
2.  **Mechanics Separation**: Drag logic is decoupled from render logic via `useDragMechanics`.
3.  **Visual Consistency**: All UI elements derive from a unified Slate-based Dark Theme.

## 🏗 Data Model

The application uses a Discriminated Union pattern for type safety:

```typescript
type CanvasElement = 
  | HeadlineAttributes 
  | TextBlockAttributes 
  | InteractionAttributes 
  | MediaAttributes;
```

All elements share `BaseEntity` properties (`uid`, `posX`, `posY`).

## 🔄 State Management

We use a custom hook store pattern (`useCanvasStore`) rather than Context/Redux to minimize boilerplate while maintaining performance.

**Store Responsibilities:**
*   Element CRUD (Add, Move, Update, Delete)
*   Selection State (`activeElementId`)
*   Persistence (Auto-save to `localStorage`)

## 🖱 Drag Mechanics

The `useDragMechanics` hook provides a low-level abstraction over Mouse Events:

*   **initiateDrag**: Captures initial state.
*   **Global Listeners**: Attaches `mousemove`/`mouseup` to `document` to handle fast movements outside the frame.
*   **Delta Calculation**: Returns raw deltas for the consumer (`Stage` or `App`) to interpret (e.g., for clamping).

## 🧩 Component Architecture

```mermaid
graph TD
    App --> ToolSidebar
    App --> Stage
    App --> InspectorPanel
    
    ToolSidebar --(Drag Type)--> App
    App --(Add Element)--> CanvasStore
    
    CanvasStore --(Elements)--> Stage
    Stage --(Select)--> CanvasStore
    
    CanvasStore --(Active Element)--> InspectorPanel
    InspectorPanel --(Update)--> CanvasStore
```

## 🔐 Security & Safety

*   **Sanitization**: All URL inputs are validated in `ElementRenderer`.
*   **Persistence Safety**: `try-catch` blocks prevent storage corruption from crashing the app.
