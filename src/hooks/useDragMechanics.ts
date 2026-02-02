import { useRef, useCallback } from 'react';

interface DragContext {
    active: boolean;
    originX: number;
    originY: number;
    lastX: number;
    lastY: number;
    elementId: string | null;
    toolType: string | null;
}

interface DragCallbacks {
    onStart?: (id: string | null, type: string | null, x: number, y: number) => void;
    onMove?: (x: number, y: number, dx: number, dy: number) => void;
    onEnd?: (x: number, y: number) => void;
}

export function useDragMechanics(callbacks: DragCallbacks = {}) {
    const ctx = useRef<DragContext>({
        active: false,
        originX: 0,
        originY: 0,
        lastX: 0,
        lastY: 0,
        elementId: null,
        toolType: null,
    });

    const initiateDrag = useCallback(
        (e: React.MouseEvent, id: string | null = null, type: string | null = null) => {
            e.preventDefault();
            e.stopPropagation();

            ctx.current = {
                active: true,
                originX: e.clientX,
                originY: e.clientY,
                lastX: e.clientX,
                lastY: e.clientY,
                elementId: id,
                toolType: type,
            };

            if (callbacks.onStart) {
                callbacks.onStart(id, type, e.clientX, e.clientY);
            }

            const onPointerMove = (ev: MouseEvent) => {
                if (!ctx.current.active) return;

                // Safety check for button release outside window
                if ((ev.buttons & 1) === 0) {
                    ctx.current.active = false;
                    if (callbacks.onEnd) callbacks.onEnd(ev.clientX, ev.clientY);
                    cleanup();
                    return;
                }

                const dx = ev.clientX - ctx.current.lastX;
                const dy = ev.clientY - ctx.current.lastY;

                ctx.current.lastX = ev.clientX;
                ctx.current.lastY = ev.clientY;

                if (callbacks.onMove) {
                    callbacks.onMove(ev.clientX, ev.clientY, dx, dy);
                }
            };

            const onPointerUp = (ev: MouseEvent) => {
                if (!ctx.current.active) return;
                ctx.current.active = false;
                if (callbacks.onEnd) callbacks.onEnd(ev.clientX, ev.clientY);
                cleanup();
            };

            const cleanup = () => {
                document.removeEventListener('mousemove', onPointerMove);
                document.removeEventListener('mouseup', onPointerUp);
            };

            document.addEventListener('mousemove', onPointerMove);
            document.addEventListener('mouseup', onPointerUp);
        },
        [callbacks]
    );

    return { initiateDrag };
}
