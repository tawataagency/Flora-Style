import type { CategoryId } from './categories';

export type StoryIconKey =
  | 'sparkles'
  | 'shirt'
  | 'coat'
  | 'dress'
  | 'layers'
  | 'wind'
  | 'ribbon'
  | 'crown';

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
    id: 'story-dress',
    title: 'پیراهن مجلسی',
    icon: 'dress',
    badge: 'جدید',
    slides: [
      {
        id: 'st-1-1',
        headline: 'پیراهن میدی پلیسه رُزالیا',
        caption: 'ترکیب رُز خاکی و عاجی با چین‌های ظریف پلیسه و تن‌خور کمر مشخص برای مهمانی‌ها.',
        accentLabel: 'کالکشن مجلسی',
        targetProductId: 'flora-pleated-dress',
        gradientClass: 'from-[#6B2B33] via-[#963C43] to-[#B86469]',
      },
      {
        id: 'st-1-2',
        headline: 'انتخاب سایز دقیق ۳۸ تا ۴۲',
        caption: 'در صفحه هر لباس می‌توانید سایز مناسب، رنگ و موجودی هر گزینه را بررسی کنید.',
        accentLabel: 'راهنمای انتخاب',
        targetProductId: 'flora-pleated-dress',
        gradientClass: 'from-[#7F363F] via-[#B35057] to-[#6B2B33]',
      },
    ],
  },
  {
    id: 'story-manto',
    title: 'مانتو کتان',
    icon: 'coat',
    badge: 'ویژه',
    slides: [
      {
        id: 'st-2-1',
        headline: 'مانتو تیلور عاجی مدل آیریس',
        caption: 'یقه انگلیسی کلاسیک با پارچه کتان لنین شسته‌شده برای استایل روزمره و اداری شیک.',
        accentLabel: 'مانتو و کت',
        targetProductId: 'flora-linen-manto',
        gradientClass: 'from-[#5D2930] via-[#844149] to-[#6B2B33]',
      },
    ],
  },
  {
    id: 'story-blouse',
    title: 'شومیز ساتن',
    icon: 'shirt',
    slides: [
      {
        id: 'st-3-1',
        headline: 'شومیز ساتن ابریشم پرلین',
        caption: 'درخشش ملایم ساتن مات، سرآستین دکمه‌دار و لطافت بالا برای ست‌کردن با دامن و شلوار.',
        accentLabel: 'استایل ظریف',
        targetProductId: 'flora-silk-blouse',
        gradientClass: 'from-[#6B2B33] via-[#9D4A51] to-[#7F363F]',
      },
    ],
  },
  {
    id: 'story-coord',
    title: 'ست روزمره',
    icon: 'layers',
    badge: 'ترند',
    slides: [
      {
        id: 'st-4-1',
        headline: 'ست دو تکه لنین مدل موکا',
        caption: 'راحتی و شیک‌پوشی هم‌زمان؛ شومیز ریلکس و شلوار واید کمرکش مناسب روزمره و سفر.',
        accentLabel: 'ست کژوال',
        targetProductId: 'flora-linen-coord',
        gradientClass: 'from-[#683A38] via-[#8B524E] to-[#6B2B33]',
      },
    ],
  },
  {
    id: 'story-trench',
    title: 'ترنچ کت',
    icon: 'wind',
    slides: [
      {
        id: 'st-5-1',
        headline: 'ترنچ کت کلاسیک رزوود',
        caption: 'گاباردین ضدنم باران با کمربند سگک‌دار و آستر چهارخانه در رنگ خاص رُز بژ.',
        accentLabel: 'استایل فصل',
        targetProductId: 'flora-trench-coat',
        gradientClass: 'from-[#6B2B33] via-[#94474B] to-[#5D2930]',
      },
    ],
  },
  {
    id: 'story-boucle',
    title: 'کت بوکله',
    icon: 'crown',
    slides: [
      {
        id: 'st-6-1',
        headline: 'کت کوتاه مجلسی کاملیا',
        caption: 'بافت بوکله عاجی با نوار دوزی رُز تیره و دکمه‌های طلایی، ویژه مهمانی‌های نیمه‌رسمی.',
        accentLabel: 'کلاسیک مدرن',
        targetProductId: 'flora-cropped-blazer',
        gradientClass: 'from-[#632B33] via-[#8C3D46] to-[#6B2B33]',
      },
    ],
  },
  {
    id: 'story-skirt',
    title: 'دامن پلیسه',
    icon: 'sparkles',
    slides: [
      {
        id: 'st-7-1',
        headline: 'دامن میدی پلیسه مدل ویولا',
        caption: 'پلیسه حرارتی بدون چروک با ایستایی روان در رنگ رُز چرک و آلبالویی.',
        accentLabel: 'شلوار و دامن',
        targetProductId: 'flora-pleated-skirt',
        gradientClass: 'from-[#6B2B33] via-[#9B434B] to-[#7F363F]',
      },
    ],
  },
  {
    id: 'story-scarf',
    title: 'شال حریر',
    icon: 'ribbon',
    slides: [
      {
        id: 'st-8-1',
        headline: 'شال حریر ابریشم گلبرگ',
        caption: 'رنگ‌بندی هماهنگ با پالت مزون فلورا، بافت مات و غیرلغزنده برای تکمیل استایل.',
        accentLabel: 'اکسسوری',
        targetProductId: 'flora-silk-scarf',
        gradientClass: 'from-[#7A3039] via-[#B35057] to-[#6B2B33]',
      },
    ],
  },
];
