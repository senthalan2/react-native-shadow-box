import { type ViewStyle } from 'react-native';
import { type ShadowConfig } from '../types';

/**
 * Multiple Shadow Layers Algorithm:
 * Normalizes shadow rendering across iOS and Android by creating an interpolation 
 * of N stacked absolute views. This bypasses the rigid Android `elevation` system
 * and accurately matches iOS blur, spread, and offsets.
 */
export const generateInterpolatedLayers = (
    config: ShadowConfig,
    borderRadius: number,
    isInner: boolean = false
): ViewStyle[] => {
    const LAYERS_COUNT = 4;
    const layers: ViewStyle[] = [];

    for (let i = 1; i <= LAYERS_COUNT; i++) {
        // Ease-out interpolation for smooth gradient falloff
        const progress = i / LAYERS_COUNT;
        const easing = 1 - Math.pow(1 - progress, 3);

        const layerOpacity = (config.shadowOpacity / LAYERS_COUNT) * (1.5 - progress * 0.5);
        const currentRadius = config.shadowRadius * easing;
        const currentSpread = config.spread * progress;

        // Calculate expansion size to simulate shadow radius and spread
        const expansion = currentRadius + currentSpread;

        if (isInner) {
            // Inner Shadow: Render multiple inset borders
            layers.push({
                position: 'absolute',
                top: 0, left: 0, right: 0, bottom: 0,
                borderRadius: borderRadius,
                borderWidth: expansion,
                borderColor: config.shadowColor,
                opacity: layerOpacity,
            });
        } else {
            // Drop Shadow: Render expanding views
            layers.push({
                position: 'absolute',
                top: -expansion + (config.shadowOffsetY * progress),
                bottom: -expansion - (config.shadowOffsetY * progress),
                left: -expansion + (config.shadowOffsetX * progress),
                right: -expansion - (config.shadowOffsetX * progress),
                backgroundColor: config.shadowColor,
                borderRadius: borderRadius + expansion,
                opacity: layerOpacity,
            });
        }
    }

    return layers;
};