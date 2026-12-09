import type { CategoryId } from './categories';

import heroSilverJewelryImg from '../assets/images/hero_silver_jewelry_1796804806726.jpg';
import silverNecklaceImg from '../assets/images/product_silver_necklace_1796804807516.jpg';
import silverBraceletImg from '../assets/images/product_silver_bracelet_1796804808400.jpg';
import silverEarringsImg from '../assets/images/product_silver_earrings_1796804806446.jpg';
import silverRingImg from '../assets/images/product_silver_ring_1796804810366.jpg';
import giftSetImg from '../assets/images/product_jewelry_giftset_1796804810019.jpg';
import layeredChainSvg from '../assets/images/product_layered_chain.svg';
import herringboneBraceletSvg from '../assets/images/product_herringbone_bracelet.svg';
import earCuffSvg from '../assets/images/product_ear_cuff.svg';
import stackingRingSvg from '../assets/images/product_stacking_ring.svg';
import carePouchSvg from '../assets/images/product_care_pouch.svg';

export interface ProductVariant {
  id: string;
  label: string;
  colorName: string;
  colorHex: string;
  optionGroupLabel: string;
  optionValue: string;
  price: number;
  originalPrice?: number;
  stock: number;
  image: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  title: string;
  englishModel: string;
  brandName: string;
  categoryId: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  image: string;
  gallery: string[];
  hasVariants: boolean;
  variants: ProductVariant[];
  shortDescription: string;
  fullDescription: string;
  specs: ProductSpec[];
  faqs: ProductFaq[];
  isSpecialOffer?: boolean;
  specialBadge?: string;
  bestSellerRank?: number;
}

export const PRODUCTS: Product[] = [
  {
    id: 'ronae-bar-necklace',
    title: 'گردنبند نقره ۹۲۵ پلاک خطی مینیمال مدل Linea',
    englishModel: 'Ronae Linea Bar 925',
    brandName: 'Ronae Maison',
    categoryId: 'necklaces',
    categoryLabel: 'گردنبند و زنجیر',
    image: silverNecklaceImg,
    gallery: [silverNecklaceImg, heroSilverJewelryImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'پیشنهاد ویژه',
    bestSellerRank: 1,
    shortDescription:
      'گردنبند ظریف نقره با عیار ۹۲۵، پلاک میله‌ای صیقلی و زنجیر مکعبی ظریف مناسب استفاده روزمره و لایه‌بندی.',
    fullDescription:
      'این مدل نمونه برای نمایش ترکیب طراحی مینیمال و انتخاب سایز زنجیر در فروشگاه رون اِی مِیسون آماده شده است. پلاک خطی ساده با گوشه‌های نرم به‌راحتی با گردنبندهای کوتاه‌تر یا بلندتر ست می‌شود و جلوه‌ای مدرن به استایل روزمره و رسمی می‌دهد. مشخصات و موجودی نمایشی هستند.',
    variants: [
      {
        id: 'linea-silver-40',
        label: 'نقره‌ای رودیوم · طول ۴۰+۵ سانتی‌متر',
        colorName: 'نقره‌ای رودیوم',
        colorHex: '#C8CDD3',
        optionGroupLabel: 'طول زنجیر',
        optionValue: '۴۰ + ۵ سانتی‌متر (زنجیر تنظیم)',
        price: 1850000,
        originalPrice: 2150000,
        stock: 9,
        image: silverNecklaceImg,
      },
      {
        id: 'linea-silver-45',
        label: 'نقره‌ای رودیوم · طول ۴۵+۵ سانتی‌متر',
        colorName: 'نقره‌ای رودیوم',
        colorHex: '#C8CDD3',
        optionGroupLabel: 'طول زنجیر',
        optionValue: '۴۵ + ۵ سانتی‌متر (زنجیر تنظیم)',
        price: 1980000,
        originalPrice: 2280000,
        stock: 5,
        image: silverNecklaceImg,
      },
      {
        id: 'linea-champagne-45',
        label: 'آبکاری طلایی شامپاینی · طول ۴۵ سانتی‌متر',
        colorName: 'طلایی شامپاینی',
        colorHex: '#C7A97B',
        optionGroupLabel: 'طول زنجیر',
        optionValue: '۴۵ + ۵ سانتی‌متر (زنجیر تنظیم)',
        price: 2120000,
        stock: 0,
        image: silverNecklaceImg,
      },
    ],
    specs: [
      { label: 'جنس و عیار نمونه', value: 'نقره با عیار ۹۲۵ (Sterling Silver 925)' },
      { label: 'نوع زنجیر', value: 'زنجیر مکعبی ظریف (Box Chain) با قفل فنری' },
      { label: 'ابعاد پلاک خطی', value: 'حدود ۲۸ × ۳ میلی‌متر (مشخصات نمایشی)' },
      { label: 'پوشش سطح', value: 'آبکاری رودیوم یا طلایی شامپاینی برای درخشش بیشتر' },
      { label: 'وزن تقریبی نمونه', value: 'حدود ۳.۸ گرم' },
    ],
    faqs: [
      {
        question: 'تفاوت طول ۴۰ و ۴۵ سانتی‌متر در استایل یقه چیست؟',
        answer:
          'طول ۴۰ سانتی‌متر نزدیک‌تر به گودی گردن قرار می‌گیرد و طول ۴۵ سانتی‌متر کمی پایین‌تر روی استخوان ترقوه می‌نشیند؛ هر دو مدل دارای زنجیر تنظیم ۵ سانتی‌متری هستند.',
      },
      {
        question: 'آیا برای نگهداری از درخشش گردنبند به شوینده خاصی نیاز است؟',
        answer:
          'توصیه می‌شود زیورآلات نقره پس از استفاده با دستمال نرم خشک تمیز شوند و دور از عطر مستقیم و رطوبت زیاد در کیسه پارچه‌ای نگهداری شوند.',
      },
    ],
  },
  {
    id: 'ronae-cuff-bracelet',
    title: 'دستبند بنگل نقره ۹۲۵ مدل کاف صیقلی Sculpt',
    englishModel: 'Ronae Sculpt Cuff 925',
    brandName: 'Ronae Maison',
    categoryId: 'bracelets',
    categoryLabel: 'دستبند و النگو',
    image: silverBraceletImg,
    gallery: [silverBraceletImg, heroSilverJewelryImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 2,
    shortDescription:
      'دستبند کاف باز با فرم مینیمال و سطح آینه‌ای از نقره ۹۲۵، قابل تنظیم آرام متناسب با مچ دست.',
    fullDescription:
      'بنگل کاف مدل Sculpt با لبه‌های گرد و طراحی بدون قفل، به‌صورت تکی یا در کنار ساعت و دستبندهای زنجیری جلوه‌ای مرتب و مدرن ایجاد می‌کند. اطلاعات و موجودی این محصول به‌عنوان نمونه طراحی پیش‌نمایش درج شده‌اند.',
    variants: [
      {
        id: 'cuff-silver-std',
        label: 'نقره‌ای براق · فری‌سایز قابل تنظیم',
        colorName: 'نقره‌ای براق',
        colorHex: '#D0D5DB',
        optionGroupLabel: 'اندازه مچ',
        optionValue: 'فری‌سایز (مناسب مچ ۱۵ تا ۱۸ سانتی‌متر)',
        price: 2650000,
        originalPrice: 2980000,
        stock: 7,
        image: silverBraceletImg,
      },
      {
        id: 'cuff-rosegold-std',
        label: 'آبکاری رزگلد ملایم · فری‌سایز',
        colorName: 'رزگلد ملایم',
        colorHex: '#C89B8B',
        optionGroupLabel: 'اندازه مچ',
        optionValue: 'فری‌سایز (مناسب مچ ۱۵ تا ۱۸ سانتی‌متر)',
        price: 2790000,
        stock: 4,
        image: silverBraceletImg,
      },
    ],
    specs: [
      { label: 'جنس و عیار نمونه', value: 'نقره استرلینگ با عیار ۹۲۵' },
      { label: 'نوع طراحی', value: 'کاف باز بدون قفل با لبه‌های صیقلی' },
      { label: 'عرض بدنه', value: 'حدود ۴.۵ میلی‌متر' },
      { label: 'وزن تقریبی نمونه', value: 'حدود ۹.۲ گرم' },
    ],
    faqs: [
      {
        question: 'آیا می‌توان دهانه دستبند کاف را متناسب با مچ تغییر داد؟',
        answer:
          'بله، در دستبندهای کاف باز امکان تنظیم ملایم وجود دارد؛ با این حال بهتر است از خم‌کردن مکرر و شدید در یک نقطه خودداری شود.',
      },
    ],
  },
  {
    id: 'ronae-pearl-earrings',
    title: 'گوشواره حلقه نقره ۹۲۵ با آویز مروارید پرورشی مدل Perla',
    englishModel: 'Ronae Perla Huggie 925',
    brandName: 'Ronae Maison',
    categoryId: 'earrings',
    categoryLabel: 'گوشواره',
    image: silverEarringsImg,
    gallery: [silverEarringsImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 3,
    shortDescription:
      'گوشواره هاگی نقره ۹۲۵ با قفل لولایی راحت و آویز مروارید سفید ظریف برای استایل روزانه و مهمانی.',
    fullDescription:
      'مدل نمونه Perla ترکیب کلاسیک نقره صیقلی و مروارید سفید را در قابی سبک و مینیمال ارائه می‌دهد. قفل لولایی چفت‌شونده استفاده راحت در طول روز را ممکن می‌کند و آویز مروارید به‌راحتی با گردنبندهای ساده هماهنگ می‌شود.',
    variants: [
      {
        id: 'perla-silver',
        label: 'نقره‌ای رودیوم · مروارید سفید',
        colorName: 'نقره‌ای رودیوم',
        colorHex: '#CFD4DA',
        optionGroupLabel: 'نوع مدل',
        optionValue: 'حلقه هاگی با آویز مروارید (۱ جفت)',
        price: 1690000,
        originalPrice: 1950000,
        stock: 11,
        image: silverEarringsImg,
      },
      {
        id: 'perla-gold',
        label: 'طلایی شامپاینی · مروارید سفید',
        colorName: 'طلایی شامپاینی',
        colorHex: '#C7A97B',
        optionGroupLabel: 'نوع مدل',
        optionValue: 'حلقه هاگی با آویز مروارید (۱ جفت)',
        price: 1820000,
        stock: 5,
        image: silverEarringsImg,
      },
    ],
    specs: [
      { label: 'جنس حلقه نمونه', value: 'نقره ۹۲۵ با آبکاری مقاوم' },
      { label: 'نوع قفل', value: 'لولایی کلیک‌دار (Huggie Clasp)' },
      { label: 'ارتفاع کلی با آویز', value: 'حدود ۲۳ میلی‌متر' },
      { label: 'وزن جفت نمونه', value: 'حدود ۳.۴ گرم (سبک برای گوش)' },
    ],
    faqs: [
      {
        question: 'آیا آویز مروارید هنگام استفاده روزمره سنگینی ایجاد می‌کند؟',
        answer:
          'خیر، طراحی این مدل سبک در نظر گرفته شده تا در استفاده‌های طولانی روزمره روی لاله گوش احساس فشار ایجاد نکند.',
      },
    ],
  },
  {
    id: 'ronae-signet-ring',
    title: 'انگشتر سیگنت بیضی نقره ۹۲۵ با نگین زیرکونیا مدل Solis',
    englishModel: 'Ronae Solis Signet 925',
    brandName: 'Ronae Maison',
    categoryId: 'rings',
    categoryLabel: 'انگشتر',
    image: silverRingImg,
    gallery: [silverRingImg, stackingRingSvg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 4,
    shortDescription:
      'انگشتر سیگنت ظریف با صفحه بیضی صیقلی و تک‌نگین زیرکونیا از نقره ۹۲۵ مناسب استفاده تکی یا ست.',
    fullDescription:
      'انگشتر نمونه Solis با الهام از فرم‌های کلاسیک سیگنت و ظرافت مدرن طراحی شده است. تک‌نگین مخراجی‌شده در مرکز صفحه بیضی، درخششی ملایم ایجاد می‌کند و بدون گیرکردن به لباس برای استفاده روزانه مناسب است.',
    variants: [
      {
        id: 'solis-silver-52',
        label: 'نقره‌ای رودیوم · سایز ۵۲',
        colorName: 'نقره‌ای رودیوم',
        colorHex: '#C8CDD3',
        optionGroupLabel: 'سایز انگشتر',
        optionValue: 'سایز ۵۲ (قطر داخلی ۱۶.۵ میلی‌متر)',
        price: 1580000,
        originalPrice: 1840000,
        stock: 8,
        image: silverRingImg,
      },
      {
        id: 'solis-silver-54',
        label: 'نقره‌ای رودیوم · سایز ۵۴',
        colorName: 'نقره‌ای رودیوم',
        colorHex: '#C8CDD3',
        optionGroupLabel: 'سایز انگشتر',
        optionValue: 'سایز ۵۴ (قطر داخلی ۱۷.۲ میلی‌متر)',
        price: 1580000,
        originalPrice: 1840000,
        stock: 6,
        image: silverRingImg,
      },
      {
        id: 'solis-silver-56',
        label: 'نقره‌ای رودیوم · سایز ۵۶',
        colorName: 'نقره‌ای رودیوم',
        colorHex: '#C8CDD3',
        optionGroupLabel: 'سایز انگشتر',
        optionValue: 'سایز ۵۶ (قطر داخلی ۱۷.۸ میلی‌متر)',
        price: 1580000,
        stock: 3,
        image: silverRingImg,
      },
    ],
    specs: [
      { label: 'جنس رکاب نمونه', value: 'نقره استرلینگ با عیار ۹۲۵' },
      { label: 'نوع نگین', value: 'زیرکونیای سفید با مخراجی هم‌سطح' },
      { label: 'ابعاد صفحه بیضی', value: 'حدود ۹ × ۷ میلی‌متر' },
      { label: 'نمای داخلی رکاب', value: 'حک نمونه عیار ۹۲۵' },
    ],
    faqs: [
      {
        question: 'چطور سایز مناسب ۵۲، ۵۴ یا ۵۶ را انتخاب کنم؟',
        answer:
          'با اندازه‌گیری قطر داخلی یک انگشتر اندازه خود یا دور انگشت با متر خیاطی و تطبیق با راهنمای مقاله سایزبندی در مجله سایت می‌توانید سایز مناسب را انتخاب کنید.',
      },
    ],
  },
  {
    id: 'ronae-gift-set',
    title: 'ست هدیه گردنبند و گوشواره میخی نقره ۹۲۵ با جعبه کتان',
    englishModel: 'Ronae Atelier Gift Set',
    brandName: 'Ronae Maison',
    categoryId: 'accessories',
    categoryLabel: 'ست هدیه و اکسسوری',
    image: giftSetImg,
    gallery: [giftSetImg, silverNecklaceImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 5,
    shortDescription:
      'ست هماهنگ گردنبند تک‌نگین و گوشواره میخی نقره ۹۲۵ در جعبه پارچه‌ای کتان مناسب هدیه.',
    fullDescription:
      'ست هدیه رون اِی مِیسون برای انتخاب سریع و شیک یک هدیه ارزشمند طراحی شده است. ترکیب گردنبند ظریف و گوشواره میخی ست در جعبه کتان بافته‌شده بدون نیاز به بسته‌بندی مجزا آماده تقدیم است. اقلام و قیمت‌ها در این نسخه نمایشی هستند.',
    variants: [
      {
        id: 'giftset-standard',
        label: 'پک دو تکه (گردنبند + گوشواره) · نقره‌ای',
        colorName: 'نقره‌ای رودیوم',
        colorHex: '#D0D5DB',
        optionGroupLabel: 'چیدمان ست',
        optionValue: 'گردنبند ۴۲ سانتی‌متر + جفت گوشواره میخی',
        price: 3150000,
        originalPrice: 3600000,
        stock: 10,
        image: giftSetImg,
      },
      {
        id: 'giftset-complete',
        label: 'پک هدیه کامل با دستمال مراقبت نقره',
        colorName: 'نقره‌ای و کتان',
        colorHex: '#A79986',
        optionGroupLabel: 'چیدمان ست',
        optionValue: 'ست زیورآلات + جعبه کتان + دستمال نقره‌پاک‌کن',
        price: 3390000,
        stock: 4,
        image: giftSetImg,
      },
    ],
    specs: [
      { label: 'جنس زیورآلات نمونه', value: 'نقره ۹۲۵ با نگین‌های ظریف سفید' },
      { label: 'محتویات جعبه', value: 'گردنبند آویزدار، یک جفت گوشواره میخی، جعبه کتان' },
      { label: 'طول زنجیر گردنبند', value: '۴۲ سانتی‌متر به همراه زنجیر تنظیم' },
      { label: 'کاربرد پیشنهادی', value: 'هدیه تولد، سالگرد و استفاده روزمره مینیمال' },
    ],
    faqs: [
      {
        question: 'آیا جعبه هدیه همراه محصول ارسال می‌شود؟',
        answer:
          'بله، در این مدل نمونه جعبه پارچه‌ای با آستر نرم جزئی از مجموعه ست هدیه محسوب می‌شود.',
      },
    ],
  },
  {
    id: 'ronae-layered-necklace',
    title: 'گردنبند دولایه نقره ۹۲۵ زنجیر هرینگ‌بون و آویز مدالیون',
    englishModel: 'Ronae Dual Layer 925',
    brandName: 'Ronae Maison',
    categoryId: 'necklaces',
    categoryLabel: 'گردنبند و زنجیر',
    image: layeredChainSvg,
    gallery: [layeredChainSvg, heroSilverJewelryImg],
    hasVariants: true,
    bestSellerRank: 6,
    shortDescription:
      'ست آماده دولایه شامل زنجیر تخت هرینگ‌بون و زنجیر بلندتر با مدالیون دایره‌ای ساده از نقره ۹۲۵.',
    fullDescription:
      'اگر به دنبال استایل لایه‌لایه و هماهنگ گردنبند بدون درهم‌پیچیدن زنجیرها هستید، این مدل دولایه نمونه با اختلاف ارتفاع استاندارد روی گردن می‌نشیند.',
    variants: [
      {
        id: 'layer-silver-std',
        label: 'نقره‌ای براق · ۳۸ و ۴۴ سانتی‌متر',
        colorName: 'نقره‌ای براق',
        colorHex: '#C8CDD3',
        optionGroupLabel: 'طول دولایه',
        optionValue: 'لایه اول ۳۸cm · لایه دوم ۴۴cm',
        price: 2450000,
        originalPrice: 2790000,
        stock: 6,
        image: layeredChainSvg,
      },
      {
        id: 'layer-gold-std',
        label: 'طلایی ملایم · ۳۸ و ۴۴ سانتی‌متر',
        colorName: 'طلایی ملایم',
        colorHex: '#C9A86A',
        optionGroupLabel: 'طول دولایه',
        optionValue: 'لایه اول ۳۸cm · لایه دوم ۴۴cm',
        price: 2620000,
        stock: 3,
        image: layeredChainSvg,
      },
    ],
    specs: [
      { label: 'جنس و عیار نمونه', value: 'نقره ۹۲۵' },
      { label: 'نوع بافت', value: 'هرینگ‌بون تخت + زنجیر ظریف با آویز دایره‌ای' },
      { label: 'قفل', value: 'قفل خرچنگی یکپارچه با قابلیت تنظیم ۳ سانتی‌متری' },
    ],
    faqs: [
      {
        question: 'آیا دو لایه گردنبند به‌هم متصل هستند یا جدا می‌شوند؟',
        answer: 'در این طراحی نمونه، هر دو زنجیر روی یک قفل مرکزی قرار دارند تا پیچ‌خوردگی به حداقل برسد.',
      },
    ],
  },
  {
    id: 'ronae-herringbone-bracelet',
    title: 'دستبند زنجیری بافت مسطح نقره ۹۲۵ مدل Herringbone',
    englishModel: 'Ronae Flat Chain 925',
    brandName: 'Ronae Maison',
    categoryId: 'bracelets',
    categoryLabel: 'دستبند و النگو',
    image: herringboneBraceletSvg,
    gallery: [herringboneBraceletSvg, silverBraceletImg],
    hasVariants: true,
    bestSellerRank: 7,
    shortDescription:
      'دستبند بافت مسطح انعطاف‌پذیر با انعکاس نور یکدست روی مچ دست از نقره عیار ۹۲۵.',
    fullDescription:
      'بافت مسطح هرینگ‌بون با سطح نرم و سیال خود روی پوست می‌نشیند و درخشش یکپارچه نقره را هنگام حرکت دست نمایش می‌دهد.',
    variants: [
      {
        id: 'hb-bracelet-17',
        label: 'نقره‌ای · طول ۱۷ سانتی‌متر',
        colorName: 'نقره‌ای',
        colorHex: '#D0D5DB',
        optionGroupLabel: 'طول دستبند',
        optionValue: '۱۷ + ۲ سانتی‌متر (مچ ظریف تا متوسط)',
        price: 1420000,
        originalPrice: 1650000,
        stock: 12,
        image: herringboneBraceletSvg,
      },
      {
        id: 'hb-bracelet-19',
        label: 'نقره‌ای · طول ۱۹ سانتی‌متر',
        colorName: 'نقره‌ای',
        colorHex: '#D0D5DB',
        optionGroupLabel: 'طول دستبند',
        optionValue: '۱۹ + ۲ سانتی‌متر (مچ آزادتر)',
        price: 1490000,
        stock: 7,
        image: herringboneBraceletSvg,
      },
    ],
    specs: [
      { label: 'جنس نمونه', value: 'نقره استرلینگ ۹۲۵' },
      { label: 'عرض بافت', value: '۳.۵ میلی‌متر' },
      { label: 'نوع قفل', value: 'خرچنگی همراه با زنجیر اکستنشن' },
    ],
    faqs: [
      {
        question: 'نکته مهم در نگهداری دستبندهای بافت تخت چیست؟',
        answer: 'برای حفظ فرم صاف بافت هرینگ‌بون، دستبند را هنگام استراحت به‌صورت صاف یا باز در جعبه قرار دهید تا تا نشود.',
      },
    ],
  },
  {
    id: 'ronae-sculpted-hoops',
    title: 'گوشواره حلقه‌ای حجم‌دار نقره ۹۲۵ مدل Dome Hoop',
    englishModel: 'Ronae Dome Hoop 925',
    brandName: 'Ronae Maison',
    categoryId: 'earrings',
    categoryLabel: 'گوشواره',
    image: silverEarringsImg,
    gallery: [silverEarringsImg],
    hasVariants: true,
    bestSellerRank: 8,
    shortDescription:
      'گوشواره حلقه‌ای توخالی سبک با فرم گنبدی براق، قفل ایمن و طراحی بدون حساسیت.',
    fullDescription:
      'حلقه گنبدی Dome Hoop جلوه‌ای پرحجم و در عین حال بسیار سبک دارد و به‌عنوان یک آیتم پایه برای استایل کژوال یا رسمی کاربرد دارد.',
    variants: [
      {
        id: 'dome-18mm',
        label: 'نقره‌ای براق · قطر ۱۸ میلی‌متر',
        colorName: 'نقره‌ای براق',
        colorHex: '#CFD4DA',
        optionGroupLabel: 'قطر حلقه',
        optionValue: '۱۸ میلی‌متر (متوسط روزمره)',
        price: 1520000,
        stock: 10,
        image: silverEarringsImg,
      },
      {
        id: 'dome-22mm',
        label: 'نقره‌ای براق · قطر ۲۲ میلی‌متر',
        colorName: 'نقره‌ای براق',
        colorHex: '#CFD4DA',
        optionGroupLabel: 'قطر حلقه',
        optionValue: '۲۲ میلی‌متر (شاخص‌تر)',
        price: 1680000,
        stock: 5,
        image: silverEarringsImg,
      },
    ],
    specs: [
      { label: 'جنس و عیار نمونه', value: 'نقره ۹۲۵ توخالی سبک' },
      { label: 'قفل', value: 'سوزنی لولایی یکپارچه' },
      { label: 'ضخامت حلقه', value: '۴.۸ میلی‌متر' },
    ],
    faqs: [
      {
        question: 'آیا گوشواره حلقه‌ای برای استفاده طولانی سنگین نیست؟',
        answer: 'به دلیل ساختار توخالی نمونه، وزن آن سبک است و لاله گوش را نمی‌کشد.',
      },
    ],
  },
  {
    id: 'ronae-stacking-band',
    title: 'رینگ مینیمال باریک نقره ۹۲۵ مناسب ست‌کردن مدل Aura',
    englishModel: 'Ronae Aura Band 925',
    brandName: 'Ronae Maison',
    categoryId: 'rings',
    categoryLabel: 'انگشتر',
    image: stackingRingSvg,
    gallery: [stackingRingSvg, silverRingImg],
    hasVariants: true,
    bestSellerRank: 9,
    shortDescription:
      'رینگ ظریف با ضخامت ۱.۸ میلی‌متر و تک‌نگین ریز برای ترکیب چندتایی در یک یا چند انگشت.',
    fullDescription:
      'رینگ Aura به‌طور اختصاصی برای استایل Stacking طراحی شده است تا بتوانید چند رینگ را کنار هم یا در کنار انگشتر سیگنت ست کنید.',
    variants: [
      {
        id: 'aura-50',
        label: 'نقره‌ای براق · سایز ۵۰',
        colorName: 'نقره‌ای براق',
        colorHex: '#D0D5DB',
        optionGroupLabel: 'سایز انگشتر',
        optionValue: 'سایز ۵۰ (قطر ۱۵.۹ میلی‌متر)',
        price: 980000,
        originalPrice: 1150000,
        stock: 14,
        image: stackingRingSvg,
      },
      {
        id: 'aura-52',
        label: 'نقره‌ای براق · سایز ۵۲',
        colorName: 'نقره‌ای براق',
        colorHex: '#D0D5DB',
        optionGroupLabel: 'سایز انگشتر',
        optionValue: 'سایز ۵۲ (قطر ۱۶.۵ میلی‌متر)',
        price: 980000,
        originalPrice: 1150000,
        stock: 9,
        image: stackingRingSvg,
      },
      {
        id: 'aura-54',
        label: 'نقره‌ای براق · سایز ۵۴',
        colorName: 'نقره‌ای براق',
        colorHex: '#D0D5DB',
        optionGroupLabel: 'سایز انگشتر',
        optionValue: 'سایز ۵۴ (قطر ۱۷.۲ میلی‌متر)',
        price: 980000,
        stock: 6,
        image: stackingRingSvg,
      },
    ],
    specs: [
      { label: 'جنس نمونه', value: 'نقره ۹۲۵ با آبکاری رودیوم' },
      { label: 'عرض رکاب', value: '۱.۸ میلی‌متر (ظریف و چیدمانی)' },
      { label: 'نگین', value: 'تک‌نگین زیرکونیا ۲ میلی‌متری' },
    ],
    faqs: [],
  },
  {
    id: 'ronae-earcuff-duo',
    title: 'ست دو تکه ایرکاف و گوشواره میخی هندسی بدلیجات رنگ‌ثابت',
    englishModel: 'Ronae Duo Cuff Accessory',
    brandName: 'Ronae Maison',
    categoryId: 'earrings',
    categoryLabel: 'گوشواره',
    image: earCuffSvg,
    gallery: [earCuffSvg],
    hasVariants: false,
    isSpecialOffer: true,
    shortDescription:
      'اکسسوری دو تکه شامل یک ایرکاف بدون نیاز به سوراخ‌کردن گوش و یک گوشواره میخی خطی از استیل ۳۱۶L.',
    fullDescription:
      'برای تکمیل چیدمان گوش بدون نیاز به پیرسینگ اضافه، این ست بدلیجات با آلیاژ استیل رنگ‌ثابت انتخابی سبک و مقرون‌به‌صرفه برای استایل روزمره است.',
    variants: [
      {
        id: 'earcuff-steel-single',
        label: 'استیل نقره‌ای براق (ست ۲ تکه)',
        colorName: 'نقره‌ای استیل',
        colorHex: '#AEB5BD',
        optionGroupLabel: 'ترکیب بسته',
        optionValue: '۱ عدد ایرکاف + ۱ عدد گوشواره میخی',
        price: 590000,
        originalPrice: 720000,
        stock: 22,
        image: earCuffSvg,
      },
    ],
    specs: [
      { label: 'جنس بدلیجات نمونه', value: 'استیل ضدزنگ ۳۱۶L با آبکاری رنگ‌ثابت' },
      { label: 'نیاز به سوراخ گوش', value: 'ایرکاف بدون نیاز به سوراخ؛ میخی برای لاله گوش' },
      { label: 'ویژگی سطح', value: 'صیقلی مقاوم در برابر تغییر رنگ روزمره' },
    ],
    faqs: [
      {
        question: 'ایرکاف چطور روی غضروف گوش ثابت می‌ماند؟',
        answer: 'از قسمت باریک‌تر بالای گوش وارد شده و به‌آرامی به سمت بخش میانی لبه گوش هدایت می‌شود تا بدون فشار اضافه ثابت بماند.',
      },
    ],
  },
  {
    id: 'ronae-travel-pouch',
    title: 'کیسه کتان نگهداری زیورآلات و دستمال نقره‌پاک‌کن رون اِی مِیسون',
    englishModel: 'Ronae Linen Care Kit',
    brandName: 'Ronae Maison',
    categoryId: 'accessories',
    categoryLabel: 'ست هدیه و اکسسوری',
    image: carePouchSvg,
    gallery: [carePouchSvg],
    hasVariants: false,
    shortDescription:
      'کیسه پارچه‌ای بنددار ضدخش برای سفر و دستمال نرم میکروفایبر مخصوص تمیزکردن زیورآلات نقره ۹۲۵.',
    fullDescription:
      'نگهداری صحیح مهم‌ترین عامل حفظ درخشش نقره است. این پک اکسسوری نمونه از خط‌وخش افتادن قطعات در کیف سفر جلوگیری کرده و گردوغبار و کدری سطحی را پاک می‌کند.',
    variants: [
      {
        id: 'care-kit-std',
        label: 'ست کیسه کتان و دستمال پاک‌کننده',
        colorName: 'کتان طبیعی و ذغالی',
        colorHex: '#9C8E7B',
        optionGroupLabel: 'محتویات',
        optionValue: 'کیسه ۱۰×۱۲ سانتی‌متر + دستمال ۸×۸ سانتی‌متر',
        price: 380000,
        stock: 30,
        image: carePouchSvg,
      },
    ],
    specs: [
      { label: 'جنس کیسه', value: 'پارچه کتان لطیف با بند کشی' },
      { label: 'کاربرد دستمال', value: 'پاک‌کردن ملایم اثر انگشت و کدری سطح نقره' },
      { label: 'شست‌وشو', value: 'دستمال نقره‌پاک‌کن نباید شسته شود' },
    ],
    faqs: [
      {
        question: 'آیا دستمال نقره‌پاک‌کن برای سنگ‌های مروارید هم استفاده می‌شود؟',
        answer: 'دستمال را فقط روی بخش‌های فلزی نقره بکشید و برای تمیزکردن مروارید از یک پارچه نخی ساده و مرطوب استفاده کنید.',
      },
    ],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}
