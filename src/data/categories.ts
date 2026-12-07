export type CategoryId =
  | 'all'
  | 'manto'
  | 'dresses'
  | 'blouses'
  | 'sets'
  | 'bottoms'
  | 'outerwear'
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
    title: 'همه پوشاک',
    shortTitle: 'همه',
    description: 'نمایش تمام پوشاک زنانه و دخترانه منتخب در مزون فلورا',
  },
  {
    id: 'manto',
    title: 'مانتو و کت',
    shortTitle: 'مانتو و کت',
    description: 'مانتوهای کتان، کت‌های تیلور و مدل‌های رسمی و نیمه‌رسمی',
  },
  {
    id: 'dresses',
    title: 'پیراهن و لباس مجلسی',
    shortTitle: 'پیراهن',
    description: 'پیراهن‌های میدی، پلیسه و لباس‌های خاص مهمانی',
  },
  {
    id: 'blouses',
    title: 'شومیز و تاپ',
    shortTitle: 'شومیز',
    description: 'شومیزهای ساتن، حریر و مدل‌های ظریف دخترانه و زنانه',
  },
  {
    id: 'sets',
    title: 'ست روزمره و کژوال',
    shortTitle: 'ست کژوال',
    description: 'ست‌های دو تکه لنین و استایل‌های راحت و به‌روز روزمره',
  },
  {
    id: 'bottoms',
    title: 'شلوار و دامن',
    shortTitle: 'شلوار و دامن',
    description: 'شلوارهای پارچه‌ای واید فیت و دامن‌های پلیسه خوش‌فرم',
  },
  {
    id: 'outerwear',
    title: 'بارانی و پالتو',
    shortTitle: 'پالتو و بارانی',
    description: 'ترنچ کت‌های کلاسیک و پوشش‌های شیک فصل سرد',
  },
  {
    id: 'accessories',
    title: 'شال و اکسسوری',
    shortTitle: 'شال و اکسسوری',
    description: 'شال‌های ابریشم و حریر هماهنگ با استایل‌های مزون فلورا',
  },
];
