import React, { useMemo, useRef, useCallback, memo } from 'react';
import {
  Animated,
  Pressable,
  StyleSheet,
  View,
  useColorScheme,
  ViewStyle,
} from 'react-native';
import { ShadowBoxProps, ShadowConfig } from './types';
import { PRESETS, TOKENS } from './presets';
import { generateInterpolatedLayers } from './algorithms/shadow-interpolation';

export const ShadowBox = memo(
  ({
    children,
    preset,
    shadow,
    shadowColor,
    shadowOpacity,
    shadowRadius,
    shadowOffsetX,
    shadowOffsetY,
    spread,
    borderRadius = 0,
    backgroundColor = '#FFFFFF',
    neumorphic = false,
    innerShadow = false,
    pressable = false,
    animated = false,
    disabled = false,
    style,
    onPress,
  }: ShadowBoxProps) => {
    const isDark = useColorScheme() === 'dark';

    // 1. EXTRACT FROM STYLE:
    // Automatically grab borderRadius and backgroundColor if the user passed them inside the `style` prop.
    const { finalBorderRadius, finalBackgroundColor } = useMemo(() => {
      const flatStyle = StyleSheet.flatten(style) || {};
      return {
        finalBorderRadius: (flatStyle.borderRadius as number) ?? borderRadius,
        finalBackgroundColor:
          (flatStyle.backgroundColor as string) ?? backgroundColor,
      };
    }, [style, borderRadius, backgroundColor]);

    // 2. Resolve Shadow Configuration
    const baseConfig = useMemo((): ShadowConfig => {
      let resolvedPreset = preset;
      if (shadow) resolvedPreset = TOKENS[shadow];

      const defaults = PRESETS[resolvedPreset || 'md'];

      const darkOpacityMultiplier = isDark ? 1.5 : 1.0;

      return {
        shadowColor: shadowColor ?? (isDark ? '#000000' : defaults.shadowColor),
        shadowOpacity:
          (shadowOpacity ?? defaults.shadowOpacity) * darkOpacityMultiplier,
        shadowRadius: shadowRadius ?? defaults.shadowRadius,
        shadowOffsetX: shadowOffsetX ?? defaults.shadowOffsetX,
        shadowOffsetY: shadowOffsetY ?? defaults.shadowOffsetY,
        spread: spread ?? defaults.spread,
      };
    }, [
      preset,
      shadow,
      shadowColor,
      shadowOpacity,
      shadowRadius,
      shadowOffsetX,
      shadowOffsetY,
      spread,
      isDark,
    ]);

    // 3. Generate Layers (Now using finalBorderRadius)
    const renderedLayers = useMemo(() => {
      if (neumorphic) {
        const lightConfig: ShadowConfig = {
          ...baseConfig,
          shadowColor: isDark ? '#2A2A2A' : '#FFFFFF',
          shadowOffsetX: -baseConfig.shadowRadius * 0.5,
          shadowOffsetY: -baseConfig.shadowRadius * 0.5,
        };
        const darkConfig: ShadowConfig = {
          ...baseConfig,
          shadowColor: isDark ? '#000000' : '#A3B1C6',
          shadowOffsetX: baseConfig.shadowRadius * 0.5,
          shadowOffsetY: baseConfig.shadowRadius * 0.5,
        };

        return [
          ...generateInterpolatedLayers(
            lightConfig,
            finalBorderRadius,
            innerShadow
          ),
          ...generateInterpolatedLayers(
            darkConfig,
            finalBorderRadius,
            innerShadow
          ),
        ];
      }

      return generateInterpolatedLayers(
        baseConfig,
        finalBorderRadius,
        innerShadow
      );
    }, [baseConfig, finalBorderRadius, innerShadow, neumorphic, isDark]);

    // 4. Animation State
    const scale = useRef(new Animated.Value(1)).current;
    const opacity = useRef(new Animated.Value(1)).current;

    const handlePressIn = useCallback(() => {
      if (!pressable || disabled) return;
      Animated.parallel([
        Animated.spring(scale, {
          toValue: 0.96,
          useNativeDriver: true,
          speed: 20,
        }),
        Animated.timing(opacity, {
          toValue: 0.8,
          duration: 150,
          useNativeDriver: true,
        }),
      ]).start();
    }, [pressable, disabled, scale, opacity]);

    const handlePressOut = useCallback(() => {
      if (!pressable || disabled) return;
      Animated.parallel([
        Animated.spring(scale, {
          toValue: 1,
          useNativeDriver: true,
          speed: 20,
          bounciness: 12,
        }),
        Animated.timing(opacity, {
          toValue: 1,
          duration: 150,
          useNativeDriver: true,
        }),
      ]).start();
    }, [pressable, disabled, scale, opacity]);

    // 5. Styles
    const containerStyle: ViewStyle = {
      borderRadius: finalBorderRadius, // Use the extracted one
      backgroundColor: neumorphic
        ? isDark
          ? '#1A1A1A'
          : '#E0E5EC'
        : finalBackgroundColor, // Use the extracted one
      overflow: innerShadow ? 'hidden' : 'visible',
      position: 'relative',
    };

    const isAnimated = animated || pressable;
    const ContentWrapper = isAnimated ? Animated.View : View;

    const animatedStyle = isAnimated
      ? {
          transform: [{ scale }],
          ...(pressable && { opacity }),
        }
      : {};

    // 6. Render
    const content = (
      <ContentWrapper style={[containerStyle, style, animatedStyle]}>
        {/* Underlying interpolated shadow layers */}
        {!innerShadow &&
          renderedLayers.map((layerStyle, i) => (
            <View
              key={`drop-shadow-${i}`}
              style={layerStyle}
              pointerEvents="none"
            />
          ))}

        {/* Content Background to prevent shadow bleed (Also uses extracted values) */}
        <View
          style={[
            StyleSheet.absoluteFill,
            {
              backgroundColor: containerStyle.backgroundColor,
              borderRadius: finalBorderRadius,
            },
          ]}
        />

        {children}

        {/* Overlying inner shadow layers */}
        {innerShadow &&
          renderedLayers.map((layerStyle, i) => (
            <View
              key={`inner-shadow-${i}`}
              style={layerStyle}
              pointerEvents="none"
            />
          ))}
      </ContentWrapper>
    );

    if (pressable) {
      return (
        <Pressable
          onPressIn={handlePressIn}
          onPressOut={handlePressOut}
          onPress={onPress}
          disabled={disabled}
        >
          {content}
        </Pressable>
      );
    }

    return content;
  }
);

ShadowBox.displayName = 'ShadowBox';
