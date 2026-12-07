import type { CategoryId } from './categories';

import heroFloraImg from '../assets/images/hero_flora_collection_1796652429404.jpg';
import floralDressImg from '../assets/images/product_floral_dress_1796652429858.jpg';
import linenCoatImg from '../assets/images/product_linen_coat_1796652429255.jpg';
import silkBlouseImg from '../assets/images/product_silk_blouse_1796652430949.jpg';
import casualCoordImg from '../assets/images/product_casual_coord_1796652430979.jpg';
import trenchCoatImg from '../assets/images/product_trench_coat_1796652431871.jpg';
import croppedBlazerSvg from '../assets/images/product_cropped_blazer.svg';
import silkScarfSvg from '../assets/images/product_silk_scarf.svg';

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
    id: 'slide-collection',
    eyebrow: 'کالکشن جدید مزون فلورا',
    title: 'ظرافت رُز خاکی در استایل امروز',
    subtitle:
      'ترکیب پیراهن‌های پلیسه و کت‌های خوش‌دوخت برای استایل روزمره، نیمه‌رسمی و مهمانی‌های خاص',
    ctaLabel: 'مشاهده پیراهن رُزالیا',
    targetProductId: 'flora-pleated-dress',
    image: heroFloraImg,
    gradientBg: 'from-[#6B2B33] via-[#893C45] to-[#B86469]',
  },
  {
    id: 'slide-manto',
    eyebrow: 'استایل رسمی و نیمه‌رسمی',
    title: 'مانتوهای کتان و تیلور خوش‌فرم',
    subtitle:
      'دوخت تمیز با پارچه‌های طبیعی و رنگ‌های نود و عاجی برای حضور شیک در تمام روز',
    ctaLabel: 'مشاهده مانتو و کت‌ها',
    targetCategory: 'manto',
    image: linenCoatImg,
    gradientBg: 'from-[#5D2930] via-[#7E3B42] to-[#A65B5F]',
  },
  {
    id: 'slide-outerwear',
    eyebrow: 'ترندهای برگزیده فصل',
    title: 'ترنچ کت‌ها و ست‌های لنین فلورا',
    subtitle:
      'از بارانی‌های کمربنددار کلاسیک تا ست‌های دو تکه راحت دخترانه متناسب با سلیقه تو',
    ctaLabel: 'بررسی ترنچ کت رزوود',
    targetProductId: 'flora-trench-coat',
    image: trenchCoatImg,
    gradientBg: 'from-[#6B2B33] via-[#94424B] to-[#C47679]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-dresses',
    tag: 'مجلسی و خاص',
    title: 'پیراهن‌های پلیسه و میدی',
    subtitle: 'ایستایی ظریف در مهمانی',
    categoryId: 'dresses',
    image: floralDressImg,
    surfaceGradient: 'from-[#7A3039] via-[#9E4650] to-[#C26D73]',
  },
  {
    id: 'quad-manto',
    tag: 'رسمی و اداری',
    title: 'مانتو و کت تیلور',
    subtitle: 'برش تمیز و کتان طبیعی',
    categoryId: 'manto',
    image: croppedBlazerSvg,
    surfaceGradient: 'from-[#693238] via-[#8A474F] to-[#AF6A70]',
  },
  {
    id: 'quad-sets',
    tag: 'روزمره و دخترانه',
    title: 'ست‌های کژوال لنین',
    subtitle: 'راحت، خنک و ترند روز',
    categoryId: 'sets',
    image: casualCoordImg,
    surfaceGradient: 'from-[#73403D] via-[#945853] to-[#B87973]',
  },
  {
    id: 'quad-blouses',
    tag: 'لطافت و ظرافت',
    title: 'شومیزهای ساتن و شال',
    subtitle: 'هماهنگ با استایل کپسولی',
    categoryId: 'blouses',
    image: silkBlouseImg,
    surfaceGradient: 'from-[#6B2B33] via-[#963E48] to-[#C46D72]',
  },
];

export const PARTNER_BRANDS_ROW_1: PartnerBrand[] = [
  { id: 'f-couture', name: 'Flora Couture', subtitle: 'طراحی اختصاصی مجلسی' },
  { id: 'f-linen', name: 'Linen Edit', subtitle: 'مانتو و ست‌های کتان طبیعی' },
  { id: 'f-silk', name: 'Silk Atelier', subtitle: 'شومیزهای ساتن و حریر' },
  { id: 'f-everyday', name: 'Everyday Chic', subtitle: 'استایل روزمره و دخترانه' },
  { id: 'f-rosewood', name: 'Rosewood Line', subtitle: 'پالت رنگ رُز خاکی و عاجی' },
  { id: 'f-capsule', name: 'Capsule Wardrobe', subtitle: 'لباس‌های پایه و همه‌کاره' },
];

export const PARTNER_BRANDS_ROW_2: PartnerBrand[] = [
  { id: 'f-formal', name: 'Tailored Fit', subtitle: 'کت و شلوارهای خوش‌فرم' },
  { id: 'f-pleats', name: 'Pleat Studio', subtitle: 'پیراهن و دامن‌های پلیسه' },
  { id: 'f-autumn', name: 'Trench & Coat', subtitle: 'بارانی و پالتوهای فصل' },
  { id: 'f-scarf', name: 'Petal Silk', subtitle: 'شال‌های ابریشم دست‌دوز' },
  { id: 'f-youth', name: 'Flora Youth', subtitle: 'مدل‌های خاص دخترانه' },
  { id: 'f-limited', name: 'Limited Run', subtitle: 'سری‌های محدود فصلی' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-manto',
    title: 'مانتو، کت و استایل رسمی',
    subtitle: 'برش‌های کتی خوش‌فرم و پارچه‌های تنفس‌پذیر',
    categoryId: 'manto',
    image: linenCoatImg,
  },
  {
    id: 'spot-accessories',
    title: 'شومیزهای ساتن و شال ابریشم',
    subtitle: 'ظرافت جزئیات برای تکمیل استایل مهمانی و روزمره',
    categoryId: 'accessories',
    image: silkScarfSvg,
  },
];
