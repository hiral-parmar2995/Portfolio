export type ThemeMode = 'dark' | 'light';
export type ColorPaletteId = 'slate-blue' | 'ivory-champagne' | 'sage-cream';

export interface PaletteMeta {
  id: ColorPaletteId;
  label: string;
  shortLabel: string;
  swatchDark: string;
  swatchLight: string;
  three: {
    dark: {
      accent: number;
      emissive: number;
      metal: number;
      lineMuted: number;
      gridMain: number;
      gridSub: number;
      fog: number;
      nodeNeutral: number;
    };
    light: {
      accent: number;
      emissive: number;
      metal: number;
      lineMuted: number;
      gridMain: number;
      gridSub: number;
      fog: number;
      nodeNeutral: number;
    };
  };
}

export const COLOR_PALETTES: PaletteMeta[] = [
  {
    id: 'slate-blue',
    label: 'Powder Blue & Slate',
    shortLabel: 'Powder Blue',
    swatchDark: '#93C5FD',
    swatchLight: '#2563EB',
    three: {
      dark: {
        accent: 0x93c5fd,
        emissive: 0x3b82f6,
        metal: 0x1e293b,
        lineMuted: 0x475569,
        gridMain: 0x60a5fa,
        gridSub: 0x1e293b,
        fog: 0x0b1120,
        nodeNeutral: 0x64748b,
      },
      light: {
        accent: 0x3b82f6,
        emissive: 0x1d4ed8,
        metal: 0x334155,
        lineMuted: 0x64748b,
        gridMain: 0x60a5fa,
        gridSub: 0xcbd5e1,
        fog: 0xf4f7fb,
        nodeNeutral: 0x475569,
      },
    },
  },
  {
    id: 'ivory-champagne',
    label: 'Ivory & Champagne',
    shortLabel: 'Champagne',
    swatchDark: '#D6BE96',
    swatchLight: '#8A6B3E',
    three: {
      dark: {
        accent: 0xd6be96,
        emissive: 0x9a7b4f,
        metal: 0x292520,
        lineMuted: 0x57534e,
        gridMain: 0xd6be96,
        gridSub: 0x2c2822,
        fog: 0x11100e,
        nodeNeutral: 0x78716c,
      },
      light: {
        accent: 0xb69564,
        emissive: 0x7c5e34,
        metal: 0x44403c,
        lineMuted: 0x78716c,
        gridMain: 0xb69564,
        gridSub: 0xe5dec9,
        fog: 0xfcfbf7,
        nodeNeutral: 0x57534e,
      },
    },
  },
  {
    id: 'sage-cream',
    label: 'Sage & Cream',
    shortLabel: 'Sage & Cream',
    swatchDark: '#86B39A',
    swatchLight: '#355E4B',
    three: {
      dark: {
        accent: 0x86b39a,
        emissive: 0x3d7057,
        metal: 0x1f2d27,
        lineMuted: 0x4b6357,
        gridMain: 0x86b39a,
        gridSub: 0x24332c,
        fog: 0x0d1310,
        nodeNeutral: 0x647a6f,
      },
      light: {
        accent: 0x497862,
        emissive: 0x2c5240,
        metal: 0x2f4339,
        lineMuted: 0x647a6f,
        gridMain: 0x5b8c74,
        gridSub: 0xdfddd0,
        fog: 0xfaf8f3,
        nodeNeutral: 0x4b6357,
      },
    },
  },
];

export function getPaletteMeta(id: ColorPaletteId): PaletteMeta {
  return COLOR_PALETTES.find((p) => p.id === id) ?? COLOR_PALETTES[0];
}
