import { BadgeVariant } from '../../shared/components/badge/badge.component';
import {
  ButtonSize,
  ButtonStatePreview,
  ButtonVariant,
} from '../../shared/components/button/button.component';

export type PaletteSwatchKey =
  | 'brg-700'
  | 'brg-500'
  | 'brg-300'
  | 'burgundy-700'
  | 'burgundy-500'
  | 'burgundy-300'
  | 'leather-700'
  | 'leather-500'
  | 'leather-300'
  | 'chrome-100'
  | 'chrome-300'
  | 'chrome-500'
  | 'cream-100'
  | 'cream-300'
  | 'ink-900'
  | 'ink-700'
  | 'white'
  | 'success'
  | 'warning'
  | 'error';

export interface PaletteSwatch {
  readonly key: PaletteSwatchKey;
  readonly token: string;
  readonly hex: string;
  readonly usage: string;
  readonly contrastRatio: string;
  readonly contrastReference: string;
  readonly wcagLevel: 'AAA' | 'AA';
}

export interface PaletteGroup {
  readonly id: string;
  readonly title: string;
  readonly swatches: readonly PaletteSwatch[];
}

export interface FontFamilySpecimen {
  readonly key: 'heading' | 'body' | 'mono';
  readonly token: string;
  readonly name: string;
  readonly fallback: string;
  readonly role: string;
  readonly sample: string;
}

export interface TypographyScaleItem {
  readonly key: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'body' | 'small' | 'mono';
  readonly tagLabel: string;
  readonly sizeSpec: string;
  readonly sample: string;
}

export interface ButtonVariantRow {
  readonly variant: ButtonVariant;
  readonly label: string;
  readonly className: string;
}

export interface ButtonStateColumn {
  readonly id: 'default' | 'hover' | 'focus' | 'active' | 'disabled';
  readonly label: string;
  readonly preview: ButtonStatePreview | null;
  readonly isDisabled: boolean;
}

export interface ButtonSizeDemo {
  readonly size: ButtonSize;
  readonly label: string;
  readonly tokenHint: string;
}

export interface BadgeDemoItem {
  readonly variant: BadgeVariant;
  readonly label: string;
  readonly isMono?: boolean;
}

export interface SpacingScaleItem {
  readonly key: '1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9';
  readonly token: string;
  readonly remValue: string;
  readonly pxValue: string;
  readonly usage: string;
}

export interface BreakpointItem {
  readonly id: 'mobile' | 'tablet' | 'desktop';
  readonly token: string;
  readonly widthLabel: string;
  readonly mediaQuery: string;
  readonly layoutSummary: string;
}

export interface StyleGuideSectionLink {
  readonly fragment: string;
  readonly number: string;
  readonly label: string;
}

export const STYLE_GUIDE_TOC: readonly StyleGuideSectionLink[] = [
  { fragment: 'paleta', number: '01', label: 'Paleta cromática' },
  { fragment: 'tipografia', number: '02', label: 'Tipografía' },
  { fragment: 'botones', number: '03', label: 'Botones' },
  { fragment: 'componentes', number: '04', label: 'Componentes base' },
  { fragment: 'espaciados', number: '05', label: 'Espaciados y breakpoints' },
];

export const PALETTE_GROUPS: readonly PaletteGroup[] = [
  {
    id: 'brg',
    title: 'British Racing Green (primario)',
    swatches: [
      {
        key: 'brg-700',
        token: '$color-brg-700',
        hex: '#00301C',
        usage: 'Cabecera, pie de página y superficies oscuras.',
        contrastRatio: '12.95:1',
        contrastReference: 'sobre $color-cream-100',
        wcagLevel: 'AAA',
      },
      {
        key: 'brg-500',
        token: '$color-brg-500',
        hex: '#004225',
        usage: 'Color primario, acciones principales y foco en claro.',
        contrastRatio: '10.32:1',
        contrastReference: 'sobre $color-cream-100',
        wcagLevel: 'AAA',
      },
      {
        key: 'brg-300',
        token: '$color-brg-300',
        hex: '#2F6B4F',
        usage: 'Estados hover y matices secundarios en verde.',
        contrastRatio: '5.59:1',
        contrastReference: 'sobre $color-cream-100',
        wcagLevel: 'AA',
      },
    ],
  },
  {
    id: 'burgundy',
    title: 'Burdeos clásico (secundario)',
    swatches: [
      {
        key: 'burgundy-700',
        token: '$color-burgundy-700',
        hex: '#4A0E1B',
        usage: 'Estado active secundario y acentos profundos.',
        contrastRatio: '13.61:1',
        contrastReference: 'sobre $color-cream-100',
        wcagLevel: 'AAA',
      },
      {
        key: 'burgundy-500',
        token: '$color-burgundy-500',
        hex: '#6D1F2E',
        usage: 'Color secundario, tramos de regularidad y enlaces hover.',
        contrastRatio: '9.89:1',
        contrastReference: 'sobre $color-cream-100',
        wcagLevel: 'AAA',
      },
      {
        key: 'burgundy-300',
        token: '$color-burgundy-300',
        hex: '#8E2C3E',
        usage: 'Estado hover en botones secundarios.',
        contrastRatio: '7.23:1',
        contrastReference: 'sobre $color-cream-100',
        wcagLevel: 'AAA',
      },
    ],
  },
  {
    id: 'leather',
    title: 'Cuero envejecido (acento)',
    swatches: [
      {
        key: 'leather-700',
        token: '$color-leather-700',
        hex: '#5C3A1E',
        usage: 'Texto de acento sobre claro y bordes marcados.',
        contrastRatio: '8.97:1',
        contrastReference: 'sobre $color-cream-100',
        wcagLevel: 'AAA',
      },
      {
        key: 'leather-500',
        token: '$color-leather-500',
        hex: '#8B5A2B',
        usage: 'Acento cuero principal y bordes de controles.',
        contrastRatio: '5.19:1',
        contrastReference: 'sobre $color-cream-100',
        wcagLevel: 'AA',
      },
      {
        key: 'leather-300',
        token: '$color-leather-300',
        hex: '#C49A6C',
        usage: 'Filetes decorativos y foco sobre oscuro (no usar como texto en crema).',
        contrastRatio: '5.69:1',
        contrastReference: 'sobre $color-brg-700',
        wcagLevel: 'AA',
      },
    ],
  },
  {
    id: 'neutrals',
    title: 'Papel envejecido, tinta y cromo',
    swatches: [
      {
        key: 'cream-100',
        token: '$color-cream-100',
        hex: '#F7F1E3',
        usage: 'Fondo base cálido del documento.',
        contrastRatio: '15.42:1',
        contrastReference: 'con $color-ink-900',
        wcagLevel: 'AAA',
      },
      {
        key: 'cream-300',
        token: '$color-cream-300',
        hex: '#EADFC8',
        usage: 'Fondo de tarjetas, paneles y bloques secundarios.',
        contrastRatio: '13.14:1',
        contrastReference: 'con $color-ink-900',
        wcagLevel: 'AAA',
      },
      {
        key: 'white',
        token: '$color-white',
        hex: '#FFFFFF',
        usage: 'Superficie elevada de campos de formulario.',
        contrastRatio: '11.63:1',
        contrastReference: 'con $color-brg-500',
        wcagLevel: 'AAA',
      },
      {
        key: 'ink-900',
        token: '$color-ink-900',
        hex: '#1C1A17',
        usage: 'Texto principal de lectura y encabezados.',
        contrastRatio: '15.42:1',
        contrastReference: 'sobre $color-cream-100',
        wcagLevel: 'AAA',
      },
      {
        key: 'ink-700',
        token: '$color-ink-700',
        hex: '#4A453E',
        usage: 'Texto secundario, ayudas de campo y metadatos.',
        contrastRatio: '8.43:1',
        contrastReference: 'sobre $color-cream-100',
        wcagLevel: 'AAA',
      },
      {
        key: 'chrome-100',
        token: '$color-chrome-100',
        hex: '#F2F3F4',
        usage: 'Superficies claras neutras y estados deshabilitados.',
        contrastRatio: '15.63:1',
        contrastReference: 'con $color-ink-900',
        wcagLevel: 'AAA',
      },
      {
        key: 'chrome-300',
        token: '$color-chrome-300',
        hex: '#C9CDD1',
        usage: 'Bordes sutiles, filetes cromados y divisores.',
        contrastRatio: '10.86:1',
        contrastReference: 'con $color-ink-900',
        wcagLevel: 'AAA',
      },
      {
        key: 'chrome-500',
        token: '$color-chrome-500',
        hex: '#9AA0A6',
        usage: 'Indicadores inactivos y elementos deshabilitados.',
        contrastRatio: '6.58:1',
        contrastReference: 'con $color-ink-900',
        wcagLevel: 'AA',
      },
    ],
  },
  {
    id: 'states',
    title: 'Estados semánticos WCAG AA',
    swatches: [
      {
        key: 'success',
        token: '$color-success',
        hex: '#1F6B24',
        usage: 'Confirmaciones, validación correcta y alta de dorsal.',
        contrastRatio: '5.85:1',
        contrastReference: 'sobre $color-cream-100',
        wcagLevel: 'AA',
      },
      {
        key: 'warning',
        token: '$color-warning',
        hex: '#8A4F00',
        usage: 'Avisos técnicos y verificaciones pendientes.',
        contrastRatio: '5.83:1',
        contrastReference: 'sobre $color-cream-100',
        wcagLevel: 'AA',
      },
      {
        key: 'error',
        token: '$color-error',
        hex: '#9B1C1C',
        usage: 'Errores de validación, campos obligatorios y fallos de carga.',
        contrastRatio: '7.24:1',
        contrastReference: 'sobre $color-cream-100',
        wcagLevel: 'AAA',
      },
    ],
  },
];

export const FONT_FAMILIES: readonly FontFamilySpecimen[] = [
  {
    key: 'heading',
    token: '$font-heading',
    name: 'Playfair Display',
    fallback: 'Georgia, serif',
    role: 'Titulares editoriales y encabezados de sección (h1–h6).',
    sample: 'I Rally & Concentración Histórica · Segovia 1924–1985',
  },
  {
    key: 'body',
    token: '$font-body',
    name: 'Source Sans 3',
    fallback: 'system-ui, sans-serif',
    role: 'Texto corrido, descripciones, navegación y formularios.',
    sample: 'Regularidad clásica de precisión por los puertos históricos de la Sierra.',
  },
  {
    key: 'mono',
    token: '$font-mono',
    name: 'IBM Plex Mono',
    fallback: 'ui-monospace, monospace',
    role: 'Dorsales, matrículas, horarios, distancias y fichas técnicas.',
    sample: 'DORSAL 014 · 1963 · 265 CV · 168 KM · 08:30 H',
  },
];

export const TYPOGRAPHY_SCALE: readonly TypographyScaleItem[] = [
  {
    key: 'h1',
    tagLabel: 'h1',
    sizeSpec: '2rem → 2.25rem → 3.5rem · Playfair Display 700',
    sample: 'Elegancia atemporal sobre el asfalto histórico',
  },
  {
    key: 'h2',
    tagLabel: 'h2',
    sizeSpec: '1.5rem → 2rem → 2.25rem · Playfair Display 700',
    sample: 'Catálogo oficial de automóviles clásicos',
  },
  {
    key: 'h3',
    tagLabel: 'h3',
    sizeSpec: '1.25rem → 1.5rem · Playfair Display 700',
    sample: 'Etapa 2 · Siete Revueltas y Puerto de Navacerrada',
  },
  {
    key: 'h4',
    tagLabel: 'h4',
    sizeSpec: '1.125rem · Playfair Display 600',
    sample: 'Especificaciones mecánicas y palmarés',
  },
  {
    key: 'h5',
    tagLabel: 'h5',
    sizeSpec: '1rem · Playfair Display 600',
    sample: 'Verificaciones técnicas del Parque Cerrado',
  },
  {
    key: 'h6',
    tagLabel: 'h6',
    sizeSpec: '0.875rem · Playfair Display 600 · mayúsculas',
    sample: 'Categoría Gran Turismo · Periodo 1950–1969',
  },
  {
    key: 'body',
    tagLabel: 'p',
    sizeSpec: '1rem (16px) · Source Sans 3 400 · interlineado 1.6',
    sample:
      'Cada vehículo inscrito debe conservar su configuración mecánica de época y superar la inspección técnica previa a la salida neutralizada.',
  },
  {
    key: 'small',
    tagLabel: 'small',
    sizeSpec: '0.875rem (14px) · Source Sans 3 400 · $color-ink-700',
    sample: 'Nota reglamentaria: cronometraje secreto con tolerancia de ±0,5 segundos por control.',
  },
  {
    key: 'mono',
    tagLabel: 'code / time',
    sizeSpec: '0.875rem · IBM Plex Mono 500 · tabular-nums',
    sample: 'REF CM-2026-4812 · H 1963 BCM · 10:30 – 12:15 · 58 KM',
  },
];

export const BUTTON_VARIANT_ROWS: readonly ButtonVariantRow[] = [
  { variant: 'primary', label: 'Primario', className: 'btn--primary' },
  { variant: 'secondary', label: 'Secundario', className: 'btn--secondary' },
  { variant: 'ghost', label: 'Ghost', className: 'btn--ghost' },
];

export const BUTTON_STATE_COLUMNS: readonly ButtonStateColumn[] = [
  { id: 'default', label: 'Default', preview: null, isDisabled: false },
  { id: 'hover', label: 'Hover', preview: 'hover', isDisabled: false },
  { id: 'focus', label: 'Focus-visible', preview: 'focus', isDisabled: false },
  { id: 'active', label: 'Active', preview: 'active', isDisabled: false },
  { id: 'disabled', label: 'Disabled', preview: null, isDisabled: true },
];

export const BUTTON_SIZE_DEMOS: readonly ButtonSizeDemo[] = [
  { size: 'sm', label: 'Pequeño (--sm)', tokenHint: '$control-min-height-sm · 36px' },
  { size: 'md', label: 'Mediano (--md)', tokenHint: '$control-min-height · 44px' },
  { size: 'lg', label: 'Grande (--lg)', tokenHint: '$control-min-height-lg · 52px' },
];

export const BADGE_DEMOS: readonly BadgeDemoItem[] = [
  { variant: 'neutral', label: 'Neutral' },
  { variant: 'primary', label: 'Primario · BRG' },
  { variant: 'secondary', label: 'Regularidad' },
  { variant: 'leather', label: 'Pre-guerra' },
  { variant: 'success', label: 'Verificado' },
  { variant: 'warning', label: 'Revisión' },
  { variant: 'error', label: 'Error' },
  { variant: 'primary', label: 'DORSAL 014', isMono: true },
];

export const SPACING_SCALE: readonly SpacingScaleItem[] = [
  {
    key: '1',
    token: '$space-1',
    remValue: '0.25rem',
    pxValue: '4px',
    usage: 'Microajustes e iconos',
  },
  {
    key: '2',
    token: '$space-2',
    remValue: '0.5rem',
    pxValue: '8px',
    usage: 'Separación de badges y etiquetas',
  },
  {
    key: '3',
    token: '$space-3',
    remValue: '0.75rem',
    pxValue: '12px',
    usage: 'Grupos de botones y controles',
  },
  {
    key: '4',
    token: '$space-4',
    remValue: '1rem',
    pxValue: '16px',
    usage: 'Padding base móvil y rejillas',
  },
  {
    key: '5',
    token: '$space-5',
    remValue: '1.5rem',
    pxValue: '24px',
    usage: 'Relleno interno de tarjetas y bloques',
  },
  {
    key: '6',
    token: '$space-6',
    remValue: '2rem',
    pxValue: '32px',
    usage: 'Separación entre bloques de página',
  },
  {
    key: '7',
    token: '$space-7',
    remValue: '3rem',
    pxValue: '48px',
    usage: 'Ritmo vertical de secciones',
  },
  {
    key: '8',
    token: '$space-8',
    remValue: '4rem',
    pxValue: '64px',
    usage: 'Espaciado editorial en escritorio',
  },
  {
    key: '9',
    token: '$space-9',
    remValue: '6rem',
    pxValue: '96px',
    usage: 'Altura mínima de áreas amplias',
  },
];

export const BREAKPOINT_SPECS: readonly BreakpointItem[] = [
  {
    id: 'mobile',
    token: '$bp-mobile',
    widthLabel: '375px (base)',
    mediaQuery: 'Estilos base (sin media query)',
    layoutSummary: '1 columna, navegación hamburguesa accesible y tarjetas apiladas.',
  },
  {
    id: 'tablet',
    token: '$bp-tablet',
    widthLabel: '768px',
    mediaQuery: '@media (min-width: 768px)',
    layoutSummary: 'Rejilla de 2 columnas, menú horizontal y formularios a doble columna.',
  },
  {
    id: 'desktop',
    token: '$bp-desktop',
    widthLabel: '1440px',
    mediaQuery: '@media (min-width: 1440px)',
    layoutSummary:
      'Rejilla de 3–4 columnas, contenedor centrado ($container-max: 1200px) y hero amplio.',
  },
];
