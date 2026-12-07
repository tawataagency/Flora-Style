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

export const BRAND: BrandConfig = {
  id: 'flora-style',
  persianName: 'مزون فلورا',
  latinName: 'Flora Style',
  domainTitle: 'پوشاک زنانه و دخترانه، استایل‌های روزمره و مجلسی',
  slogan: 'استایل خاص، متناسب با سلیقه تو',
  description:
    'مزون فلورا مجموعه‌ای منتخب از پوشاک زنانه و دخترانه شامل مانتو، پیراهن، شومیز، ست‌های کژوال و پالتو با تمرکز بر دوخت تمیز، پارچه‌های خوش‌فرم و ترندهای روز است.',
  previewNotice:
    'پیش‌نمایش طراحی فروشگاه؛ قیمت‌ها، موجودی و مشخصات نمایشی و قابل ویرایش هستند.',
  logoUrl: `${import.meta.env.BASE_URL}assets/aistudio/710625789_18084769511133985_3021929771502863551_n_8e3998b5.jpg`,
  palette: {
    primary: '#B35057',
    primaryHover: '#963C43',
    primarySoft: 'rgba(179, 80, 87, 0.11)',
    secondary: '#5C6E58',
    background: '#FBF8F5',
    surface: '#FFFFFF',
    surfaceAlt: '#F4EAE8',
    text: '#3B2024',
    muted: '#7D5F63',
    border: '#EADAD8',
    dark: '#6B2B33',
    darkElevated: '#7F363F',
  },
  searchKeywords: [
    'مانتو کتان',
    'پیراهن مجلسی',
    'شومیز ساتن',
    'ست روزمره',
    'ترنچ کت',
    'دامن پلیسه',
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
