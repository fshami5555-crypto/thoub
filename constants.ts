import type { Database } from './types';

const mockProducts: Database['products'] = [
  {
    id: 1,
    name: "ثوب فلسطيني أحمر",
    price: 750,
    imageUrl: ["https://picsum.photos/seed/thobe1a/400/500", "https://picsum.photos/seed/thobe1b/400/500", "https://picsum.photos/seed/thobe1c/400/500"],
    category: "أثواب",
    description: "ثوب فلسطيني تقليدي باللون الأحمر الغني، مطرز يدويًا بخيوط حريرية تعكس أصالة التراث. قماش مريح وعالي الجودة، مثالي للمناسبات الخاصة والأعياد.",
    colors: ["#C0392B", "#2C3E50", "#F1C40F"],
    specifications: {
      "القماش": "قطن لينن",
      "التطريز": "يدوي بخيوط حرير",
      "العناية": "غسيل جاف فقط",
      "الموسم": "صيف/ربيع",
    },
  },
  {
    id: 2,
    name: "عباية سوداء مطرزة",
    price: 550,
    imageUrl: ["https://picsum.photos/seed/abaya1a/400/500", "https://picsum.photos/seed/abaya1b/400/500"],
    category: "عبايات",
    description: "عباية سوداء أنيقة بتطريز ذهبي على الأكمام والأطراف. تصميم عصري يجمع بين الفخامة والبساطة، مصنوعة من قماش الكريب الناعم لتوفير الراحة طوال اليوم.",
    colors: ["#000000", "#706149"],
    specifications: {
      "القماش": "كريب سعودي",
      "التطريز": "خيط ذهبي",
      "القصة": "كلوش",
      "العناية": "غسيل يدوي بماء بارد",
    },
  },
  {
    id: 3,
    name: "شال كشميري",
    price: 250,
    imageUrl: ["https://picsum.photos/seed/shawl1/400/500"],
    category: "شالات",
    description: "شال كشميري فاخر منسوج من أجود أنواع الصوف. يتميز بنعومته الفائقة وألوانه الدافئة، يضيف لمسة من الأناقة على أي إطلالة.",
    colors: ["#D5D8DC", "#AEB6BF", "#85929E"],
     specifications: {
      "المادة": "صوف كشميري 100%",
      "الأبعاد": "200 سم * 70 سم",
      "الصناعة": "يدوية",
    },
  },
  {
    id: 4,
    name: "حقيبة يد مطرزة",
    price: 180,
    imageUrl: ["https://picsum.photos/seed/bag1a/400/500", "https://picsum.photos/seed/bag1b/400/500"],
    category: "إكسسوارات",
    description: "حقيبة يد بتصميم فريد مع تطريزات يدوية مستوحاة من الفن الفلسطيني. حجم مثالي لحمل ضرورياتك اليومية بأناقة وتميز.",
    colors: ["#FDFEFE", "#EAECEE"],
     specifications: {
      "القماش الخارجي": "كتان",
      "البطانة": "ساتان",
      "الإغلاق": "سحاب معدني",
    },
  },
  {
    id: 5,
    name: "ثوب عصري بتطريز فلاحي",
    price: 820,
    imageUrl: ["https://picsum.photos/seed/thobe2a/400/500", "https://picsum.photos/seed/thobe2b/400/500", "https://picsum.photos/seed/thobe2c/400/500"],
    category: "أثواب",
    description: "قطعة فنية تجمع بين التصميم العصري والتطريز الفلاحي التقليدي. قصة مريحة وألوان زاهية تجعله خيارًا مثاليًا للمرأة العصرية التي تعتز بتراثها.",
    colors: ["#1A5276", "#154360", "#A93226"],
     specifications: {
      "القماش": "حرير مغسول",
      "التطريز": "فلاحي آلي",
      "العناية": "غسيل جاف",
      "الملحقات": "حزام قماشي",
    },
  },
  {
    id: 6,
    name: "عباية خليجية فاخرة",
    price: 900,
    imageUrl: ["https://picsum.photos/seed/abaya2/400/500"],
    category: "عبايات",
    description: "عباية خليجية بتصميم فاخر مزينة بالكريستال والتطريز الدقيق. قماش عالي الجودة وقصة ملكية تمنحك إطلالة لا مثيل لها في المناسبات.",
    colors: ["#212F3D", "#2E4053"],
     specifications: {
      "القماش": "ندى ياباني",
      "التزيين": "كريستال شواروفسكي",
      "القصة": "مستقيمة",
      "الملحقات": "شيلة مطابقة",
    },
  },
  {
    id: 7,
    name: "ثوب أبيض للمناسبات",
    price: 950,
    imageUrl: ["https://picsum.photos/seed/thobe3a/400/500", "https://picsum.photos/seed/thobe3b/400/500"],
    category: "أثواب",
    description: "ثوب أبيض ناصع بتطريز فضي لامع، مصمم خصيصًا للمناسبات السعيدة مثل ليلة الحناء والأفراح. يجمع بين النقاء والفخامة.",
    colors: ["#FFFFFF", "#F4F6F7"],
     specifications: {
      "القماش": "جورجيت",
      "التطريز": "خيط فضي لامع",
      "العناية": "غسيل جاف",
    },
  },
  {
    id: 8,
    name: "إكسسوار شعر فضي",
    price: 120,
    imageUrl: ["https://picsum.photos/seed/acc1/400/500"],
    category: "إكسسوارات",
    description: "قطعة إكسسوار شعر فضية بتصميم شرقي أنيق، تزين تسريحتك وتضيف لمسة من البريق والجاذبية.",
    colors: ["#D5D8DC"],
     specifications: {
      "المعدن": "فضة عيار 925",
      "التزيين": "أحجار زركون",
    },
  },
];

const heroBanners: Database['banners'] = [
  {
    id: 1,
    imageUrl: "https://i.ibb.co/DP8jfnYH/Whats-App-Image-2025-10-27-at-17-30-36-659d2c37.jpg",
    title: "تشكيلة حصرية",
    subtitle: "من الأثواب والمطرزات الشرقية",
  },
  {
    id: 2,
    imageUrl: "https://picsum.photos/seed/uae/600/400",
    title: "أناقة التراث",
    subtitle: "تصاميم تصلك في الإمارات",
  },
  {
    id: 3,
    imageUrl: "https://picsum.photos/seed/henna/600/400",
    title: "ليلة حناء لا تُنسى",
    subtitle: "كل ما تحتاجينه لإطلالة باهرة",
  },
];

const defaultLoginBackgrounds: Database['loginBackgrounds'] = [
    { id: 1, imageUrl: "https://picsum.photos/seed/loginbg1/1080/1920" },
    { id: 2, imageUrl: "https://picsum.photos/seed/loginbg2/1080/1920" },
    { id: 3, imageUrl: "https://picsum.photos/seed/loginbg3/1080/1920" },
];

const initialCategories: Database['categories'] = ['أثواب', 'عبايات', 'شالات', 'إكسسوارات'];


export const initialDatabase: Database = {
  users: [],
  products: mockProducts,
  categories: initialCategories,
  banners: heroBanners,
  loginBackgrounds: defaultLoginBackgrounds,
  favorites: {},
  invoices: [],
  orders: [],
};
