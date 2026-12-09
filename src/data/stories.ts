import type { CategoryId } from './categories';

export type StoryIconKey =
  | 'sparkles'
  | 'gem'
  | 'circle'
  | 'gift'
  | 'layers'
  | 'heart'
  | 'award'
  | 'shield';

export interface StorySlide {
  id: string;
  headline: string;
  caption: string;
  accentLabel: string;
  targetProductId: string;
  targetCategory?: CategoryId;
  gradientClass: string;
}

export interface StoryItem {
  id: string;
  title: string;
  icon: StoryIconKey;
  badge?: string;
  slides: StorySlide[];
}

export const STORIES: StoryItem[] = [
  {
    id: 'story-silver-925',
    title: 'نقره ۹۲۵',
    icon: 'gem',
    badge: 'جدید',
    slides: [
      {
        id: 'st-1-1',
        headline: 'کالکشن جدید نقره با عیار ۹۲۵',
        caption: 'طراحی‌های مینیمال و مدرن رون اِی مِیسون با سطح صیقلی و وزن سبک برای استفاده هر روز.',
        accentLabel: 'معرفی کالکشن',
        targetProductId: 'ronae-bar-necklace',
        gradientClass: 'from-[#171615] via-[#2B2520] to-[#171615]',
      },
      {
        id: 'st-1-2',
        headline: 'انتخاب طول زنجیر و آبکاری دلخواه',
        caption: 'در صفحه محصول می‌توانید طول زنجیر، رنگ آبکاری و موجودی نمونه هر نسخه را بررسی کنید.',
        accentLabel: 'تنوع مدل‌ها',
        targetProductId: 'ronae-bar-necklace',
        gradientClass: 'from-[#1C1A17] via-[#3A2E23] to-[#171615]',
      },
    ],
  },
  {
    id: 'story-necklaces',
    title: 'گردنبند خطی',
    icon: 'sparkles',
    slides: [
      {
        id: 'st-2-1',
        headline: 'پلاک خطی Linea با زنجیر مکعبی',
        caption: 'مینیمال‌ترین انتخاب برای استایل روزمره یا لایه‌بندی در کنار زنجیرهای بلندتر.',
        accentLabel: 'گردنبند و زنجیر',
        targetProductId: 'ronae-bar-necklace',
        gradientClass: 'from-[#1A1816] via-[#2F2A24] to-[#171615]',
      },
    ],
  },
  {
    id: 'story-bracelets',
    title: 'بنگل کاف',
    icon: 'circle',
    slides: [
      {
        id: 'st-3-1',
        headline: 'دستبند کاف صیقلی مدل Sculpt',
        caption: 'فرم باز و قابل تنظیم ملایم برای ست‌شدن بی‌نقص کنار ساعت یا دستبندهای زنجیری.',
        accentLabel: 'دستبند و النگو',
        targetProductId: 'ronae-cuff-bracelet',
        gradientClass: 'from-[#171615] via-[#2B2926] to-[#1F1D1B]',
      },
    ],
  },
  {
    id: 'story-pearl',
    title: 'گوشواره مروارید',
    icon: 'heart',
    badge: 'ویژه',
    slides: [
      {
        id: 'st-4-1',
        headline: 'گوشواره هاگی با آویز مروارید سفید',
        caption: 'قفل لولایی راحت و وزن سبک برای درخشش لطیف در کنار چهره.',
        accentLabel: 'گوشواره منتخب',
        targetProductId: 'ronae-pearl-earrings',
        gradientClass: 'from-[#1B1917] via-[#3B2F24] to-[#171615]',
      },
    ],
  },
  {
    id: 'story-signet',
    title: 'انگشتر سیگنت',
    icon: 'award',
    slides: [
      {
        id: 'st-5-1',
        headline: 'سیگنت بیضی با تک‌نگین زیرکونیا',
        caption: 'تعادل ظریف میان طراحی کلاسیک سیگنت و سادگی مدرن در سایزهای ۵۲ تا ۵۶.',
        accentLabel: 'انگشتر نقره',
        targetProductId: 'ronae-signet-ring',
        gradientClass: 'from-[#171615] via-[#282522] to-[#1A1816]',
      },
    ],
  },
  {
    id: 'story-giftset',
    title: 'ست هدیه',
    icon: 'gift',
    badge: 'جدید',
    slides: [
      {
        id: 'st-6-1',
        headline: 'ست آماده هدیه در جعبه کتان',
        caption: 'ترکیب هماهنگ گردنبند و گوشواره میخی نقره ۹۲۵ آماده برای هدیه‌دادن.',
        accentLabel: 'هدایای ماندگار',
        targetProductId: 'ronae-gift-set',
        gradientClass: 'from-[#1A1714] via-[#463626] to-[#171615]',
      },
    ],
  },
  {
    id: 'story-layering',
    title: 'گردنبند دولایه',
    icon: 'layers',
    slides: [
      {
        id: 'st-7-1',
        headline: 'زنجیر هرینگ‌بون و مدالیون دولایه',
        caption: 'دولایه هماهنگ روی یک قفل برای استایل شیک بدون گره‌خوردن زنجیرها.',
        accentLabel: 'ترکیب استایل',
        targetProductId: 'ronae-layered-necklace',
        gradientClass: 'from-[#171615] via-[#2D2A26] to-[#171615]',
      },
    ],
  },
  {
    id: 'story-care',
    title: 'نگهداری نقره',
    icon: 'shield',
    slides: [
      {
        id: 'st-8-1',
        headline: 'کیسه کتان و دستمال نقره‌پاک‌کن',
        caption: 'اصول ساده برای حفظ شفافیت و جلوگیری از خط‌وخش زیورآلات نقره ۹۲۵.',
        accentLabel: 'اکسسوری مراقبت',
        targetProductId: 'ronae-travel-pouch',
        gradientClass: 'from-[#171615] via-[#2D3831] to-[#171615]',
      },
    ],
  },
];
