import type { CanvasElement } from '@/types';

interface InspectorProps {
    element: CanvasElement | null;
    onUpdate: (updates: Partial<CanvasElement>) => void;
}

function RangeControl({ label, value, onChange, min = 0, max = 100, step = 1 }: any) {
    return (
        <div className="flex flex-col gap-1">
            <div className="flex justify-between text-xs text-slate-400">
                <span>{label}</span>
                <span>{value}</span>
            </div>
            <input
                type="range"
                value={value}
                onChange={(e) => onChange(parseInt(e.target.value))}
                min={min}
                max={max}
                step={step}
                className="w-full"
            />
        </div>
    );
}

function ColorPicker({ label, value, onChange }: any) {
    return (
        <div className="flex flex-col gap-1">
            <span className="text-xs text-slate-400">{label}</span>
            <div className="flex gap-2">
                <input
                    type="color"
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    className="h-8 w-8 rounded cursor-pointer bg-transparent border-0"
                />
                <input
                    type="text"
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    className="flex-1 bg-slate-800 border border-slate-700 rounded px-2 text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
                />
            </div>
        </div>
    );
}

export function InspectorPanel({ element, onUpdate }: InspectorProps) {
    if (!element) {
        return (
            <div className="w-[300px] bg-slate-900 border-l border-slate-800 p-6 flex flex-col items-center justify-center text-slate-500 text-sm">
                <p>Select an element to inspect</p>
            </div>
        );
    }

    const handleUpdate = (key: string, val: any) => {
        onUpdate({ [key]: val } as any);
    };

    return (
        <div className="w-[300px] bg-slate-900 border-l border-slate-800 p-6 overflow-y-auto">
            <div className="mb-6 border-b border-slate-800 pb-4">
                <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2">
                    <span className="text-indigo-400 uppercase text-xs tracking-wider border border-indigo-900 bg-indigo-900/30 px-2 py-1 rounded">
                        {element.category}
                    </span>
                    <span className="text-xs text-slate-500 font-mono">{element.uid.slice(0, 4)}</span>
                </h2>
            </div>

            <div className="space-y-6">
                {/* Render controls based on the selected element's category */}
                {element.category === 'headline' && (
                    <>
                        <div className="space-y-1">
                            <label className="text-xs text-slate-400">Content</label>
                            <textarea
                                value={element.text}
                                onChange={(e) => handleUpdate('text', e.target.value)}
                                className="w-full bg-slate-800 border-slate-700 text-slate-200 rounded p-2 text-sm focus:ring-1 focus:ring-indigo-500 outline-none"
                                rows={2}
                            />
                        </div>
                        <RangeControl label="Size (px)" value={element.size} onChange={(v: number) => handleUpdate('size', v)} min={12} max={120} />
                        <ColorPicker label="Color" value={element.color} onChange={(v: string) => handleUpdate('color', v)} />
                    </>
                )}

                {element.category === 'textblock' && (
                    <>
                        <div className="space-y-1">
                            <label className="text-xs text-slate-400">Text Content</label>
                            <textarea
                                value={element.text}
                                onChange={(e) => handleUpdate('text', e.target.value)}
                                className="w-full bg-slate-800 border-slate-700 text-slate-200 rounded p-2 text-sm focus:ring-1 focus:ring-indigo-500 outline-none"
                                rows={5}
                            />
                        </div>
                        <RangeControl label="Size (px)" value={element.size} onChange={(v: number) => handleUpdate('size', v)} min={10} max={48} />
                        <ColorPicker label="Color" value={element.color} onChange={(v: string) => handleUpdate('color', v)} />
                        <div className="space-y-1">
                            <label className="text-xs text-slate-400">Alignment</label>
                            <div className="flex gap-1">
                                {(['left', 'center', 'right'] as const).map((a) => (
                                    <button
                                        key={a}
                                        onClick={() => handleUpdate('align', a)}
                                        className={`flex-1 py-1 text-xs rounded capitalize transition-colors ${element.align === a
                                                ? 'bg-indigo-600 text-white'
                                                : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
                                            }`}
                                    >
                                        {a}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </>
                )}


                {element.category === 'interaction' && (
                    <>
                        <div className="space-y-1">
                            <label className="text-xs text-slate-400">Label</label>
                            <input
                                type="text"
                                value={element.label}
                                onChange={(e) => handleUpdate('label', e.target.value)}
                                className="w-full bg-slate-800 border-slate-700 text-slate-200 rounded p-2 text-sm focus:ring-1 focus:ring-indigo-500 outline-none"
                            />
                        </div>
                        <RangeControl label="Size (px)" value={element.size} onChange={(v: number) => handleUpdate('size', v)} min={10} max={32} />
                        <ColorPicker label="Background" value={element.bg} onChange={(v: string) => handleUpdate('bg', v)} />
                        <ColorPicker label="Text Color" value={element.color} onChange={(v: string) => handleUpdate('color', v)} />
                        <RangeControl label="Radius" value={element.radius} onChange={(v: number) => handleUpdate('radius', v)} min={0} max={50} />
                        <RangeControl label="Padding" value={element.padding} onChange={(v: number) => handleUpdate('padding', v)} min={4} max={40} />
                    </>
                )}

                {element.category === 'media' && (
                    <>
                        <div className="space-y-1">
                            <label className="text-xs text-slate-400">Source URL</label>
                            <input
                                type="text"
                                value={element.src}
                                onChange={(e) => handleUpdate('src', e.target.value)}
                                className="w-full bg-slate-800 border-slate-700 text-slate-200 rounded p-2 text-sm focus:ring-1 focus:ring-indigo-500 outline-none"
                            />
                        </div>
                        <div className="space-y-1">
                            <label className="text-xs text-slate-400">Fit Mode</label>
                            <select
                                value={element.fit}
                                onChange={(e) => handleUpdate('fit', e.target.value)}
                                className="w-full bg-slate-800 border-slate-700 text-slate-200 rounded p-2 text-sm focus:ring-1 focus:ring-indigo-500 outline-none"
                            >
                                <option value="cover">Cover</option>
                                <option value="contain">Contain</option>
                                <option value="fill">Fill</option>
                            </select>
                        </div>
                        <RangeControl label="Radius" value={element.radius} onChange={(v: number) => handleUpdate('radius', v)} min={0} max={100} />
                        <RangeControl label="Width" value={element.w} onChange={(v: number) => handleUpdate('w', v)} min={50} max={800} />
                        <RangeControl label="Height" value={element.h} onChange={(v: number) => handleUpdate('h', v)} min={50} max={600} />
                    </>
                )}
            </div>
        </div>
    );
}
