# react-native-shadow-box 📦

[![npm version](https://img.shields.io/npm/v/react-native-shadow-box.svg)](https://www.npmjs.com/package/react-native-shadow-box)
[![license](https://img.shields.io/npm/l/react-native-shadow-box.svg)](https://github.com/senthalan2/react-native-shadow-box/blob/main/LICENSE)
[![platforms](https://img.shields.io/badge/platforms-iOS%20%7C%20Android-lightgrey.svg)](#)
[![React Native](https://img.shields.io/badge/React%20Native-0.83%2B-blue.svg)](#)

A production-grade, high-performance container component for React Native that guarantees **visually identical shadows on both Android and iOS**.

## The Problem
React Native's default shadow implementation relies on `shadowColor`, `shadowOpacity`, `shadowRadius`, and `shadowOffset` for iOS, but forces you to use the rigid `elevation` API for Android. This results in wildly inconsistent UI across platforms.

## The Solution
`react-native-shadow-box` bypasses Android's `elevation` entirely. Instead, it utilizes a highly optimized **Multiple Shadow Layers Interpolation Algorithm** to dynamically generate a stacked shadow gradient. The result? 100% pixel-perfect shadow parity across iOS, Android, and Web with **zero native dependencies**.

---

## ✨ Features

- 🎭 **Cross-Platform Parity**: Identical blurring, offsets, and spread on iOS and Android.
- 🚀 **Zero Native Dependencies**: Works instantly with Bare React Native, Expo, and the New Architecture (Fabric).
- 📐 **Presets & Design Tokens**: Built-in modern design system scales (`sm`, `md`, `lg`, `xl`, `2xl`, `card`, `modal`).
- 🔘 **Neumorphism Support**: Instantly create modern soft-UI aesthetics with a single prop.
- 🕳️ **Inner Shadows**: Fully supported cross-platform.
- 🪄 **Pressable Animations**: Effortless interactions with built-in spring scaling and dynamic opacity.
- 🌙 **Dark Mode Ready**: Shadows automatically adjust their intensity via the `Appearance` API.
- 🛡️ **Strictly Typed**: Written entirely in TypeScript.

---

## 📦 Installation

```bash
npm install react-native-shadow-box
```
*or using yarn / bun:*
```bash
yarn add react-native-shadow-box
bun add react-native-shadow-box
```

---

## 💻 Usage Examples

### 1. Basic Usage (Presets)
The easiest way to get started is by using the built-in sizing presets.

```tsx
import { ShadowBox } from "react-native-shadow-box";
import { Text } from "react-native";

export default function App() {
  return (
    <ShadowBox preset="lg" borderRadius={16} backgroundColor="#FFFFFF">
      <Text>I have identical shadows everywhere!</Text>
    </ShadowBox>
  );
}
```

### 2. Design Tokens
Bind your shadows to semantic design tokens.

```tsx
<ShadowBox shadow="modal">
  <Text>Equivalent to the '2xl' preset</Text>
</ShadowBox>

<ShadowBox shadow="card">
  <Text>Equivalent to the 'md' preset</Text>
</ShadowBox>
```

### 3. Neumorphism UI
Creating a "Soft UI" aesthetic previously required complex SVG hacks. Now, it's just a boolean.

```tsx
<ShadowBox neumorphic borderRadius={24}>
  <Text style={{ color: '#555' }}>Neumorphic Element</Text>
</ShadowBox>
```

### 4. Inner Shadows
Create inset shadow effects seamlessly.

```tsx
<ShadowBox innerShadow preset="md" borderRadius={12}>
  <Text>Pressed-in aesthetics</Text>
</ShadowBox>
```

### 5. Pressable & Animated
Add fluid, high-performance interactions. When pressed, the shadow shrinks and the component slightly scales down using the `Animated` API with `useNativeDriver`.

```tsx
<ShadowBox 
  pressable 
  onPress={() => console.log('Tapped!')}
  preset="md"
>
  <Text>Press Me</Text>
</ShadowBox>
```

### 6. Full Customization
You have complete control over the shadow generation parameters.

```tsx
<ShadowBox 
  shadowColor="#6366F1"
  shadowOpacity={0.35}
  shadowRadius={14}
  shadowOffsetX={0}
  shadowOffsetY={8}
  spread={3}
  borderRadius={20}
>
  <Text>Custom Shadow Configuration</Text>
</ShadowBox>
```

---

## 📖 API Reference

### `ShadowBoxProps`

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `children` | `ReactNode` | `undefined` | The content inside the shadow container. |
| `preset` | `'sm' \| 'md' \| 'lg' \| 'xl' \| '2xl'` | `'md'` | Built-in size scaling for shadows. |
| `shadow` | `'card' \| 'modal' \| 'floating'` | `undefined` | Semantic design token mappings. |
| `shadowColor` | `string` | `preset config` | The color of the shadow. |
| `shadowOpacity` | `number` | `preset config` | Opacity of the shadow (0 to 1). Automatically adjusts in dark mode. |
| `shadowRadius` | `number` | `preset config` | Blur radius of the shadow. |
| `shadowOffsetX` | `number` | `preset config` | Horizontal offset of the shadow. |
| `shadowOffsetY` | `number` | `preset config` | Vertical offset of the shadow. |
| `spread` | `number` | `preset config` | Spread radius of the shadow (expands the shadow larger than the box). |
| `borderRadius` | `number` | `12` | Corner radius of the container. |
| `backgroundColor` | `string` | `'#FFFFFF'` | Background color of the container. |
| `neumorphic` | `boolean` | `false` | Renders a soft-UI dual-shadow effect (light top-left, dark bottom-right). |
| `innerShadow` | `boolean` | `false` | Renders the shadow inside the boundaries of the container. |
| `pressable` | `boolean` | `false` | Enables touch interactions, scaling down slightly when pressed. |
| `animated` | `boolean` | `false` | Wraps the container in an `Animated.View` for custom layout animations. |
| `disabled` | `boolean` | `false` | Disables the `pressable` interactions. |
| `onPress` | `() => void` | `undefined` | Callback fired when the container is tapped (requires `pressable`). |
| `style` | `StyleProp<ViewStyle>` | `undefined` | Additional styles to apply to the wrapper. |

---

## ⚡ Under the Hood: How it Works

Because Android does not natively support `shadowSpread` or advanced `shadowColor` composition via the `elevation` style, `react-native-shadow-box` utilizes an algorithm inspired by CSS-to-native engines. 

It generates **multiple absolutely positioned `Animated.View` layers** behind your content. By applying an ease-out interpolation algorithm to calculate varying opacities, scales, and offsets for each layer, we create a perfectly smooth shadow gradient.

Performance is preserved by strictly memoizing the layer array generation (`useMemo`) and avoiding re-renders unless layout props actually change.

---

## 🤝 Compatibility

- **React Native**: `0.84+` (Works on older versions like `0.70+` as well)
- **Expo**: ✅ Supported (Managed & Bare workflows)
- **Architecture**: ✅ Fabric (New Architecture) & Paper (Old Architecture)
- **Web**: ✅ Supported via `react-native-web`

---

## 📄 License

MIT 
