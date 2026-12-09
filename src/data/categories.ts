export type CategoryId =
  | 'all'
  | 'necklaces'
  | 'bracelets'
  | 'earrings'
  | 'rings'
  | 'accessories';

export interface CategoryItem {
  id: CategoryId;
  title: string;
  shortTitle: string;
  description: string;
}

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'all',
    title: 'همه زیورآلات',
    shortTitle: 'همه',
    description: 'نمایش تمام مدل‌های نمونه زیورآلات نقره ۹۲۵، بدلیجات و اکسسوری در رون اِی مِیسون',
  },
  {
    id: 'necklaces',
    title: 'گردنبند و زنجیر',
    shortTitle: 'گردنبند',
    description: 'گردنبندهای پلاک خطی، زنجیرهای ماری و مدل‌های لایه‌پذیر نقره ۹۲۵',
  },
  {
    id: 'bracelets',
    title: 'دستبند و النگو',
    shortTitle: 'دستبند',
    description: 'بنگل‌های کاف صیقلی و دستبندهای زنجیری ظریف و مدرن',
  },
  {
    id: 'earrings',
    title: 'گوشواره',
    shortTitle: 'گوشواره',
    description: 'گوشواره‌های حلقه‌ای، آویز مروارید، هاگی و ایرکاف‌های مینیمال',
  },
  {
    id: 'rings',
    title: 'انگشتر',
    shortTitle: 'انگشتر',
    description: 'انگشترهای سیگنت تک‌نگین، رینگ‌های ظریف و ست‌های چیدمانی',
  },
  {
    id: 'accessories',
    title: 'ست هدیه و اکسسوری',
    shortTitle: 'ست و اکسسوری',
    description: 'ست‌های بسته‌بندی هدیه و اقلام نگهداری زیورآلات نقره',
  },
];
