import { useState, useCallback, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import type { CanvasState, CanvasElement } from '@/types';
import { saveState, loadState } from '@/utils/persistence';
import { toolRegistry } from '@/data/registry';

const DEMO_STATE: CanvasState = {
    stageW: 800,
    stageH: 600,
    activeElementId: null,
    elements: [
        {
            uid: 'demo-1',
            category: 'headline',
            posX: 80,
            posY: 40,
            text: 'Design Faster with CanvasPro',
            size: 36,
            weight: 'bold',
            color: '#f8fafc',
            w: 420,
            h: 50
        },
        {
            uid: 'demo-2',
            category: 'textblock',
            posX: 120,
            posY: 160,
            text: 'Build stunning layouts in minutes using our professional toolset. Drag, drop, and deploy.',
            size: 18,
            color: '#94a3b8',
            w: 500,
            h: 80
        },
        {
            uid: 'demo-3',
            category: 'interaction',
            posX: 80,
            posY: 220,
            label: 'Get Started Now',
            bg: '#4f46e5',
            color: '#ffffff',
            size: 16,
            padding: 16,
            radius: 8,
            w: 180,
            h: 52
        },
        {
            uid: 'demo-4',
            category: 'media',
            posX: 700,
            posY: 80,
            src: 'https://placehold.co/400x300/1e293b/cbd5e1',
            fit: 'cover',
            radius: 12,
            w: 400,
            h: 300
        }
    ]
};

export function useCanvasStore() {
    const [state, setState] = useState<CanvasState>(() => {
        const loaded = loadState();
        return loaded || DEMO_STATE;
    });

    useEffect(() => {
        const timer = setTimeout(() => saveState(state), 500);
        return () => clearTimeout(timer);
    }, [state]);

    const addElement = useCallback((type: string, x: number, y: number) => {
        const tool = toolRegistry.find(t => t.id === type);
        if (!tool) return;

        const newElement: CanvasElement = {
            ...tool.defaults,
            uid: uuidv4(),
            posX: x,
            posY: y,
        } as CanvasElement;

        setState(prev => ({
            ...prev,
            elements: [...prev.elements, newElement]
        }));
    }, []);

    const updateElement = useCallback((id: string, updates: Partial<CanvasElement>) => {
        setState(prev => ({
            ...prev,
            elements: prev.elements.map(el =>
                el.uid === id ? ({ ...el, ...updates } as CanvasElement) : el
            )
        }));
    }, []);

    const moveElement = useCallback((id: string, x: number, y: number) => {
        setState(prev => ({
            ...prev,
            elements: prev.elements.map(el =>
                el.uid === id ? { ...el, posX: x, posY: y } : el
            )
        }));
    }, []);

    const deleteElement = useCallback((id: string) => {
        setState(prev => ({
            ...prev,
            elements: prev.elements.filter(el => el.uid !== id),
            activeElementId: prev.activeElementId === id ? null : prev.activeElementId
        }));
    }, []);

    const setActive = useCallback((id: string | null) => {
        setState(prev => ({ ...prev, activeElementId: id }));
    }, []);

    const activeElement = state.elements.find(el => el.uid === state.activeElementId) || null;

    return {
        state,
        addElement,
        updateElement,
        moveElement,
        deleteElement,
        setActive,
        activeElement
    };
}
