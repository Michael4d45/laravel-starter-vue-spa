import { Home, Settings } from 'lucide-vue-next';
import type { Component } from 'vue';

export interface NavigationItem {
    href: string;
    label: string;
    icon: Component;
}

export interface NavigationSection {
    title: string;
    items: NavigationItem[];
}

export const navigationSections: NavigationSection[] = [
    {
        title: 'Main',
        items: [
            { href: '/', label: 'Home', icon: Home },
            { href: '/content', label: 'Content', icon: Settings },
        ],
    },
];
