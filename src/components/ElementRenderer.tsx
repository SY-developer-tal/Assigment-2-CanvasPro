import React from 'react';
import type { CanvasElement } from '@/types';

// Simple inline sanitizer for now to break dependency cycle
const cleanUrl = (url: string) => {
    if (!url) return '';
    try {
        const parsed = new URL(url);
        return ['http:', 'https:'].includes(parsed.protocol) ? url : '';
    } catch {
        return '';
    }
};

interface RendererProps {
    element: CanvasElement;
}

export function ElementRenderer({ element }: RendererProps) {
    const commonStyle: React.CSSProperties = {
        position: 'relative',
        boxSizing: 'border-box',
        width: '100%',
        height: '100%',
    };

    switch (element.category) {
        case 'headline':
            return (
                <div style={{
                    ...commonStyle,
                    fontSize: element.size,
                    fontWeight: element.weight === 'bold' ? 700 : 400,
                    color: element.color,
                    lineHeight: 1.2,
                }}>
                    {element.text}
                </div>
            );

        case 'textblock':
            return (
                <div style={{
                    ...commonStyle,
                    fontSize: element.size,
                    color: element.color,
                    textAlign: element.align,
                    whiteSpace: 'pre-wrap',
                    overflow: 'hidden',
                }}>
                    {element.text}
                </div>
            );

        case 'interaction':
            return (
                <button style={{
                    ...commonStyle,
                    backgroundColor: element.bg,
                    color: element.color,
                    borderRadius: element.radius,
                    fontSize: element.size,
                    padding: element.padding,
                    border: 'none',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                }}>
                    {element.label}
                </button>
            );

        case 'media':
            const src = cleanUrl(element.src);
            if (!src) return <div className="w-full h-full bg-slate-800 flex items-center justify-center text-xs text-slate-500">Invalid Image</div>;

            return (
                <img
                    src={src}
                    alt={element.alt}
                    style={{
                        ...commonStyle,
                        objectFit: element.fit,
                        borderRadius: element.radius,
                    }}
                />
            );

        default:
            return null;
    }
}
