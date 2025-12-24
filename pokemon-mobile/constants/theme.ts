/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

import { Platform } from 'react-native';

const tintColorLight = '#0a7ea4';
const tintColorDark = '#fff';

export const Colors = {
  light: {
    text: '#11181C',
    background: '#fff',
    tint: tintColorLight,
    icon: '#687076',
    tabIconDefault: '#687076',
    tabIconSelected: tintColorLight,
  },
  dark: {
    text: '#ECEDEE',
    background: '#151718',
    tint: tintColorDark,
    icon: '#9BA1A6',
    tabIconDefault: '#9BA1A6',
    tabIconSelected: tintColorDark,
  },
};

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: 'system-ui',
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: 'ui-serif',
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: 'ui-rounded',
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded: "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});

// ========================
// POKÉDEX THEME CONSTANTS
// ========================

// Paleta de colores para tipos de Pokémon
export const TYPE_COLORS: { [key: string]: string } = {
  normal: '#A8A878',
  fire: '#F08030',
  water: '#6890F0',
  electric: '#F8D030',
  grass: '#78C850',
  ice: '#98D8D8',
  fighting: '#C03028',
  poison: '#A040A0',
  ground: '#E0C068',
  flying: '#A890F0',
  psychic: '#F85888',
  bug: '#A8B820',
  rock: '#B8A038',
  ghost: '#705898',
  dark: '#705848',
  dragon: '#7038F8',
  steel: '#B8B8D0',
  fairy: '#EE99AC',
  legendary: '#FFD700',
};

// Colores de estadísticas
export const STAT_COLORS = {
  excellent: '#27AE60', // >= 100
  good: '#F39C12',      // >= 75
  fair: '#E74C3C',      // >= 50
  poor: '#95A5A6',      // < 50
};

// Colores del Pokédex
export const POKEDEX_COLORS = {
  primary: '#CC0000',        // Rojo del Pokédex
  panelGreen: '#8FBC8F',     // Verde de pantalla
  panelBlue: '#87CEEB',      // Azul cielo
  counterYellow: '#FFDE00',  // Amarillo de texto
  darkBg: '#0d1520',         // Fondo oscuro
  border: '#333',            // Bordes
};

// Estilos base para paneles del Pokédex
export const PANEL_SHADOW = {
  shadowColor: '#000',
  shadowOffset: { width: 8, height: 8 },
  shadowOpacity: 0.5,
  shadowRadius: 10,
  elevation: 10,
};

export const PANEL_BORDER = {
  borderRadius: 25,
  borderWidth: 4,
  borderColor: '#333',
};
