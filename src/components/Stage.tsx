import { useRef, useEffect } from 'react';
import type { CanvasElement } from '@/types';
import { ElementRenderer } from './ElementRenderer';
import { useDragMechanics } from '@/hooks/useDragMechanics';

// Grid background pattern
const GridPattern = () => (
    <div className="absolute inset-0 pointer-events-none opacity-10" style={{
        backgroundImage: `linear-gradient(#64748b 1px, transparent 1px), linear-gradient(90deg, #64748b 1px, transparent 1px)`,
        backgroundSize: '20px 20px'
    }} />
);

interface StageElementProps {
    data: CanvasElement;
    isActive: boolean;
    onSelect: () => void;
    onMove: (x: number, y: number) => void;
    limitW: number;
    limitH: number;
}

function StageElement({ data, isActive, onSelect, onMove, limitW, limitH }: StageElementProps) {
    const hasMoved = useRef(false);

    const { initiateDrag } = useDragMechanics({
        onStart: () => { hasMoved.current = false; },
        onMove: (_x, _y, dx, dy) => {
            hasMoved.current = true;
            const newX = Math.max(0, Math.min(data.posX + dx, limitW - (data.w || 100)));
            const newY = Math.max(0, Math.min(data.posY + dy, limitH - (data.h || 50)));
            if (newX !== data.posX || newY !== data.posY) {
                onMove(newX, newY);
            }
        },
        onEnd: () => {
            setTimeout(() => { hasMoved.current = false; }, 100);
        }
    });

    return (
        <div
            style={{
                position: 'absolute',
                left: data.posX,
                top: data.posY,
                width: data.w,
                height: data.h,
                zIndex: isActive ? 50 : (data.layerIndex || 1),
            }}
            className={`group ${isActive ? 'ring-2 ring-indigo-500 z-50' : 'hover:ring-1 hover:ring-slate-400'}`}
            onMouseDown={(e) => {
                onSelect();
                initiateDrag(e, data.uid, data.category);
            }}
            onClick={(e) => {
                e.stopPropagation();
                if (!hasMoved.current) onSelect();
            }}
        >
            <div className="w-full h-full relative">
                <ElementRenderer element={data} />
                {isActive && (
                    <div className="absolute -top-3 -right-3 w-6 h-6 bg-indigo-500 rounded-full flex items-center justify-center text-white cursor-pointer shadow-md"
                        onClick={(e) => {
                            e.stopPropagation();
                            // Delete handled by App shortcut for now, but UI button is good
                            const event = new CustomEvent('delete-element', { detail: data.uid });
                            window.dispatchEvent(event);
                        }}>
                        ×
                    </div>
                )}
            </div>
        </div>
    );
}

interface StageProps {
    elements: CanvasElement[];
    activeId: string | null;
    onSelect: (id: string | null) => void;
    onElementMove: (id: string, x: number, y: number) => void;
    onElementAdd: (type: string, x: number, y: number) => void;
    onDelete: (id: string) => void;
}

export function Stage({ elements, activeId, onSelect, onElementMove, onElementAdd: _onElementAdd, onDelete }: StageProps) {
    const stageRef = useRef<HTMLDivElement>(null);

    // Listener for delete event from child ×-button
    useEffect(() => {
        const handler = (e: Event) => onDelete((e as CustomEvent).detail);
        window.addEventListener('delete-element', handler);
        return () => window.removeEventListener('delete-element', handler);
    }, [onDelete]);

    return (
        <div className="flex-1 bg-slate-900 relative overflow-hidden flex items-center justify-center p-10">
            <div
                ref={stageRef}
                className="bg-slate-800 shadow-2xl relative"
                style={{ width: 800, height: 600 }}
                onClick={() => onSelect(null)}
            >
                <GridPattern />
                {elements.map(el => (
                    <StageElement
                        key={el.uid}
                        data={el}
                        isActive={el.uid === activeId}
                        onSelect={() => onSelect(el.uid)}
                        onMove={(x, y) => onElementMove(el.uid, x, y)}
                        limitW={800}
                        limitH={600}
                    />
                ))}
                {elements.length === 0 && (
                    <div className="absolute inset-0 flex items-center justify-center text-slate-600 pointer-events-none">
                        <div className="text-center">
                            <p className="text-xl font-bold">Canvas Empty</p>
                            <p className="text-sm">Select a tool to begin</p>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
