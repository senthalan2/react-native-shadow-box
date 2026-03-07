import { type ShadowConfig, type ShadowPreset, type ShadowToken } from './types';

export const PRESETS: Record<ShadowPreset, ShadowConfig> = {
    sm: {
        shadowColor: '#000000',
        shadowOpacity: 0.05,
        shadowRadius: 4,
        shadowOffsetX: 0,
        shadowOffsetY: 2,
        spread: 0,
    },
    md: {
        shadowColor: '#000000',
        shadowOpacity: 0.08,
        shadowRadius: 8,
        shadowOffsetX: 0,
        shadowOffsetY: 4,
        spread: 1,
    },
    lg: {
        shadowColor: '#000000',
        shadowOpacity: 0.12,
        shadowRadius: 16,
        shadowOffsetX: 0,
        shadowOffsetY: 8,
        spread: 2,
    },
    xl: {
        shadowColor: '#000000',
        shadowOpacity: 0.16,
        shadowRadius: 24,
        shadowOffsetX: 0,
        shadowOffsetY: 12,
        spread: 4,
    },
    '2xl': {
        shadowColor: '#000000',
        shadowOpacity: 0.22,
        shadowRadius: 40,
        shadowOffsetX: 0,
        shadowOffsetY: 20,
        spread: 6,
    },
};

export const TOKENS: Record<ShadowToken, ShadowPreset> = {
    card: 'md',
    floating: 'lg',
    modal: '2xl',
};