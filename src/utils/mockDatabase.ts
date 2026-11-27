import { Wilaya } from "./algeriaData";

export interface Product {
  id: string;
  sku: string;
  nameAr: string;
  nameFr: string;
  descriptionAr: string;
  descriptionFr: string;
  category: string;
  regularPrice: number;
  salePrice?: number;
  stock: number;
  featured: boolean;
  bestSeller: boolean;
  newArrival: boolean;
  images: string[];
  colors: string[];
  sizes: string[];
  materials: string[];
  weight: number;
  dimensions: string;
}

export interface Review {
  id: string;
  productId: string;
  customerName: string;
  rating: number;
  commentAr: string;
  commentFr: string;
  date: string;
  status: "approved" | "pending";
}

export interface Coupon {
  code: string;
  type: "fixed" | "percentage";
  value: number;
  minOrderValue: number;
}

export interface Order {
  id: string;
  invoiceNo: string;
  fullName: string;
  phone: string;
  wilayaId: number;
  wilayaName: string;
  commune: string;
  address: string;
  notes?: string;
  productId: string;
  productName: string;
  productImage: string;
  quantity: number;
  variantColor?: string;
  variantSize?: string;
  variantMaterial?: string;
  shippingType: "home" | "desk";
  shippingCost: number;
  subtotal: number;
  total: number;
  couponCode?: string;
  discount: number;
  status: "pending" | "confirmed" | "preparing" | "shipping" | "delivered" | "cancelled";
  createdAt: string;
}

export const CATEGORIES = [
  { id: "living-room", nameAr: "غرفة المعيشة", nameFr: "Salon" },
  { id: "bedroom", nameAr: "غرفة النوم", nameFr: "Chambre à Coucher" },
  { id: "dining", nameAr: "غرفة الطعام", nameFr: "Salle à Manger" },
  { id: "office", nameAr: "مكتب عمل", nameFr: "Bureau" },
  { id: "accessories", nameAr: "ديكورات وإكسسوارات", nameFr: "Décorations" }
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: "prod-1",
    sku: "SKN-CH-01",
    nameAr: "طقم أريكة فيلفيت ملكي",
    nameFr: "Salon Royal en Velours",
    descriptionAr: "طقم أريكة فاخر يتسع لـ 7 أشخاص مصمم بأرقى الأقمشة المخملية الخضراء والهياكل الخشبية الصلبة لإضفاء لمسة فخامة وأناقة لصالونك الجزائري.",
    descriptionFr: "Un canapé de luxe 7 places conçu avec le plus beau velours vert émeraude et un cadre en bois massif noble pour apporter élégance et prestige à votre salon.",
    category: "living-room",
    regularPrice: 245000,
    salePrice: 219000,
    stock: 12,
    featured: true,
    bestSeller: true,
    newArrival: false,
    images: [
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=1000",
      "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&q=80&w=1000",
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&q=80&w=1000"
    ],
    colors: ["Emerald Green", "Royal Beige", "Luxury Grey"],
    sizes: ["Standard 7-Seater"],
    materials: ["Macedonian Beech Wood", "Premium Royal Velour"],
    weight: 120,
    dimensions: "320 x 240 x 85 cm"
  },
  {
    id: "prod-2",
    sku: "SKN-BD-02",
    nameAr: "سرير أوراس الملكي المزدوج",
    nameFr: "Lit Double Impérial Aurès",
    descriptionAr: "سرير مزدوج فاخر من الخشب الصلب مع لوح أمامي مبطن بالمخمل البيج الأنيق. يمنحك تجربة نوم مريحة بلمسة فندقية راقية.",
    descriptionFr: "Un lit double majestueux en chêne avec tête de lit capitonnée en velours beige crème. Confort impérial de niveau hôtelier 5 étoiles.",
    category: "bedroom",
    regularPrice: 185000,
    salePrice: 165000,
    stock: 8,
    featured: true,
    bestSeller: false,
    newArrival: true,
    images: [
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&q=80&w=1000",
      "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&q=80&w=1000"
    ],
    colors: ["Cream Beige", "Champagne", "Soft Charcoal"],
    sizes: ["160x200 cm", "180x200 cm"],
    materials: ["Solid Red Oak Wood", "Linen Canvas & Foam padding"],
    weight: 95,
    dimensions: "215 x 175 x 135 cm"
  },
  {
    id: "prod-3",
    sku: "SKN-DN-03",
    nameAr: "طاولة طعام سيلفا من الرخام والزان",
    nameFr: "Table à Manger Silva en Marbre & Hêtre",
    descriptionAr: "طاولة طعام عصرية فاخرة بسطح من الرخام الإيطالي الفخم وقاعدة هندسية من خشب الزان الأحمر. تتسع لـ 8 أشخاص.",
    descriptionFr: "Une table de salle à manger somptueuse avec plateau en marbre poli blanc et pieds sculpturaux en hêtre rouge d'Algérie. Idéal pour 8 convives.",
    category: "dining",
    regularPrice: 320000,
    salePrice: 285000,
    stock: 5,
    featured: false,
    bestSeller: true,
    newArrival: false,
    images: [
      "https://images.unsplash.com/photo-1615066390971-03e4e1c36ddf?auto=format&fit=crop&q=80&w=1000",
      "https://images.unsplash.com/photo-1577140917170-285929fb55b7?auto=format&fit=crop&q=80&w=1000"
    ],
    colors: ["Carrara White & Walnut", "Nero Marquina & Black Wood"],
    sizes: ["220 x 100 cm"],
    materials: ["Italian Marble", "Premium Beech Wood"],
    weight: 150,
    dimensions: "220 x 100 x 76 cm"
  },
  {
    id: "prod-4",
    sku: "SKN-OF-04",
    nameAr: "مكتب برستيج التنفيذي",
    nameFr: "Bureau Présidentiel Prestige",
    descriptionAr: "مكتب عمل فخم للغاية يليق بأصحاب القرار، مصنوع من خشب الجوز الداكن مع لمسات جلدية مدمجة وقنوات تنظيم الكابلات.",
    descriptionFr: "Un bureau de direction haut de gamme en noyer massif avec sous-main en cuir italien cousu main. Allie ergonomie moderne et prestige.",
    category: "office",
    regularPrice: 145000,
    salePrice: 119000,
    stock: 15,
    featured: true,
    bestSeller: false,
    newArrival: true,
    images: [
      "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&q=80&w=1000",
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&q=80&w=1000"
    ],
    colors: ["Dark Walnut", "Antique Mahogany"],
    sizes: ["180 x 85 cm", "200 x 90 cm"],
    materials: ["Premium Walnut Wood", "Genuine Leather Insert"],
    weight: 75,
    dimensions: "180 x 85 x 75 cm"
  },
  {
    id: "prod-5",
    sku: "SKN-AC-05",
    nameAr: "مصباح الطاولة النحاسي القسنطيني",
    nameFr: "Lampe à Poser en Cuivre Constantinois",
    descriptionAr: "مصباح طاولة مصنع يدوياً من النحاس الخالص المطرّق على طريقة حرفيي مدينة قسنطينة العريقة، يضفي لمسة شرقية معاصرة.",
    descriptionFr: "Une magnifique lampe à poser en cuivre pur, martelée à la main par les artisans de Constantine. Crée des projections d'ombres sublimes.",
    category: "accessories",
    regularPrice: 28000,
    salePrice: 19500,
    stock: 30,
    featured: false,
    bestSeller: false,
    newArrival: true,
    images: [
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&q=80&w=1000",
      "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&q=80&w=1000"
    ],
    colors: ["Traditional Copper Gold", "Silver Brushed Brass"],
    sizes: ["H 45 cm"],
    materials: ["Handcrafted Pure Copper", "Premium Silk Shade"],
    weight: 3.5,
    dimensions: "30 x 30 x 45 cm"
  },
  {
    id: "prod-6",
    sku: "SKN-CH-06",
    nameAr: "كرسي مخملي منفرد - تاسيلي",
    nameFr: "Fauteuil Solo Velours - Tassili",
    descriptionAr: "كرسي مريح فاخر بتصميم دائري مستوحى من رمال الطاسيلي الذهبية، مكسو بالمخمل الإيطالي الراقي وأرجل معدنية ذهبية مقاومة للصدأ.",
    descriptionFr: "Fauteuil individuel luxueux aux courbes élégantes inspirées du Tassili, revêtu d'un velours beige d'exception avec piètement or brossé.",
    category: "living-room",
    regularPrice: 75000,
    salePrice: 62000,
    stock: 20,
    featured: false,
    bestSeller: true,
    newArrival: true,
    images: [
      "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&q=80&w=1000",
      "https://images.unsplash.com/photo-1592078615290-033ee584e267?auto=format&fit=crop&q=80&w=1000"
    ],
    colors: ["Sahara Beige", "Terracotta Red", "Forest Green"],
    sizes: ["Standard Lounge Size"],
    materials: ["Stainless Steel Legs", "Premium High Density Foam", "Velour Velvet"],
    weight: 22,
    dimensions: "85 x 82 x 80 cm"
  }
];

export const INITIAL_REVIEWS: Review[] = [
  {
    id: "rev-1",
    productId: "prod-1",
    customerName: "ياسين براهيمي",
    rating: 5,
    commentAr: "ما شاء الله جودة الأريكة ممتازة جداً والتوصيل كان سريع إلى باب المنزل في وهران. التغليف كان متقن والتعامل راقي.",
    commentFr: "Qualité exceptionnelle, livraison rapide à Oran, équipe professionnelle et service au top. Je recommande vivement Sukna !",
    date: "2026-06-25",
    status: "approved"
  },
  {
    id: "rev-2",
    productId: "prod-1",
    customerName: "Imene Meriem",
    rating: 5,
    commentAr: "أعجبني طقم الأريكة كثيراً، الخشب صلب واللون مطابق تماماً للصور. خدمة ممتازة وسعر مناسب مقارنة بالسوق في العاصمة.",
    commentFr: "Le salon est absolument magnifique, le bois est très robuste. Très bon rapport qualité-prix comparé au marché d'Alger.",
    date: "2026-06-21",
    status: "approved"
  },
  {
    id: "rev-3",
    productId: "prod-3",
    customerName: "كمال من سطيف",
    rating: 4,
    commentAr: "طاولة طعام فخمة ومثالية لضيوفنا. الرخام طبيعي وجميل جداً. التوصيل لسطيف استغرق 4 أيام وكانت سليمة تماماً.",
    commentFr: "La table est d'un luxe incroyable, le marbre est naturel et sublime. Livraison à Sétif soignée en 4 jours.",
    date: "2026-06-18",
    status: "approved"
  }
];

export const INITIAL_COUPONS: Coupon[] = [
  { code: "SUKNA5", type: "percentage", value: 5, minOrderValue: 50000 },
  { code: "ALGERIA10", type: "percentage", value: 10, minOrderValue: 150000 },
  { code: "FIDELITY10000", type: "fixed", value: 10000, minOrderValue: 200000 }
];

export const TRANSLATIONS = {
  ar: {
    dir: "rtl",
    appName: "سوكنة ستور",
    tagline: "فخامة الأثاث الجزائري المعاصر",
    home: "الرئيسية",
    products: "المنتجات",
    categories: "الفئات",
    about: "من نحن",
    contact: "اتصل بنا",
    allProducts: "جميع المنتجات",
    featuredProducts: "منتجات متميزة",
    bestSellers: "الأكثر مبيعاً",
    newArrivals: "وصلنا حديثاً",
    searchPlaceholder: "ابحث عن أثاث أحلامك...",
    filterByCategory: "تصفية حسب الفئة",
    filterByPrice: "تصفية حسب السعر",
    priceRange: "نطاق السعر",
    sortBy: "ترتيب حسب",
    sortDefault: "الافتراضي",
    sortPriceLowHigh: "السعر: من الأقل للأعلى",
    sortPriceHighLow: "السعر: من الأعلى للأقل",
    wishlist: "المفضلة",
    orderNow: "اطلب الآن",
    codOnly: "الدفع عند الاستلام فقط (COD)",
    codDescription: "ادفع نقداً بكل أمان بعد فحص ومعاينة سلعتك عند باب المنزل.",
    shippingInfo: "معلومات الشحن والتوصيل",
    shippingPolicy: "توصيل سريع ومضمون لكافة الولايات الـ 58 مع ضمان سلامة المنتج بنسبة 100%.",
    productDetails: "تفاصيل المنتج",
    specifications: "المواصفات الفنية",
    sku: "رمز المنتج (SKU)",
    material: "المادة",
    dimensions: "الأبعاد",
    weight: "الوزن",
    variants: "الخيارات المتاحة",
    color: "اللون",
    size: "المقاس",
    materialLabel: "نوع الخامة",
    quantity: "الكمية",
    relatedProducts: "منتجات قد تعجبك",
    reviews: "آراء العملاء",
    addReview: "إضافة تقييمك",
    writeReview: "اكتب تعليقك هنا...",
    submitReview: "إرسال التقييم",
    yourName: "الاسم الكامل",
    rating: "التقييم",
    orderCheckout: "تأكيد الطلب السريع",
    fillForm: "يرجى ملء الاستمارة أدناه لتأكيد طلبك مباشرة دون الحاجة لبطاقة بنكية",
    fullNameLabel: "الاسم اللقب الكامل",
    phoneLabel: "رقم الهاتف المحمول (مهم جداً)",
    wilayaLabel: "الولاية",
    communeLabel: "البلدية",
    addressLabel: "العنوان التفصيلي ومكان التسليم",
    notesLabel: "ملاحظات إضافية للطلبية (مثلاً: تفضيل وقت التوصيل)",
    orderSummary: "ملخص الطلبية",
    productName: "اسم المنتج",
    price: "السعر الفردي",
    shippingCost: "تكلفة الشحن",
    totalAmount: "المبلغ الإجمالي للدفع",
    placeOrderBtn: "تأكيد الطلب الآن (الدفع عند الاستلام)",
    successTitle: "تم تسجيل طلبك بنجاح!",
    successDesc: "شكراً لثقتكم بـ سوكنة ستور. سيتصل بكم فريق خدمة العملاء خلال ساعات قليلة لتأكيد العنوان وموعد التسليم.",
    orderNo: "رقم الطلبية",
    estimatedDelivery: "موعد التسليم المتوقع",
    faqTitle: "الأسئلة الشائعة",
    contactTitle: "تواصل معنا",
    contactDesc: "فريقنا متواجد للإجابة على جميع استفساراتكم بخصوص منتجاتنا وخدمات التوصيل.",
    termsTitle: "الشروط والأحكام",
    privacyTitle: "سياسة الخصوصية",
    adminDashboardBtn: "لوحة التحكم",
    allWilayas: "جميع الولايات الجزائية الـ 58 متوفرة الشحن",
    warrantyBadge: "ضمان 24 شهر",
    authenticityBadge: "خشب طبيعي 100%",
    freeReturnBadge: "إمكانية المعاينة قبل الدفع"
  },
  fr: {
    dir: "ltr",
    appName: "SUKNA Store",
    tagline: "Le Prestige du Mobilier Algérien Contemporain",
    home: "Accueil",
    products: "Produits",
    categories: "Catégories",
    about: "À Propos",
    contact: "Contact",
    allProducts: "Tous les Produits",
    featuredProducts: "Sélection Premium",
    bestSellers: "Meilleures Ventes",
    newArrivals: "Nouveautés",
    searchPlaceholder: "Recherchez le mobilier de vos rêves...",
    filterByCategory: "Filtrer par Catégorie",
    filterByPrice: "Filtrer par Prix",
    priceRange: "Tranche de Prix",
    sortBy: "Trier par",
    sortDefault: "Par défaut",
    sortPriceLowHigh: "Prix : du moins cher au plus cher",
    sortPriceHighLow: "Prix : du plus cher au moins cher",
    wishlist: "Favoris",
    orderNow: "Commander Directement",
    codOnly: "Paiement à la Livraison Uniquement (COD)",
    codDescription: "Payez en toute sécurité en espèces après vérification de votre colis à la livraison.",
    shippingInfo: "Informations de Livraison",
    shippingPolicy: "Livraison rapide et sécurisée sur les 58 Wilayas d'Algérie avec emballage renforcé.",
    productDetails: "Détails du Produit",
    specifications: "Spécifications Techniques",
    sku: "Référence SKU",
    material: "Matériau",
    dimensions: "Dimensions",
    weight: "Poids",
    variants: "Variantes Disponibles",
    color: "Couleur",
    size: "Taille",
    materialLabel: "Matière",
    quantity: "Quantité",
    relatedProducts: "Vous Aimerez Aussi",
    reviews: "Avis Clients",
    addReview: "Ajouter un Avis",
    writeReview: "Écrivez votre avis ici...",
    submitReview: "Publier l'Avis",
    yourName: "Nom Complet",
    rating: "Note",
    orderCheckout: "Confirmation de Commande Rapide",
    fillForm: "Veuillez remplir le formulaire ci-dessous pour valider votre commande sans carte bancaire",
    fullNameLabel: "Nom & Prénom Complet",
    phoneLabel: "Numéro de Téléphone (Essentiel)",
    wilayaLabel: "Wilaya",
    communeLabel: "Commune",
    addressLabel: "Adresse Complète de Livraison",
    notesLabel: "Notes de Commande (Ex: horaire de livraison)",
    orderSummary: "Résumé de la Commande",
    productName: "Nom de l'Article",
    price: "Prix Unitaire",
    shippingCost: "Frais de Port",
    totalAmount: "Montant Total à Payer",
    placeOrderBtn: "Valider ma Commande (Paiement Cash)",
    successTitle: "Votre commande est enregistrée !",
    successDesc: "Merci pour votre confiance. Notre service client vous contactera par téléphone d'ici quelques heures pour planifier la livraison.",
    orderNo: "N° de Commande",
    estimatedDelivery: "Livraison Estimée",
    faqTitle: "Questions Fréquentes (FAQ)",
    contactTitle: "Contactez-nous",
    contactDesc: "Notre équipe est disponible 7j/7 pour vous accompagner dans vos achats de luxe.",
    termsTitle: "Conditions Générales",
    privacyTitle: "Confidentialité",
    adminDashboardBtn: "Tableau de Bord",
    allWilayas: "Livraison disponible sur les 58 Wilayas d'Algérie",
    warrantyBadge: "Garantie 24 Mois",
    authenticityBadge: "Bois Naturel 100%",
    freeReturnBadge: "Vérification Avant Paiement"
  }
};

// State Managers with localStorage fallback
export function getSavedProducts(): Product[] {
  const data = localStorage.getItem("sukna_products");
  if (!data) {
    localStorage.setItem("sukna_products", JSON.stringify(INITIAL_PRODUCTS));
    return INITIAL_PRODUCTS;
  }
  return JSON.parse(data);
}

export function saveProducts(products: Product[]) {
  localStorage.setItem("sukna_products", JSON.stringify(products));
}

export function getSavedReviews(): Review[] {
  const data = localStorage.getItem("sukna_reviews");
  if (!data) {
    localStorage.setItem("sukna_reviews", JSON.stringify(INITIAL_REVIEWS));
    return INITIAL_REVIEWS;
  }
  return JSON.parse(data);
}

export function saveReviews(reviews: Review[]) {
  localStorage.setItem("sukna_reviews", JSON.stringify(reviews));
}

export function getSavedOrders(): Order[] {
  const data = localStorage.getItem("sukna_orders");
  if (!data) {
    // Initial seeded orders for representation
    const seededOrders: Order[] = [
      {
        id: "ord-8714",
        invoiceNo: "INV-2026-8714",
        fullName: "محمد بن علي",
        phone: "0661223344",
        wilayaId: 16,
        wilayaName: "Algiers",
        commune: "Hydra",
        address: "12 Rue des Glycines, Hydra",
        notes: "Veuillez appeler 30 minutes avant de livrer s'il vous plaît.",
        productId: "prod-1",
        productName: "طقم أريكة فيلفيت ملكي",
        productImage: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=1000",
        quantity: 1,
        variantColor: "Emerald Green",
        variantSize: "Standard 7-Seater",
        variantMaterial: "Premium Royal Velour",
        shippingType: "home",
        shippingCost: 350,
        subtotal: 219000,
        total: 219350,
        discount: 0,
        status: "confirmed",
        createdAt: "2026-06-28T14:35:00Z"
      },
      {
        id: "ord-4251",
        invoiceNo: "INV-2026-4251",
        fullName: "Yasmine Belkacem",
        phone: "0770556677",
        wilayaId: 31,
        wilayaName: "Oran",
        commune: "Bir El Djir",
        address: "Résidence El Bahia, Bloc B",
        productId: "prod-6",
        productName: "كرسي مخملي منفرد - تاسيلي",
        productImage: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&q=80&w=1000",
        quantity: 2,
        variantColor: "Sahara Beige",
        variantSize: "Standard Lounge Size",
        variantMaterial: "Velour Velvet",
        shippingType: "home",
        shippingCost: 550,
        subtotal: 124000,
        total: 124550,
        discount: 0,
        status: "pending",
        createdAt: "2026-06-29T10:12:00Z"
      }
    ];
    localStorage.setItem("sukna_orders", JSON.stringify(seededOrders));
    return seededOrders;
  }
  return JSON.parse(data);
}

export function saveOrders(orders: Order[]) {
  localStorage.setItem("sukna_orders", JSON.stringify(orders));
}

export function getSavedCoupons(): Coupon[] {
  const data = localStorage.getItem("sukna_coupons");
  if (!data) {
    localStorage.setItem("sukna_coupons", JSON.stringify(INITIAL_COUPONS));
    return INITIAL_COUPONS;
  }
  return JSON.parse(data);
}

export function saveCoupons(coupons: Coupon[]) {
  localStorage.setItem("sukna_coupons", JSON.stringify(coupons));
}
