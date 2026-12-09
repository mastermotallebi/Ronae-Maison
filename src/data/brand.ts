export interface BrandPalette {
  primary: string;
  primaryHover: string;
  primarySoft: string;
  secondary: string;
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  muted: string;
  border: string;
  dark: string;
  darkElevated: string;
}

export interface BrandConfig {
  id: string;
  persianName: string;
  latinName: string;
  domainTitle: string;
  slogan: string;
  description: string;
  previewNotice: string;
  logoUrl?: string;
  palette: BrandPalette;
  searchKeywords: string[];
}

const LOGO_ASSET_PATH = `${import.meta.env.BASE_URL}assets/aistudio/541944554_17846973390558423_7891741772287347000_n_55df0771.jpg`;

export const BRAND: BrandConfig = {
  id: 'ronae_maison',
  persianName: 'رون اِی مِیسون',
  latinName: 'Ronae Maison',
  domainTitle: 'زیورآلات نقره ۹۲۵، بدلیجات و اکسسوری',
  slogan: 'ظرافت نقره، امضای استایل تو',
  description:
    'پیش‌نمایش فروشگاه اینترنتی رون اِی مِیسون برای نمایش کلکسیون زیورآلات نقره با عیار ۹۲۵، بدلیجات و اکسسوری‌های مینیمال شامل گردنبند، دستبند، گوشواره و انگشتر برای تکمیل استایل شخصی و تهیه هدایای ماندگار.',
  previewNotice: 'پیش‌نمایش طراحی؛ محصولات، قیمت‌ها، مشخصات و موجودی‌ها نمایشی و نمونه هستند.',
  logoUrl: LOGO_ASSET_PATH,
  palette: {
    primary: '#7a5c3e',
    primaryHover: '#63482e',
    primarySoft: 'rgba(122, 92, 62, 0.11)',
    secondary: '#3d5e4f',
    background: '#f6f5f2',
    surface: '#ffffff',
    surfaceAlt: '#efece6',
    text: '#171615',
    muted: '#635e57',
    border: '#e3dfd7',
    dark: '#171615',
    darkElevated: '#242220',
  },
  searchKeywords: [
    'گردنبند نقره ۹۲۵',
    'دستبند بنگل',
    'گوشواره مروارید',
    'انگشتر سیگنت',
    'ست هدیه',
    'زنجیر هرینگ‌بون',
  ],
};

export function getBrandStorageKey(key: string): string {
  return `${BRAND.id}_${key}`;
}

export function applyBrandCssVariables(palette: BrandPalette = BRAND.palette): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.style.setProperty('--brand-primary', palette.primary);
  root.style.setProperty('--brand-primary-hover', palette.primaryHover);
  root.style.setProperty('--brand-primary-soft', palette.primarySoft);
  root.style.setProperty('--brand-secondary', palette.secondary);
  root.style.setProperty('--brand-background', palette.background);
  root.style.setProperty('--brand-surface', palette.surface);
  root.style.setProperty('--brand-surface-alt', palette.surfaceAlt);
  root.style.setProperty('--brand-text', palette.text);
  root.style.setProperty('--brand-muted', palette.muted);
  root.style.setProperty('--brand-border', palette.border);
  root.style.setProperty('--brand-dark', palette.dark);
  root.style.setProperty('--brand-dark-elevated', palette.darkElevated);
}
