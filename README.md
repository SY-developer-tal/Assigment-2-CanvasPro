# CanvasPro - Professional Page Builder

CanvasPro is a modern, high-performance visual builder for creating landing page layouts. Built with a dark-themed UI and professional tooling, it enables rapid prototyping and production-ready design generation.

## 🚀 Key Features

*   **Cyberpunk UI**: Sleek, dark-mode interface optimized for long focused sessions.
*   **Precision Drag & Drop**: Custom mechanics engine (`useDragMechanics`) for pixel-perfect placement.
*   **Entity-Component System**: Robust data model supporting `Headline`, `Textblock`, `Media`, and `Interaction` entities.
*   **Smart Stage**: Infinite canvas area with grid snapping visuals and automatic boundary constraints.
*   **Persistence**: Auto-saving state management to prevent work loss.

## 🛠 Tech Stack

*   **Core**: React 18, TypeScript 5
*   **Build**: Vite 5
*   **Styling**: Tailwind CSS 3 (Dark Mode Preset)
*   **State**: React Hooks (Custom Store Pattern)

## 🏁 Getting Started

### Prerequisites

*   Node.js v18+
*   npm v9+

### Installation

1.  Clone the repository:
    ```bash
    git clone canvas-pro-builder
    cd canvas-pro-builder
    ```

2.  Install dependencies:
    ```bash
    npm install
    ```

### Development

Start the local development server:

```bash
npm run dev
```

Visit `http://localhost:5173` to launch the builder.

## 📖 Usage Guide

1.  **Select a Tool**: Use the left sidebar to pick a tool (Headline, Media, etc.).
2.  **Drag to Stage**: Drag the icon onto the central grid stage.
3.  **Inspect & Edit**: Select any element to open the Inspector Panel on the right.
4.  **Customize**: Adjust properties like size, color, radius, and padding in real-time.

## 🏗 Architecture

CanvasPro follows a strict unidirectional data flow:

```
ToolSidebar -> (Initiate Drag) -> App -> (Drop Event) -> CanvasStore -> Stage
```

*   **Stage**: Render-optimized display layer.
*   **CanvasStore**: Centralized state management with auto-persistence.
*   **Inspector**: Context-aware property editor.

For deep technical details, see [ARCHITECTURE.md](./ARCHITECTURE.md).

## 📄 License

Proprietary/Internal Use Only.
