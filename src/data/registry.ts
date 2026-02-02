import type { ToolDefinition } from '@/types';

export const toolRegistry: ToolDefinition[] = [
    {
        id: 'headline',
        name: 'Headline',
        iconName: 'H',
        defaults: {
            category: 'headline',
            text: 'Double click to edit',
            size: 24,
            weight: 'bold',
            color: '#f8fafc',
        },
    },
    {
        id: 'textblock',
        name: 'Paragraph',
        iconName: 'P',
        defaults: {
            category: 'textblock',
            text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
            size: 16,
            color: '#cbd5e1',
            align: 'left',
            w: 300,
            h: 120,
        },
    },
    {
        id: 'interaction',
        name: 'Action Button',
        iconName: 'B',
        defaults: {
            category: 'interaction',
            label: 'Get Started',
            link: '#',
            size: 16,
            padding: 12,
            bg: '#6366f1',
            color: '#ffffff',
            radius: 6,
        },
    },
    {
        id: 'media',
        name: 'Picture Frame',
        iconName: 'M',
        defaults: {
            category: 'media',
            src: 'https://placehold.co/600x400/1e293b/cbd5e1',
            alt: 'Demo Image',
            fit: 'cover',
            radius: 8,
            w: 320,
            h: 200,
        },
    },
];
