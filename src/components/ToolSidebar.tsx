import { toolRegistry } from '@/data/registry';
import { ToolDefinition } from '@/types';
import { useDragMechanics } from '@/hooks/useDragMechanics';

interface ToolItemProps {
    tool: ToolDefinition;
    onDragStart: (type: string) => void;
    onDragEnd: (x: number, y: number) => void;
}

function ToolItem({ tool, onDragStart, onDragEnd }: ToolItemProps) {
    const { initiateDrag } = useDragMechanics({
        onStart: (_id, type) => {
            if (type) onDragStart(type);
        },
        onEnd: (x, y) => onDragEnd(x, y)
    });

    return (
        <div
            onMouseDown={(e) => {
                initiateDrag(e, null, tool.id);
            }}
            className="flex items-center gap-4 p-4 rounded-xl border border-slate-700 bg-slate-800 cursor-grab active:cursor-grabbing hover:border-indigo-500 hover:bg-slate-750 transition-all duration-200 shadow-sm hover:shadow-indigo-500/20 group"
        >
            <div className="w-8 h-8 flex items-center justify-center rounded-lg bg-slate-700 group-hover:bg-indigo-900 group-hover:text-indigo-200 transition-colors">
                <span className="font-bold text-slate-300">{tool.iconName}</span>
            </div>
            <span className="font-medium text-slate-300 group-hover:text-white">{tool.name}</span>
        </div>
    );
}

interface SidebarProps {
    onToolDrag: (type: string) => void;
    onToolDrop: (type: string, x: number, y: number) => void;
}

export function ToolSidebar({ onToolDrag, onToolDrop }: SidebarProps) {
    return (
        <div className="w-[280px] bg-slate-900 border-r border-slate-800 p-6 overflow-y-auto flex flex-col gap-6">
            <div>
                <h2 className="text-xl font-bold text-slate-100 mb-2">Tools</h2>
                <p className="text-xs text-slate-500">Drag to stage</p>
            </div>
            <div className="space-y-3">
                {toolRegistry.map((tool) => (
                    <ToolItem
                        key={tool.id}
                        tool={tool}
                        onDragStart={onToolDrag}
                        onDragEnd={(x, y) => onToolDrop(tool.id, x, y)}
                    />
                ))}
            </div>
        </div>
    );
}
