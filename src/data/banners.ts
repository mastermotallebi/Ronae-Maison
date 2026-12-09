import type { CategoryId } from './categories';

import heroSilverJewelryImg from '../assets/images/hero_silver_jewelry_1796804806726.jpg';
import silverNecklaceImg from '../assets/images/product_silver_necklace_1796804807516.jpg';
import silverBraceletImg from '../assets/images/product_silver_bracelet_1796804808400.jpg';
import silverEarringsImg from '../assets/images/product_silver_earrings_1796804806446.jpg';
import silverRingImg from '../assets/images/product_silver_ring_1796804810366.jpg';
import giftSetImg from '../assets/images/product_jewelry_giftset_1796804810019.jpg';

export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  targetProductId?: string;
  targetCategory?: CategoryId;
  image: string;
  gradientBg: string;
}

export interface PromoQuadCard {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
  surfaceGradient: string;
}

export interface PartnerBrand {
  id: string;
  name: string;
  subtitle: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-silver-collection',
    eyebrow: 'کلکسیون نقره عیار ۹۲۵ رون اِی مِیسون',
    title: 'ظرافت نقره، امضای استایل تو',
    subtitle: 'گردنبندهای خطی، دستبندهای کاف و انگشترهای مینیمال با طراحی خاص و مدرن برای استفاده روزمره',
    ctaLabel: 'مشاهده گردنبند شاخص',
    targetProductId: 'ronae-bar-necklace',
    image: heroSilverJewelryImg,
    gradientBg: 'from-[#171615] via-[#262320] to-[#3B3026]',
  },
  {
    id: 'slide-minimal-necklaces',
    eyebrow: 'طراحی ظریف و لایه‌پذیر',
    title: 'گردنبندهای پلاک خطی و زنجیر',
    subtitle: 'مدل‌های سبک با زنجیر تنظیم شونده برای ترکیب‌های تک‌لایه و چندلایه در استایل شخصی',
    ctaLabel: 'مشاهده گردنبندها',
    targetCategory: 'necklaces',
    image: silverNecklaceImg,
    gradientBg: 'from-[#1B1917] via-[#2E2924] to-[#4A3B2C]',
  },
  {
    id: 'slide-gift-atelier',
    eyebrow: 'بسته‌بندی اختصاصی هدیه',
    title: 'ست‌های نقره ۹۲۵ آماده هدیه',
    subtitle: 'ترکیب گردنبند و گوشواره‌های ظریف در جعبه کتان مینیمال برای هدایای ارزشمند و ماندگار',
    ctaLabel: 'بررسی ست هدیه',
    targetProductId: 'ronae-gift-set',
    image: giftSetImg,
    gradientBg: 'from-[#171615] via-[#2A2622] to-[#52402E]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-necklaces',
    tag: 'نقره ۹۲۵',
    title: 'گردنبند و زنجیر',
    subtitle: 'پلاک خطی و هرینگ‌بون',
    categoryId: 'necklaces',
    image: silverNecklaceImg,
    surfaceGradient: 'from-[#1C1A18] via-[#2C2824] to-[#4A3A2B]',
  },
  {
    id: 'quad-bracelets',
    tag: 'فرم مدرن',
    title: 'دستبند و بنگل',
    subtitle: 'کاف صیقلی و زنجیر تخت',
    categoryId: 'bracelets',
    image: silverBraceletImg,
    surfaceGradient: 'from-[#171615] via-[#292724] to-[#3E3934]',
  },
  {
    id: 'quad-earrings',
    tag: 'ظریف و سبک',
    title: 'گوشواره و هاگی',
    subtitle: 'مروارید، حلقه و ایرکاف',
    categoryId: 'earrings',
    image: silverEarringsImg,
    surfaceGradient: 'from-[#1E1C1A] via-[#312B25] to-[#544230]',
  },
  {
    id: 'quad-rings',
    tag: 'استایل دست',
    title: 'انگشترهای مینیمال',
    subtitle: 'سیگنت و رینگ چیدمانی',
    categoryId: 'rings',
    image: silverRingImg,
    surfaceGradient: 'from-[#171615] via-[#262523] to-[#3B3732]',
  },
];

export const PARTNER_BRANDS_ROW_1: PartnerBrand[] = [
  { id: 'm-925', name: 'Silver 925', subtitle: 'نقره استرلینگ عیار ۹۲۵' },
  { id: 'm-linea', name: 'Linea Edit', subtitle: 'طراحی‌های خطی و هندسی' },
  { id: 'm-rhodium', name: 'Rhodium Finish', subtitle: 'آبکاری مقاوم و درخشان' },
  { id: 'm-pearl', name: 'Pearl Drop', subtitle: 'ترکیب ظریف مروارید و نقره' },
  { id: 'm-stacking', name: 'Stacking Rings', subtitle: 'انگشترهای قابل ست‌کردن' },
  { id: 'm-gift', name: 'Gift Atelier', subtitle: 'بسته‌بندی مینیمال هدیه' },
];

export const PARTNER_BRANDS_ROW_2: PartnerBrand[] = [
  { id: 'm-herringbone', name: 'Herringbone', subtitle: 'زنجیرهای بافت تخت و لطیف' },
  { id: 'm-cuff', name: 'Sculpt Cuff', subtitle: 'بنگل‌های فرم‌دار مدرن' },
  { id: 'm-huggie', name: 'Daily Huggie', subtitle: 'گوشواره‌های سبک روزمره' },
  { id: 'm-steel', name: '316L Steel', subtitle: 'بدلیجات رنگ‌ثابت ضدحساسیت' },
  { id: 'm-signet', name: 'Signet Ring', subtitle: 'طراحی کلاسیک معاصر' },
  { id: 'm-care', name: 'Silver Care', subtitle: 'نگهداری و جلای همیشگی' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-necklaces',
    title: 'کالکشن گردنبند و دستبند نقره ۹۲۵',
    subtitle: 'مدل‌های ظریف روزمره با قابلیت تنظیم سایز',
    categoryId: 'necklaces',
    image: silverBraceletImg,
  },
  {
    id: 'spot-gifts',
    title: 'ست‌های هدیه و اکسسوری مراقبت',
    subtitle: 'انتخاب آماده هدیه در جعبه پارچه‌ای کتان',
    categoryId: 'accessories',
    image: giftSetImg,
  },
];
