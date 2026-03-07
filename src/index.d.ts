import { ComponentType } from 'react';
import { type StyleProp, type ViewStyle } from 'react-native';

declare module 'react-native-shadow-box' {

    export type ShadowPreset = 'sm' | 'md' | 'lg' | 'xl' | '2xl';
    export type ShadowToken = 'card' | 'modal' | 'floating';

    export interface ShadowConfig {
        shadowColor: string;
        shadowOpacity: number;
        shadowRadius: number;
        shadowOffsetX: number;
        shadowOffsetY: number;
        spread: number;
    }

    export interface ShadowBoxProps {
        children?: React.ReactNode;

        /** Built-in shadow sizing presets */
        preset?: ShadowPreset;
        /** Design token mappings */
        shadow?: ShadowToken;

        /** Custom Shadow properties */
        shadowColor?: string;
        shadowOpacity?: number;
        shadowRadius?: number;
        shadowOffsetX?: number;
        shadowOffsetY?: number;
        spread?: number;

        /** Layout */
        borderRadius?: number;
        backgroundColor?: string;

        /** Modifiers */
        neumorphic?: boolean;
        innerShadow?: boolean;
        pressable?: boolean;
        animated?: boolean;
        disabled?: boolean;

        style?: StyleProp<ViewStyle>;

        /** Fired when pressable is true */
        onPress?: () => void;
    }

    export const ShadowBox: ComponentType<ShadowBoxProps>;
}