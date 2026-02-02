import type { CanvasState, CanvasElement } from '@/types';

const STORAGE_KEY = 'canvas-pro-state';

export const saveState = (state: CanvasState) => {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
        console.error('Failed to save state', e);
    }
};

export const loadState = (): CanvasState | null => {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return null;
        return JSON.parse(raw);
    } catch (e) {
        console.error('Failed to load state', e);
        return null;
    }
};
