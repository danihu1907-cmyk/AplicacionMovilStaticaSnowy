/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

import { Platform } from "react-native";

const tintColorLight = "#0a7ea4";
const tintColorDark = "#fff";

export const Colors = {
  light: {
    text: "#11181C",
    textSecondary: "#687076",
    background: "#fff",
    tint: tintColorLight,
    icon: "#687076",
    tabIconDefault: "#687076",
    tabIconSelected: tintColorLight,
  },
  dark: {
    text: "#ECEDEE",
    textSecondary: "#687076",
    background: "#151718",
    tint: tintColorDark,
    icon: "#9BA1A6",
    tabIconDefault: "#9BA1A6",
    tabIconSelected: tintColorDark,
  },
};

export const Fonts = Platform.select({
  ios: {
    sans: "system-ui",
    serif: "ui-serif",
    rounded: "ui-rounded",
    mono: "ui-monospace",
  },
  default: {
    sans: "normal",
    serif: "serif",
    rounded: "normal",
    mono: "monospace",
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded:
      "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});

// =============================================
// TIPOGRAFÍA — Sistema consistente para toda la app
// =============================================
export const Typography = {
  size: {
    xs: 10, // muy pequeño (badges, hints)
    sm: 12, // pequeño (subtítulos secundarios)
    md: 14, // normal (body, descripciones)
    lg: 16, // medio (nombres, labels)
    xl: 17, // grande (sectionTitle)
    xxl: 19, // título de pantalla
  },
  weight: {
    regular: "400" as const,
    medium: "500" as const,
    semibold: "600" as const,
    bold: "700" as const,
    heavy: "800" as const,
  },
  styles: {
    // Títulos de pantalla (ej: "Carrito", "Mi perfil")
    screenTitle: {
      fontSize: 19,
      fontWeight: "700" as const,
      letterSpacing: -0.3,
    },
    // Títulos de sección (ej: "Entregados", "Subtotal")
    sectionTitle: {
      fontSize: 17,
      fontWeight: "600" as const,
      letterSpacing: -0.2,
    },
    // Nombre de producto en cards
    cardTitle: {
      fontSize: 15,
      fontWeight: "600" as const,
    },
    // Texto secundario (ej: descripciones, subtítulos)
    subtitle: {
      fontSize: 12,
      fontWeight: "400" as const,
    },
    // Precios
    price: {
      fontSize: 15,
      fontWeight: "700" as const,
    },
    // Botones
    button: {
      fontSize: 15,
      fontWeight: "600" as const,
      letterSpacing: 0.2,
    },
    // Etiquetas pequeñas (ej: "Entregado", badges)
    label: {
      fontSize: 12,
      fontWeight: "500" as const,
    },
    // Texto de body / descripción
    body: {
      fontSize: 14,
      fontWeight: "400" as const,
      lineHeight: 20,
    },
  },
};

// =============================================
// ESPACIADO — Para márgenes y paddings consistentes
// =============================================
export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

// =============================================
// BORDES — Border radius consistente
// =============================================
export const Radius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  full: 100,
};
