import type { CategoryId } from './categories';

import floralDressImg from '../assets/images/product_floral_dress_1796652429858.jpg';
import linenCoatImg from '../assets/images/product_linen_coat_1796652429255.jpg';
import silkBlouseImg from '../assets/images/product_silk_blouse_1796652430949.jpg';
import casualCoordImg from '../assets/images/product_casual_coord_1796652430979.jpg';
import trenchCoatImg from '../assets/images/product_trench_coat_1796652431871.jpg';
import pleatedSkirtSvg from '../assets/images/product_pleated_skirt.svg';
import tailoredTrousersSvg from '../assets/images/product_tailored_trousers.svg';
import croppedBlazerSvg from '../assets/images/product_cropped_blazer.svg';
import silkScarfSvg from '../assets/images/product_silk_scarf.svg';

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
    id: 'flora-pleated-dress',
    title: 'پیراهن میدی پلیسه زنانه فلورا مدل رُزالیا',
    englishModel: 'Flora Rosalia Pleated Dress',
    brandName: 'Flora Style',
    categoryId: 'dresses',
    categoryLabel: 'پیراهن و لباس مجلسی',
    image: floralDressImg,
    gallery: [floralDressImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'پیشنهاد ویژه',
    bestSellerRank: 1,
    shortDescription:
      'پیراهن میدی مجلسی با چین‌های ظریف پلیسه، یقه هفت متعادل و کمربند پارچه‌ای یکپارچه.',
    fullDescription:
      'مدل نمایشی رُزالیا با برش کمر خوش‌فرم و ترکیب رنگ رُز خاکی و عاجی برای مهمانی‌ها، مراسم نامزدی و دورهمی‌های رسمی طراحی شده است. لطافت کرپ حریر و آستر سبک داخلی ایستایی مرتبی در حرکت ایجاد می‌کند.',
    variants: [
      {
        id: 'rosalia-rose-38',
        label: 'رُز خاکی و عاجی · سایز ۳۸ (M)',
        colorName: 'رُز خاکی و عاجی',
        colorHex: '#B97882',
        optionGroupLabel: 'سایز',
        optionValue: '۳۸ (مناسب دور سینه ۸۸ تا ۹۲)',
        price: 3850000,
        originalPrice: 4350000,
        stock: 6,
        image: floralDressImg,
      },
      {
        id: 'rosalia-rose-40',
        label: 'رُز خاکی و عاجی · سایز ۴۰ (L)',
        colorName: 'رُز خاکی و عاجی',
        colorHex: '#B97882',
        optionGroupLabel: 'سایز',
        optionValue: '۴۰ (مناسب دور سینه ۹۲ تا ۹۶)',
        price: 3850000,
        originalPrice: 4350000,
        stock: 4,
        image: floralDressImg,
      },
      {
        id: 'rosalia-mauve-42',
        label: 'سرخابی ملایم · سایز ۴۲ (XL)',
        colorName: 'سرخابی ملایم',
        colorHex: '#8E3E52',
        optionGroupLabel: 'سایز',
        optionValue: '۴۲ (مناسب دور سینه ۹۶ تا ۱۰۰)',
        price: 3980000,
        stock: 0,
        image: floralDressImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'کرپ حریر پلیسه ریز همراه آستر نخی تنفس‌پذیر' },
      { label: 'فرم و تن‌خور', value: 'کمر مشخص با دامن میدی کلوش پلیسه' },
      { label: 'قد لباس (تقریبی)', value: '۱۲۰ سانتی‌متر' },
      { label: 'مناسب استایل', value: 'مجلسی، مهمانی و نیمه‌رسمی' },
      { label: 'نگهداری پیشنهادی', value: 'شست‌وشوی ملایم با آب سرد و بدون چنگ‌زدن' },
    ],
    faqs: [
      {
        question: 'آیا تن‌خور این پیراهن نیاز به اتوکشی مداوم دارد؟',
        answer: 'چین‌های پلیسه حرارتی هستند و در صورت آویزان کردن صحیح پس از شست‌وشوی ملایم، فرم خود را حفظ می‌کنند.',
      },
      {
        question: 'آیا مشخصات و موجودی نمایش‌داده‌شده نهایی است؟',
        answer: 'این صفحه پیش‌نمایش فروشگاهی است و سایزبندی، قیمت و موجودی نمونه برای تست تجربه انتخاب محصول درج شده‌اند.',
      },
    ],
  },
  {
    id: 'flora-linen-manto',
    title: 'مانتو کتان تیلور زنانه فلورا مدل آیریس',
    englishModel: 'Flora Iris Linen Coat',
    brandName: 'Flora Style',
    categoryId: 'manto',
    categoryLabel: 'مانتو و کت',
    image: linenCoatImg,
    gallery: [linenCoatImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 2,
    shortDescription:
      'مانتو کتان لنین با یقه انگلیسی خوش‌دوخت، دکمه‌های لاکی و برش تمیز برای استایل روزمره و رسمی.',
    fullDescription:
      'مانتو آیریس ترکیب دوخت کتی ساختاریافته و لطافت پارچه کتان لنین است؛ گزینه‌ای کاربردی که هم با شلوارهای پارچه‌ای در محیط کار و هم روی پیراهن‌های ساده در قرارهای روزانه جلوه‌ای آراسته می‌سازد.',
    variants: [
      {
        id: 'iris-ivory-36',
        label: 'عاجی شنی · سایز ۳۶ (S)',
        colorName: 'عاجی شنی',
        colorHex: '#DDD2C4',
        optionGroupLabel: 'سایز',
        optionValue: '۳۶ (S)',
        price: 3420000,
        originalPrice: 3900000,
        stock: 8,
        image: linenCoatImg,
      },
      {
        id: 'iris-ivory-38',
        label: 'عاجی شنی · سایز ۳۸ (M)',
        colorName: 'عاجی شنی',
        colorHex: '#DDD2C4',
        optionGroupLabel: 'سایز',
        optionValue: '۳۸ (M)',
        price: 3420000,
        originalPrice: 3900000,
        stock: 5,
        image: linenCoatImg,
      },
      {
        id: 'iris-sand-40',
        label: 'کرم بژ · سایز ۴۰ (L)',
        colorName: 'کرم بژ',
        colorHex: '#C5B3A0',
        optionGroupLabel: 'سایز',
        optionValue: '۴۰ (L)',
        price: 3550000,
        stock: 3,
        image: linenCoatImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'کتان لنین ترکیبی با آبرفت‌گیری اولیه' },
      { label: 'یقه و بسته‌شدن', value: 'یقه انگلیسی کلاسیک با سه دکمه لاکی مات' },
      { label: 'قد مانتو (تقریبی)', value: '۱۰۵ سانتی‌متر' },
      { label: 'مناسب استایل', value: 'رسمی، نیمه‌رسمی و اداری شیک' },
    ],
    faqs: [
      {
        question: 'مانتو آیریس برای چه فصلی مناسب‌تر است؟',
        answer: 'به دلیل بافت تنفس‌پذیر کتان، برای بهار، تابستان معتدل و اوایل پاییز گزینه‌ای ایده‌آل محسوب می‌شود.',
      },
    ],
  },
  {
    id: 'flora-silk-blouse',
    title: 'شومیز ساتن ابریشم مجلسی مدل پرلین',
    englishModel: 'Flora Perline Satin Blouse',
    brandName: 'Flora Style',
    categoryId: 'blouses',
    categoryLabel: 'شومیز و تاپ',
    image: silkBlouseImg,
    gallery: [silkBlouseImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 3,
    shortDescription:
      'شومیز لطیف با درخشش ملایم ساتن مات، سرآستین دکمه‌دار و دوخت ظریف مناسب زیر کت و استایل مجلسی.',
    fullDescription:
      'شومیز پرلین با بافت لطیف و ریزش روان، به‌راحتی با دامن پلیسه، شلوار واید پارچه‌ای یا زیر کت‌های کوتاه ست می‌شود و در نور محیط جلوه‌ای شیک و غیرمصنوعی دارد.',
    variants: [
      {
        id: 'perline-blush-38',
        label: 'نباتی صدفی · سایز ۳۸',
        colorName: 'نباتی صدفی',
        colorHex: '#E5CFC6',
        optionGroupLabel: 'سایز',
        optionValue: '۳۸ (M)',
        price: 1890000,
        originalPrice: 2250000,
        stock: 11,
        image: silkBlouseImg,
      },
      {
        id: 'perline-rose-40',
        label: 'صورتی چرک روشن · سایز ۴۰',
        colorName: 'صورتی چرک روشن',
        colorHex: '#D7AEB1',
        optionGroupLabel: 'سایز',
        optionValue: '۴۰ (L)',
        price: 1890000,
        stock: 7,
        image: silkBlouseImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'ساتن ابریشم مات با لطافت بالا' },
      { label: 'تن‌خور', value: 'راسته و متناسب با حرکت آزاد سرشانه' },
      { label: 'جزئیات', value: 'سرآستین پهن تک‌دکمه و سجاف مخفی' },
      { label: 'شست‌وشو', value: 'شست‌وشوی دستی با شوینده ملایم و بخاردهی سبک' },
    ],
    faqs: [
      {
        question: 'آیا پارچه بدن‌نماست؟',
        answer: 'تراکم بافت ساتن مات در این مدل به‌گونه‌ای است که برای استفاده با لباس زیر هم‌رنگ پوشش کامل و مرتبی دارد.',
      },
    ],
  },
  {
    id: 'flora-linen-coord',
    title: 'ست دو تکه روزمره لنین شومیز و شلوار واید مدل موکا',
    englishModel: 'Flora Mocha Linen Co-ord Set',
    brandName: 'Flora Style',
    categoryId: 'sets',
    categoryLabel: 'ست روزمره و کژوال',
    image: casualCoordImg,
    gallery: [casualCoordImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 4,
    shortDescription:
      'ست دو تکه راحت و ترند شامل پیراهن ریلکس جیب‌دار و شلوار کمرکش واید از لنین طبیعی.',
    fullDescription:
      'ست موکا برای استایل‌های کژوال دخترانه، سفر و روزهای پرمشغله طراحی شده است. امکان استفاده مجزا از پیراهن و شلوار، کاربرد این ست را در کمد لباس چند برابر می‌کند.',
    variants: [
      {
        id: 'mocha-set-s-m',
        label: 'موکا خاکی · سایز ۱ (۳۶ تا ۴۰)',
        colorName: 'موکا خاکی',
        colorHex: '#7A6356',
        optionGroupLabel: 'سایز ست',
        optionValue: 'سایز ۱ (مناسب ۳۶ تا ۴۰)',
        price: 2950000,
        originalPrice: 3400000,
        stock: 9,
        image: casualCoordImg,
      },
      {
        id: 'mocha-set-l-xl',
        label: 'موکا خاکی · سایز ۲ (۴۲ تا ۴۶)',
        colorName: 'موکا خاکی',
        colorHex: '#7A6356',
        optionGroupLabel: 'سایز ست',
        optionValue: 'سایز ۲ (مناسب ۴۲ تا ۴۶)',
        price: 2950000,
        stock: 5,
        image: casualCoordImg,
      },
    ],
    specs: [
      { label: 'اقلام ست', value: 'شومیز دکمه‌دار آستین‌بلند + شلوار واید کمرکش' },
      { label: 'جنس پارچه (نمونه)', value: 'لنین شسته‌شده نرم و سبک' },
      { label: 'مناسب استایل', value: 'روزمره، سفر، کافه و دورهمی دوستانه' },
    ],
    faqs: [
      {
        question: 'آیا شلوار جیب کاربردی دارد؟',
        answer: 'بله، در طرفین شلوار جیب مخفی و روی سینه شومیز یک جیب روکار طراحی شده است.',
      },
    ],
  },
  {
    id: 'flora-trench-coat',
    title: 'ترنچ کت کمربنددار کلاسیک فلورا مدل رزوود',
    englishModel: 'Flora Rosewood Trench Coat',
    brandName: 'Flora Style',
    categoryId: 'outerwear',
    categoryLabel: 'بارانی و پالتو',
    image: trenchCoatImg,
    gallery: [trenchCoatImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 5,
    shortDescription:
      'بارانی دو ردیف دکمه با کمربند سگک‌دار، پاگون سرشانه و برش کلاسیک متناسب با ترند فصل.',
    fullDescription:
      'ترنچ کت رزوود با رنگ رُز بژ خاص و آستر چهارخانه کلاسیک، روی استایل‌های جین، پیراهن و ست‌های اداری جلوه‌ای ماندگار می‌سازد.',
    variants: [
      {
        id: 'trench-rosewood-38',
        label: 'رُز بژ · سایز ۳۸',
        colorName: 'رُز بژ',
        colorHex: '#B67B75',
        optionGroupLabel: 'سایز',
        optionValue: '۳۸ (M)',
        price: 4650000,
        originalPrice: 5250000,
        stock: 6,
        image: trenchCoatImg,
      },
      {
        id: 'trench-camel-40',
        label: 'شتری گرم · سایز ۴۰',
        colorName: 'شتری گرم',
        colorHex: '#B08968',
        optionGroupLabel: 'سایز',
        optionValue: '۴۰ (L)',
        price: 4650000,
        stock: 4,
        image: trenchCoatImg,
      },
    ],
    specs: [
      { label: 'جنس رویه (نمونه)', value: 'گاباردین کتان با پوشش مقاوم در برابر نم باران' },
      { label: 'جزئیات دوخت', value: 'دو ردیف دکمه، کمربند و بند مچ قابل تنظیم' },
      { label: 'قد کار (تقریبی)', value: '۱۱۵ سانتی‌متر' },
      { label: 'آستر داخلی', value: 'پارچه نخی طرح‌دار تنفس‌پذیر' },
    ],
    faqs: [
      {
        question: 'آیا برای زیر بارانی می‌توان بافت پاییزی پوشید؟',
        answer: 'برش رگلان سرشانه فضای راحتی برای پوشیدن روی پلیورهای نازک و بافت‌های میانی فراهم می‌کند.',
      },
    ],
  },
  {
    id: 'flora-cropped-blazer',
    title: 'کت کوتاه مجلسی بوکله نوار دوزی فلورا مدل کاملیا',
    englishModel: 'Flora Camellia Boucle Jacket',
    brandName: 'Flora Style',
    categoryId: 'manto',
    categoryLabel: 'مانتو و کت',
    image: croppedBlazerSvg,
    gallery: [croppedBlazerSvg],
    hasVariants: true,
    bestSellerRank: 6,
    shortDescription:
      'کت کوتاه دخترانه و زنانه از پارچه بافت بوکله عاجی با نوار دوزی رُز تیره و دکمه‌های طلایی.',
    fullDescription:
      'مدل کاملیا انتخابی خاص برای علاقه‌مندان به استایل کلاسیک و مهمانی‌های نیمه‌رسمی است که با شلوار پارچه‌ای مشکی یا دامن ست می‌شود.',
    variants: [
      {
        id: 'camellia-36',
        label: 'عاجی با نوار زرشکی · سایز ۳۶',
        colorName: 'عاجی / رُز تیره',
        colorHex: '#E8DDD6',
        optionGroupLabel: 'سایز',
        optionValue: '۳۶ (S)',
        price: 3150000,
        originalPrice: 3500000,
        stock: 5,
        image: croppedBlazerSvg,
      },
      {
        id: 'camellia-38',
        label: 'عاجی با نوار زرشکی · سایز ۳۸',
        colorName: 'عاجی / رُز تیره',
        colorHex: '#E8DDD6',
        optionGroupLabel: 'سایز',
        optionValue: '۳۸ (M)',
        price: 3150000,
        stock: 7,
        image: croppedBlazerSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'بوکله شانلی بافت ظریف همراه آستر ساتن' },
      { label: 'قد کت (تقریبی)', value: '۵۴ سانتی‌متر' },
      { label: 'مناسب استایل', value: 'مجلسی، نیمه‌رسمی و استایل کپسولی' },
    ],
    faqs: [
      {
        question: 'بهترین روش نگهداری از پارچه بوکله چیست؟',
        answer: 'برای حفظ بافت ظریف بوکله، خشک‌شویی ملایم یا شست‌وشوی دستی بدون برس‌کشیدن توصیه می‌شود.',
      },
    ],
  },
  {
    id: 'flora-pleated-skirt',
    title: 'دامن میدی پلیسه ظریف مدل ویولا',
    englishModel: 'Flora Viola Pleated Skirt',
    brandName: 'Flora Style',
    categoryId: 'bottoms',
    categoryLabel: 'شلوار و دامن',
    image: pleatedSkirtSvg,
    gallery: [pleatedSkirtSvg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 7,
    shortDescription:
      'دامن میدی با پیلی‌های مرتب، کمر راحت و رنگ رُز چرک هماهنگ با شومیزهای روشن.',
    fullDescription:
      'دامن ویولا با ایستایی روان و قد میدی، گزینه‌ای زنانه و دخترانه برای ترکیب با شومیز ساتن یا کت‌های کوتاه بهاری و پاییزی است.',
    variants: [
      {
        id: 'viola-rose-free',
        label: 'رُز چرک · سایز ۱ (۳۶ تا ۴۰)',
        colorName: 'رُز چرک',
        colorHex: '#BA6B7B',
        optionGroupLabel: 'سایز',
        optionValue: 'سایز ۱ (۳۶ تا ۴۰)',
        price: 1680000,
        originalPrice: 1950000,
        stock: 14,
        image: pleatedSkirtSvg,
      },
      {
        id: 'viola-plum-free',
        label: 'آلبالویی تیره · سایز ۲ (۴۲ تا ۴۶)',
        colorName: 'آلبالویی تیره',
        colorHex: '#7A3244',
        optionGroupLabel: 'سایز',
        optionValue: 'سایز ۲ (۴۲ تا ۴۶)',
        price: 1680000,
        stock: 9,
        image: pleatedSkirtSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'حریر کرپ پلیسه بدون چروک‌پذیری' },
      { label: 'قد دامن', value: '۸۶ سانتی‌متر' },
      { label: 'نوع کمر', value: 'کمری تخت در جلو و کش پنهان در پشت' },
    ],
    faqs: [
      {
        question: 'آیا دامن آستر دارد؟',
        answer: 'بله، آستر هم‌رنگ لطیف از کمر تا روی زانو کار شده است.',
      },
    ],
  },
  {
    id: 'flora-tailored-trousers',
    title: 'شلوار پارچه‌ای کمر بلند واید فیت مدل دیانا',
    englishModel: 'Flora Diana Wide Trousers',
    brandName: 'Flora Style',
    categoryId: 'bottoms',
    categoryLabel: 'شلوار و دامن',
    image: tailoredTrousersSvg,
    gallery: [tailoredTrousersSvg],
    hasVariants: true,
    bestSellerRank: 8,
    shortDescription:
      'شلوار واید فیت با خط اتوی دائم، پیلی جلو و فرم کشیده‌کننده قد برای استایل رسمی و روزمره.',
    fullDescription:
      'شلوار دیانا یکی از پایه‌های اصلی استایل کپسولی مزون فلوراست که هم با کتانی در استایل روزمره و هم با کفش پاشنه‌دار در مهمانی و محیط کار هماهنگ می‌شود.',
    variants: [
      {
        id: 'diana-espresso-38',
        label: 'آلویی دودی تیره · سایز ۳۸',
        colorName: 'آلویی دودی تیره',
        colorHex: '#332228',
        optionGroupLabel: 'سایز',
        optionValue: '۳۸ (M)',
        price: 2150000,
        stock: 10,
        image: tailoredTrousersSvg,
      },
      {
        id: 'diana-black-40',
        label: 'مشکی کلاسیک · سایز ۴۰',
        colorName: 'مشکی کلاسیک',
        colorHex: '#18181B',
        optionGroupLabel: 'سایز',
        optionValue: '۴۰ (L)',
        price: 2150000,
        stock: 8,
        image: tailoredTrousersSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'کرپ مازراتی اعلا با ایستایی تمیز' },
      { label: 'فرم پاچه', value: 'واید فیت با خط اتوی جلو' },
      { label: 'قد شلوار', value: '۱۰۶ سانتی‌متر' },
    ],
    faqs: [],
  },
  {
    id: 'flora-silk-scarf',
    title: 'شال حریر ابریشم دست‌دوز طرح گلبرگ فلورا',
    englishModel: 'Flora Petal Silk Scarf',
    brandName: 'Flora Style',
    categoryId: 'accessories',
    categoryLabel: 'شال و اکسسوری',
    image: silkScarfSvg,
    gallery: [silkScarfSvg],
    hasVariants: false,
    bestSellerRank: 9,
    shortDescription:
      'شال لطیف و سبک در طیف صورتی چرک و کرم صدفی با لبه‌دوزی تمیز برای تکمیل استایل.',
    fullDescription:
      'شال طرح گلبرگ فلورا با بافت غیرلغزنده و رنگ‌بندی هماهنگ با پالت مزون، مکمل ایده‌آل مانتوهای عاجی و ترنچ کت‌های کلاسیک است.',
    variants: [
      {
        id: 'scarf-petal-std',
        label: 'طیف رُز صدفی · تک‌سایز',
        colorName: 'رُز صدفی',
        colorHex: '#C97F8D',
        optionGroupLabel: 'ابعاد',
        optionValue: '۷۰ × ۲۰۰ سانتی‌متر',
        price: 980000,
        originalPrice: 1180000,
        stock: 20,
        image: silkScarfSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'حریر ابریشم مات ضدلغزش' },
      { label: 'ابعاد', value: '۷۰ در ۲۰۰ سانتی‌متر' },
      { label: 'دوخت حاشیه', value: 'لوله‌دوزی ظریف لبه‌ها' },
    ],
    faqs: [
      {
        question: 'آیا روی سر لیز می‌خورد؟',
        answer: 'بافت مات حریر ابریشم در این مدل بدون نیاز به گیره اضافه به‌خوبی روی سر می‌ایستد.',
      },
    ],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}
