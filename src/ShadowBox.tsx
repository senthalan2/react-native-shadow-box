import  { useMemo, useRef, useCallback, memo } from 'react';
import { Animated, Pressable, StyleSheet, View, useColorScheme, type ViewStyle } from 'react-native';
import { type ShadowBoxProps, type ShadowConfig } from './types';
import { PRESETS, TOKENS } from './presets';
import { generateInterpolatedLayers } from './algorithms/shadow-interpolation';

export const ShadowBox = memo(({
  children,
  preset,
  shadow,
  shadowColor,
  shadowOpacity,
  shadowRadius,
  shadowOffsetX,
  shadowOffsetY,
  spread,
  borderRadius = 12,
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

  // 1. Resolve Shadow Configuration
  const baseConfig = useMemo((): ShadowConfig => {
    let resolvedPreset = preset;
    if (shadow) resolvedPreset = TOKENS[shadow];
    
    const defaults = PRESETS[resolvedPreset || 'md'];
    
    // Auto-adjust shadow intensity for dark mode
    const darkOpacityMultiplier = isDark ? 1.5 : 1.0;

    return {
      shadowColor: shadowColor ?? (isDark ? '#000000' : defaults.shadowColor),
      shadowOpacity: (shadowOpacity ?? defaults.shadowOpacity) * darkOpacityMultiplier,
      shadowRadius: shadowRadius ?? defaults.shadowRadius,
      shadowOffsetX: shadowOffsetX ?? defaults.shadowOffsetX,
      shadowOffsetY: shadowOffsetY ?? defaults.shadowOffsetY,
      spread: spread ?? defaults.spread,
    };
  },[preset, shadow, shadowColor, shadowOpacity, shadowRadius, shadowOffsetX, shadowOffsetY, spread, isDark]);

  // 2. Generate Layers
  const renderedLayers = useMemo(() => {
    if (neumorphic) {
      // Neumorphism: Two opposing shadow sources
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
      
      return[
        ...generateInterpolatedLayers(lightConfig, borderRadius, innerShadow),
        ...generateInterpolatedLayers(darkConfig, borderRadius, innerShadow)
      ];
    }
    
    return generateInterpolatedLayers(baseConfig, borderRadius, innerShadow);
  },[baseConfig, borderRadius, innerShadow, neumorphic, isDark]);

  // 3. Animation State
  const scale = useRef(new Animated.Value(1)).current;
  const opacity = useRef(new Animated.Value(1)).current;

  const handlePressIn = useCallback(() => {
    if (!pressable || disabled) return;
    Animated.parallel([
      Animated.spring(scale, { toValue: 0.96, useNativeDriver: true, speed: 20 }),
      Animated.timing(opacity, { toValue: 0.8, duration: 150, useNativeDriver: true })
    ]).start();
  }, [pressable, disabled, scale, opacity]);

  const handlePressOut = useCallback(() => {
    if (!pressable || disabled) return;
    Animated.parallel([
      Animated.spring(scale, { toValue: 1, useNativeDriver: true, speed: 20, bounciness: 12 }),
      Animated.timing(opacity, { toValue: 1, duration: 150, useNativeDriver: true })
    ]).start();
  }, [pressable, disabled, scale, opacity]);

  // 4. Styles
  const containerStyle: ViewStyle = {
    borderRadius,
    backgroundColor: neumorphic ? (isDark ? '#1A1A1A' : '#E0E5EC') : backgroundColor,
    overflow: innerShadow ? 'hidden' : 'visible',
    position: 'relative',
  };

  const animatedStyle = {
    transform: [{ scale }],
  };

  // 5. Render
  const ContentWrapper = animated || pressable ? Animated.View : View;

  const content = (
    <ContentWrapper style={[containerStyle, animatedStyle, style]}>
      {/* Underlying interpolated shadow layers */}
      {!innerShadow && renderedLayers.map((layerStyle, i) => (
        <Animated.View key={`drop-shadow-${i}`} style={[layerStyle, { opacity: pressable ? opacity : undefined }]} pointerEvents="none" />
      ))}
      
      {/* Content */}
      <View style={[StyleSheet.absoluteFill, { backgroundColor: containerStyle.backgroundColor, borderRadius }]} />
      {children}

      {/* Overlying inner shadow layers */}
      {innerShadow && renderedLayers.map((layerStyle, i) => (
        <Animated.View key={`inner-shadow-${i}`} style={[layerStyle, { opacity: pressable ? opacity : undefined }]} pointerEvents="none" />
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
});

ShadowBox.displayName = 'ShadowBox';