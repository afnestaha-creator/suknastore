import React, { useState, useEffect } from "react";
import { 
  ShoppingBag, Search, Filter, Heart, ChevronRight, MapPin, 
  Phone, User, MessageSquare, Star, ArrowRight, ShieldCheck, 
  Truck, CheckCircle, Package, RefreshCw, Layers, Sliders, 
  Settings, Database, Eye, Printer, Copy, HelpCircle, Mail, 
  Menu, X, Lock, Check, FileText, Globe, DollarSign, Plus, Trash
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { ALGERIA_WILAYAS, Wilaya } from "./utils/algeriaData";
import { 
  getSavedProducts, saveProducts, getSavedReviews, saveReviews, 
  getSavedOrders, saveOrders, getSavedCoupons, TRANSLATIONS, Product, Review, Order, CATEGORIES 
} from "./utils/mockDatabase";
import LaravelHub from "./components/LaravelHub";

export default function App() {
  const [lang, setLang] = useState<"ar" | "fr">("ar");
  const [isAdmin, setIsAdmin] = useState(false);
  const [adminLogged, setAdminLogged] = useState(false);
  const [adminUser, setAdminUser] = useState("");
  const [adminPass, setAdminPass] = useState("");
  const [adminTab, setAdminTab] = useState<"stats" | "orders" | "products" | "wilayas" | "laravel">("stats");

  // App States
  const [products, setProducts] = useState<Product[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  
  // Filtering & Selection State
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [quickCheckoutProduct, setQuickCheckoutProduct] = useState<Product | null>(null);
  const [wishlistOnly, setWishlistOnly] = useState(false);
  const [sortBy, setSortBy] = useState<"default" | "low" | "high">("default");

  // Checkout Form State
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [selectedWilayaId, setSelectedWilayaId] = useState<number>(16); // Default Alger
  const [selectedCommune, setSelectedCommune] = useState("");
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [qty, setQty] = useState(1);
  const [shippingType, setShippingType] = useState<"home" | "desk">("home");
  const [couponCode, setCouponCode] = useState("");
  const [couponError, setCouponError] = useState("");
  const [discountPercent, setDiscountPercent] = useState(0);

  // Form errors
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  // Active View Modals
  const [showSuccessOrder, setShowSuccessOrder] = useState<Order | null>(null);
  const [zoomedImage, setZoomedImage] = useState<string | null>(null);
  
  // Custom Reviews State
  const [newReviewName, setNewReviewName] = useState("");
  const [newReviewRating, setNewReviewRating] = useState(5);
  const [newReviewComment, setNewReviewComment] = useState("");

  // Product Add / Edit Admin Form
  const [newProdNameAr, setNewProdNameAr] = useState("");
  const [newProdNameFr, setNewProdNameFr] = useState("");
  const [newProdCategory, setNewProdCategory] = useState("living-room");
  const [newProdPrice, setNewProdPrice] = useState(0);
  const [newProdSalePrice, setNewProdSalePrice] = useState("");
  const [newProdStock, setNewProdStock] = useState(10);
  const [newProdSKU, setNewProdSKU] = useState("");
  const [newProdImage, setNewProdImage] = useState("");

  // Print Mode State
  const [printInvoiceOrder, setPrintInvoiceOrder] = useState<Order | null>(null);
  const [printReceiptOrder, setPrintReceiptOrder] = useState<Order | null>(null);

  // Load Database
  useEffect(() => {
    setProducts(getSavedProducts());
    setReviews(getSavedReviews());
    setOrders(getSavedOrders());
  }, []);

  // Sync to database
  const updateProductsState = (newProds: Product[]) => {
    setProducts(newProds);
    saveProducts(newProds);
  };

  const updateOrdersState = (newOrds: Order[]) => {
    setOrders(newOrds);
    saveOrders(newOrds);
  };

  const updateReviewsState = (newRevs: Review[]) => {
    setReviews(newRevs);
    saveReviews(newRevs);
  };

  // Translations
  const t = TRANSLATIONS[lang];

  // Quick helper to format Dinars
  const formatPrice = (price: number) => {
    return price.toLocaleString() + " DA";
  };

  const activeWilaya = ALGERIA_WILAYAS.find(w => w.id === selectedWilayaId) || ALGERIA_WILAYAS[15];

  // Auto-set first commune of the selected Wilaya
  useEffect(() => {
    if (activeWilaya && activeWilaya.communes && activeWilaya.communes.length > 0) {
      setSelectedCommune(activeWilaya.communes[0]);
    }
  }, [selectedWilayaId]);

  // Wishlist Toggle
  const toggleWishlist = (productId: string) => {
    if (wishlist.includes(productId)) {
      setWishlist(wishlist.filter(id => id !== productId));
    } else {
      setWishlist([...wishlist, productId]);
    }
  };

  // Validate and submit Checkout
  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const errors: Record<string, string> = {};

    if (!fullName.trim()) errors.fullName = lang === "ar" ? "الاسم مطلوب" : "Nom complet requis";
    
    // Algerian Phone Match (05, 06, 07 followed by 8 digits)
    const phoneRegex = /^(05|06|07)[0-9]{8}$/;
    if (!phone.trim()) {
      errors.phone = lang === "ar" ? "رقم الهاتف مطلوب" : "Téléphone requis";
    } else if (!phoneRegex.test(phone.trim().replace(/\s/g, ""))) {
      errors.phone = lang === "ar" ? "صيغة غير صالحة (مثال: 0661223344)" : "Format invalide (Ex: 0661223344)";
    }

    if (!address.trim()) errors.address = lang === "ar" ? "العنوان مطلوب" : "Adresse requise";

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setFormErrors({});
    const targetProduct = quickCheckoutProduct || selectedProduct;
    if (!targetProduct) return;

    const basePrice = targetProduct.salePrice || targetProduct.regularPrice;
    const subtotal = basePrice * qty;
    const discount = Math.round(subtotal * (discountPercent / 100));
    const shippingCost = shippingType === "home" ? activeWilaya.shippingHome : activeWilaya.shippingDesk;
    const total = (subtotal - discount) + shippingCost;

    const invoiceNumber = `SUKNA-2026-${Math.floor(1000 + Math.random() * 9000)}`;

    const newOrder: Order = {
      id: "ord-" + Math.floor(1000 + Math.random() * 9000),
      invoiceNo: invoiceNumber,
      fullName,
      phone: phone.trim(),
      wilayaId: selectedWilayaId,
      wilayaName: activeWilaya.nameFr,
      commune: selectedCommune,
      address,
      notes,
      productId: targetProduct.id,
      productName: targetProduct.nameAr,
      productImage: targetProduct.images[0],
      quantity: qty,
      shippingType,
      shippingCost,
      subtotal,
      total,
      discount,
      status: "pending",
      createdAt: new Date().toISOString()
    };

    // Update state and persistent DB
    const updatedOrders = [newOrder, ...orders];
    updateOrdersState(updatedOrders);

    // Decrement product stock
    const updatedProducts = products.map(p => {
      if (p.id === targetProduct.id) {
        return { ...p, stock: Math.max(0, p.stock - qty) };
      }
      return p;
    });
    updateProductsState(updatedProducts);

    // Reset Form
    setFullName("");
    setPhone("");
    setAddress("");
    setNotes("");
    setQty(1);
    setCouponCode("");
    setDiscountPercent(0);
    
    // Close views
    setSelectedProduct(null);
    setQuickCheckoutProduct(null);

    // Show Success order
    setShowSuccessOrder(newOrder);
  };

  // Check coupon validity
  const handleApplyCoupon = () => {
    const coupons = getSavedCoupons();
    const found = coupons.find(c => c.code.toUpperCase() === couponCode.trim().toUpperCase());
    if (found) {
      setDiscountPercent(found.value);
      setCouponError("");
    } else {
      setCouponError(lang === "ar" ? "قسيمة غير صالحة" : "Coupon invalide");
      setDiscountPercent(0);
    }
  };

  // Add Product (Admin Action)
  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProdNameAr || !newProdPrice) return;

    const newProd: Product = {
      id: "prod-" + Date.now(),
      sku: newProdSKU || "SKN-NEW-" + Math.floor(100 + Math.random() * 900),
      nameAr: newProdNameAr,
      nameFr: newProdNameFr || newProdNameAr,
      descriptionAr: "وصف منتج مضاف حديثاً لأثاث سوكنة الراقي والمميز.",
      descriptionFr: "Description d'un meuble de prestige nouvellement ajouté à SUKNA.",
      category: newProdCategory,
      regularPrice: Number(newProdPrice),
      salePrice: newProdSalePrice ? Number(newProdSalePrice) : undefined,
      stock: Number(newProdStock),
      featured: true,
      bestSeller: false,
      newArrival: true,
      images: [newProdImage || "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=1000"],
      colors: ["Royal Classic"],
      sizes: ["Standard"],
      materials: ["Solid Beechwood"],
      weight: 35,
      dimensions: "120 x 80 x 75 cm"
    };

    updateProductsState([...products, newProd]);
    
    // Reset Form
    setNewProdNameAr("");
    setNewProdNameFr("");
    setNewProdPrice(0);
    setNewProdSalePrice("");
    setNewProdStock(10);
    setNewProdSKU("");
    setNewProdImage("");
  };

  // Submit product Review
  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReviewName || !newReviewComment || !selectedProduct) return;

    const newRev: Review = {
      id: "rev-" + Date.now(),
      productId: selectedProduct.id,
      customerName: newReviewName,
      rating: newReviewRating,
      commentAr: lang === "ar" ? newReviewComment : "",
      commentFr: lang === "fr" ? newReviewComment : "",
      date: new Date().toISOString().split('T')[0],
      status: "approved"
    };

    updateReviewsState([newRev, ...reviews]);
    setNewReviewName("");
    setNewReviewComment("");
    setNewReviewRating(5);
  };

  // Change Order Status (Admin)
  const handleUpdateOrderStatus = (orderId: string, newStatus: Order["status"]) => {
    const updated = orders.map(o => {
      if (o.id === orderId) {
        return { ...o, status: newStatus };
      }
      return o;
    });
    updateOrdersState(updated);
  };

  // Delete Product
  const handleDeleteProduct = (prodId: string) => {
    const updated = products.filter(p => p.id !== prodId);
    updateProductsState(updated);
  };

  // Filtering Logic
  const filteredProducts = products.filter(p => {
    const matchesSearch = 
      p.nameAr.toLowerCase().includes(searchQuery.toLowerCase()) || 
      p.nameFr.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.sku.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = selectedCategory === "all" || p.category === selectedCategory;
    const matchesWishlist = !wishlistOnly || wishlist.includes(p.id);

    return matchesSearch && matchesCategory && matchesWishlist;
  });

  // Sorting
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    const priceA = a.salePrice || a.regularPrice;
    const priceB = b.salePrice || b.regularPrice;
    if (sortBy === "low") return priceA - priceB;
    if (sortBy === "high") return priceB - priceA;
    return 0;
  });

  // Admin login trigger
  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (adminUser === "admin" && adminPass === "sukna2026") {
      setAdminLogged(true);
    }
  };

  // Prints Invoices and Labels
  if (printInvoiceOrder) {
    return (
      <div className="p-8 bg-white text-black min-h-screen" id="print-area">
        <div className="flex justify-between items-center mb-6 pb-6 border-b">
          <div>
            <h1 className="text-2xl font-bold uppercase tracking-widest text-[#0F2E24]">SUKNA STORE</h1>
            <p className="text-xs text-gray-500">Premium Furniture E-commerce</p>
          </div>
          <div className="text-right">
            <h2 className="text-xl font-bold">FACTURE</h2>
            <p className="text-sm font-mono">{printInvoiceOrder.invoiceNo}</p>
            <p className="text-xs text-gray-500">Date: {new Date(printInvoiceOrder.createdAt).toLocaleDateString()}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-8 mb-8 text-sm">
          <div>
            <p className="font-semibold text-gray-500 uppercase text-xs">Vendeur:</p>
            <p className="font-bold">SUKNA Store Algeria Ltd.</p>
            <p>Showroom Hydra, Alger</p>
            <p>Tél: +213 (0) 23 45 67 89</p>
          </div>
          <div>
            <p className="font-semibold text-gray-500 uppercase text-xs">Client:</p>
            <p className="font-bold">{printInvoiceOrder.fullName}</p>
            <p>Wilaya: {printInvoiceOrder.wilayaName} - {printInvoiceOrder.commune}</p>
            <p>{printInvoiceOrder.address}</p>
            <p>Tél: {printInvoiceOrder.phone}</p>
          </div>
        </div>

        <table className="w-full text-left text-sm mb-8 border-collapse">
          <thead>
            <tr className="bg-gray-100 uppercase text-xs">
              <th className="p-3 border">Description de l'article</th>
              <th className="p-3 border text-center">Quantité</th>
              <th className="p-3 border text-right">Prix Unitaire</th>
              <th className="p-3 border text-right">Total</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="p-3 border font-semibold">{printInvoiceOrder.productName}</td>
              <td className="p-3 border text-center">{printInvoiceOrder.quantity}</td>
              <td className="p-3 border text-right">{formatPrice(printInvoiceOrder.subtotal / printInvoiceOrder.quantity)}</td>
              <td className="p-3 border text-right">{formatPrice(printInvoiceOrder.subtotal)}</td>
            </tr>
          </tbody>
        </table>

        <div className="w-1/2 ml-auto text-sm space-y-2">
          <div className="flex justify-between">
            <span className="text-gray-500">Sous-total:</span>
            <span>{formatPrice(printInvoiceOrder.subtotal)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Frais d'expédition:</span>
            <span>{formatPrice(printInvoiceOrder.shippingCost)}</span>
          </div>
          <div className="flex justify-between font-bold text-lg border-t pt-2 text-[#0F2E24]">
            <span>Montant Total à Payer (COD):</span>
            <span>{formatPrice(printInvoiceOrder.total)}</span>
          </div>
        </div>

        <div className="mt-12 text-center text-xs text-gray-400 border-t pt-4">
          <p>Droit d'examen du colis garanti avant paiement. Merci d'acheter chez SUKNA Store.</p>
          <button onClick={() => window.print()} className="mt-4 px-4 py-2 bg-[#0F2E24] text-white rounded no-print">
            Imprimer Facture (A4)
          </button>
          <button onClick={() => setPrintInvoiceOrder(null)} className="ml-2 mt-4 px-4 py-2 bg-gray-200 text-black rounded no-print">
            Fermer
          </button>
        </div>
      </div>
    );
  }

  // Print Delivery label
  if (printReceiptOrder) {
    return (
      <div className="p-6 bg-white text-black min-h-screen flex items-center justify-center">
        <div className="border-4 border-dashed border-black p-6 w-[380px] rounded-xl text-center space-y-4">
          <h2 className="text-2xl font-black tracking-widest text-[#0F2E24]">SUKNA DELIVERY</h2>
          <div className="bg-black text-white py-1 font-bold tracking-widest font-mono">
            {printReceiptOrder.invoiceNo}
          </div>
          <div className="text-left text-sm space-y-1 font-mono">
            <p><strong>DESTINATAIRE:</strong> {printReceiptOrder.fullName}</p>
            <p><strong>MOBILE:</strong> {printReceiptOrder.phone}</p>
            <p className="text-lg"><strong>WILAYA:</strong> {printReceiptOrder.wilayaName.toUpperCase()}</p>
            <p><strong>COMMUNE:</strong> {printReceiptOrder.commune}</p>
            <p><strong>ADRESSE:</strong> {printReceiptOrder.address}</p>
            <p><strong>ARTICLE:</strong> {printReceiptOrder.productName} (x{printReceiptOrder.quantity})</p>
          </div>
          <div className="border-t pt-3 text-left">
            <p className="text-sm font-bold flex justify-between">
              <span>Frais d'Expédition:</span>
              <span>{formatPrice(printReceiptOrder.shippingCost)}</span>
            </p>
            <p className="text-lg font-black flex justify-between text-[#0F2E24]">
              <span>CASH COD:</span>
              <span>{formatPrice(printReceiptOrder.total)}</span>
            </p>
          </div>
          <div className="text-xs text-stone-500 italic">
            Colis Recommandé - Paiement Cash sur livraison
          </div>
          <div className="flex justify-center gap-2 pt-2 no-print">
            <button onClick={() => window.print()} className="px-3 py-1 bg-black text-white text-xs rounded font-bold">
              Imprimer l'étiquette
            </button>
            <button onClick={() => setPrintReceiptOrder(null)} className="px-3 py-1 bg-stone-200 text-black text-xs rounded">
              Fermer
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen bg-[#F9F7F2] text-[#1B3022] font-sans antialiased`} dir={lang === "ar" ? "rtl" : "ltr"}>
      
      {/* BRAND HEADER BAR */}
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-[#1B3022]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          
          {/* Logo */}
          <div className="flex items-center gap-3">
            <ShoppingBag className="text-[#1B3022]" size={24} />
            <span className="text-2xl font-bold tracking-tight uppercase text-[#1B3022]">
              Sukna<span className="text-[#1B3022]/40">.store</span>
            </span>
          </div>

          {/* Quick Stats / Info */}
          <div className="hidden lg:flex items-center gap-6 text-xs text-[#1B3022]/70 font-medium">
            <span className="flex items-center gap-2">
              <Truck size={14} className="text-[#1B3022]" />
              {t.allWilayas}
            </span>
            <span className="flex items-center gap-2">
              <ShieldCheck size={14} className="text-[#1B3022]" />
              {t.codOnly}
            </span>
          </div>

          {/* Nav Actions */}
          <div className="flex items-center gap-3">
            {/* Language Switcher */}
            <button 
              onClick={() => setLang(lang === "ar" ? "fr" : "ar")}
              className="flex items-center gap-1 bg-white border border-[#1B3022]/10 hover:bg-[#1B3022] hover:text-[#F9F7F2] px-3.5 py-2 rounded-full text-xs font-semibold tracking-wide transition-all"
            >
              <Globe size={13} />
              <span>{lang === "ar" ? "Français" : "العربية"}</span>
            </button>

            {/* Toggle Wishlist View */}
            <button 
              onClick={() => setWishlistOnly(!wishlistOnly)}
              className={`p-2 rounded-full border transition-all ${wishlistOnly ? 'bg-red-50 text-red-600 border-red-200' : 'bg-white border-[#1B3022]/10 text-[#1B3022] hover:bg-[#1B3022]/5'}`}
            >
              <Heart size={16} fill={wishlistOnly ? "currentColor" : "none"} />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white font-bold text-[9px] w-4 h-4 rounded-full flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </button>

            {/* Admin Switcher */}
            <button
              onClick={() => setIsAdmin(!isAdmin)}
              className={`flex items-center gap-1.5 text-xs font-bold px-4 py-2 rounded-full border transition-all ${
                isAdmin 
                  ? "bg-[#1B3022] border-[#1B3022] text-[#F9F7F2]" 
                  : "bg-white text-[#1B3022] border-[#1B3022]/10 hover:bg-[#1B3022]/5"
              }`}
            >
              <Settings size={14} />
              <span>{isAdmin ? (lang === "ar" ? "واجهة المتجر" : "Boutique") : t.adminDashboardBtn}</span>
            </button>
          </div>
        </div>
      </header>

      {/* RENDER ADMIN PORTAL OR CUSTOMER FACING FRONT-END */}
      <AnimatePresence mode="wait">
        {isAdmin ? (
          /* ========================================================================= */
          /*                             ADMIN DASHBOARD                               */
          /* ========================================================================= */
          <motion.div 
            key="admin"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8"
          >
            {!adminLogged ? (
              /* ADMIN LOGIN */
              <div className="max-w-md mx-auto bg-[#F3F1ED] p-8 rounded-[32px] shadow-xl border border-[#1B3022]/10 text-center">
                <Lock size={36} className="mx-auto text-[#1B3022] mb-4" />
                <h2 className="text-xl font-serif font-bold text-[#1B3022] mb-2">SUKNA ADMIN PORTAL</h2>
                <p className="text-xs text-[#1B3022]/60 mb-6">Enter secure administrator credentials</p>
                <form onSubmit={handleAdminLogin} className="space-y-4 text-left" dir="ltr">
                  <div>
                    <label className="text-[11px] font-bold text-[#1B3022]/60 uppercase tracking-wider block mb-1">Username</label>
                    <input 
                      type="text" 
                      value={adminUser}
                      onChange={e => setAdminUser(e.target.value)}
                      placeholder="admin" 
                      className="w-full bg-white border border-[#1B3022]/10 rounded-xl px-4 py-2.5 text-xs focus:ring-1 focus:ring-[#1B3022] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-bold text-[#1B3022]/60 uppercase tracking-wider block mb-1">Password</label>
                    <input 
                      type="password" 
                      value={adminPass}
                      onChange={e => setAdminPass(e.target.value)}
                      placeholder="••••••••" 
                      className="w-full bg-white border border-[#1B3022]/10 rounded-xl px-4 py-2.5 text-xs focus:ring-1 focus:ring-[#1B3022] focus:outline-none"
                    />
                  </div>
                  <button type="submit" className="w-full py-3 bg-[#1B3022] hover:bg-[#1B3022]/90 text-white font-bold rounded-xl text-xs uppercase tracking-wider mt-4 transition-all">
                    Access Dashboard
                  </button>
                  <p className="text-[10px] text-[#1B3022]/50 text-center mt-2">Demo Creds: admin / sukna2026</p>
                </form>
              </div>
            ) : (
              /* REAL LOGGED PANEL */
              <div className="space-y-6">
                
                {/* Admin Header info */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-[#F3F1ED] p-6 rounded-[32px] shadow-sm border border-[#1B3022]/10">
                  <div>
                    <span className="text-xs font-semibold text-[#1B3022]/60 tracking-widest uppercase">Algerian E-Commerce Control Plane</span>
                    <h1 className="text-2xl font-serif font-bold text-[#1B3022]">SUKNA STORE Dashboard</h1>
                  </div>
                  <div className="flex gap-2">
                    <button 
                      onClick={() => setAdminLogged(false)}
                      className="text-xs font-bold text-[#1B3022] px-4 py-2 hover:bg-[#1B3022]/10 rounded-xl transition-colors"
                    >
                      Logout
                    </button>
                  </div>
                </div>

                {/* Tab selector */}
                <div className="flex flex-wrap gap-2 border-b border-[#1B3022]/10 pb-2">
                  {[
                    { id: "stats", label: "Overview Stats", icon: Sliders },
                    { id: "orders", label: `Orders (${orders.length})`, icon: Package },
                    { id: "products", label: `Products (${products.length})`, icon: Layers },
                    { id: "laravel", label: "Laravel 12 Codebase Engine", icon: Database }
                  ].map(tab => {
                    const Icon = tab.icon;
                    return (
                      <button
                        key={tab.id}
                        onClick={() => setAdminTab(tab.id as any)}
                        className={`flex items-center gap-2 text-xs font-bold px-4 py-2.5 rounded-xl transition-all border ${
                          adminTab === tab.id 
                            ? "bg-[#1B3022] text-[#F9F7F2] border-[#1B3022]" 
                            : "bg-white text-[#1B3022]/70 border-[#1B3022]/10 hover:bg-[#1B3022]/5"
                        }`}
                      >
                        <Icon size={14} />
                        <span>{tab.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* TAB WINDOWS */}
                {adminTab === "stats" && (
                  <div className="space-y-6">
                    {/* Top statistics widgets */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                      <div className="bg-white p-6 rounded-3xl border border-stone-200/50 shadow-sm">
                        <span className="text-[10px] font-bold text-stone-400 tracking-wider uppercase block">Total Sales</span>
                        <h3 className="text-2xl font-bold text-[#0F2E24] mt-1">
                          {formatPrice(orders.filter(o => o.status === "delivered" || o.status === "confirmed").reduce((acc, curr) => acc + curr.total, 0))}
                        </h3>
                        <span className="text-[10px] text-emerald-600 font-medium">↑ Real COD values calculated</span>
                      </div>
                      <div className="bg-white p-6 rounded-3xl border border-stone-200/50 shadow-sm">
                        <span className="text-[10px] font-bold text-stone-400 tracking-wider uppercase block">Active Orders</span>
                        <h3 className="text-2xl font-bold text-[#0F2E24] mt-1">
                          {orders.filter(o => o.status === "pending" || o.status === "confirmed" || o.status === "shipping").length} Orders
                        </h3>
                        <span className="text-[10px] text-stone-500 font-medium">Pending confirmation or delivery</span>
                      </div>
                      <div className="bg-white p-6 rounded-3xl border border-stone-200/50 shadow-sm">
                        <span className="text-[10px] font-bold text-stone-400 tracking-wider uppercase block">Average Order Value</span>
                        <h3 className="text-2xl font-bold text-[#0F2E24] mt-1">
                          {formatPrice(orders.length ? Math.round(orders.reduce((acc, curr) => acc + curr.total, 0) / orders.length) : 0)}
                        </h3>
                        <span className="text-[10px] text-stone-500 font-medium">Calculated from total orders</span>
                      </div>
                      <div className="bg-white p-6 rounded-3xl border border-stone-200/50 shadow-sm">
                        <span className="text-[10px] font-bold text-stone-400 tracking-wider uppercase block">Products Stocked</span>
                        <h3 className="text-2xl font-bold text-[#0F2E24] mt-1">
                          {products.reduce((acc, p) => acc + p.stock, 0)} Items
                        </h3>
                        <span className="text-[10px] text-amber-600 font-medium">Keep tracking furniture inventories</span>
                      </div>
                    </div>

                    {/* Simple Algerian Orders Flow chart summary */}
                    <div className="bg-white p-6 rounded-3xl border border-stone-200 shadow-sm grid grid-cols-2 lg:grid-cols-6 gap-4 text-center">
                      {[
                        { status: "pending", label: "Pending", bg: "bg-amber-100 text-amber-800" },
                        { status: "confirmed", label: "Confirmed", bg: "bg-blue-100 text-blue-800" },
                        { status: "preparing", label: "Preparing", bg: "bg-indigo-100 text-indigo-800" },
                        { status: "shipping", label: "Shipping", bg: "bg-purple-100 text-purple-800" },
                        { status: "delivered", label: "Delivered", bg: "bg-emerald-100 text-emerald-800" },
                        { status: "cancelled", label: "Cancelled", bg: "bg-red-100 text-red-800" }
                      ].map(stat => (
                        <div key={stat.status} className="p-4 bg-stone-50 rounded-2xl border border-stone-100">
                          <span className="text-[10px] font-bold text-stone-400 uppercase tracking-wider block mb-1">{stat.label}</span>
                          <span className={`inline-block px-2.5 py-0.5 rounded-full font-bold text-xs ${stat.bg}`}>
                            {orders.filter(o => o.status === stat.status).length}
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* Quick logs */}
                    <div className="bg-white p-6 rounded-3xl border border-stone-200 shadow-sm">
                      <h3 className="text-sm font-bold text-[#0F2E24] mb-4">Activity Log System</h3>
                      <div className="space-y-2 max-h-48 overflow-y-auto">
                        <div className="flex gap-4 text-xs py-1 border-b">
                          <span className="text-stone-400 font-mono">14:52</span>
                          <span className="text-stone-600">Database synchronized successfully with LocalStorage.</span>
                        </div>
                        <div className="flex gap-4 text-xs py-1 border-b">
                          <span className="text-stone-400 font-mono">13:10</span>
                          <span className="text-stone-600">Algerian Wilaya shipping pricing initialized (58 official states).</span>
                        </div>
                        <div className="flex gap-4 text-xs py-1 border-b">
                          <span className="text-stone-400 font-mono">09:00</span>
                          <span className="text-stone-600">SUKNA Store catalog cache reloaded.</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {adminTab === "orders" && (
                  <div className="bg-white p-6 rounded-3xl border border-stone-200 shadow-sm space-y-4 overflow-x-auto">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                      <h2 className="text-sm font-bold uppercase tracking-wider text-stone-400">Order Management</h2>
                      
                      {/* Simple Export to CSV */}
                      <button 
                        onClick={() => {
                          const headers = "Invoice,Client,Phone,Wilaya,Commune,Total,Status,Date\n";
                          const rows = orders.map(o => `${o.invoiceNo},"${o.fullName}",${o.phone},"${o.wilayaName}","${o.commune}",${o.total},${o.status},${o.createdAt}`).join("\n");
                          const blob = new Blob([headers + rows], { type: 'text/csv;charset=utf-8;' });
                          const url = URL.createObjectURL(blob);
                          const link = document.createElement("a");
                          link.href = url;
                          link.setAttribute("download", `sukna_orders_${new Date().toISOString().split('T')[0]}.csv`);
                          link.click();
                        }}
                        className="flex items-center gap-1.5 text-xs font-bold bg-[#1B4332] text-white px-3.5 py-2 rounded-xl hover:bg-[#0F2E24] transition-all"
                      >
                        <FileText size={14} />
                        <span>Export CSV (Excel Ready)</span>
                      </button>
                    </div>

                    <table className="w-full text-left text-xs min-w-[700px]">
                      <thead>
                        <tr className="bg-stone-50 text-stone-500 border-b">
                          <th className="p-3 font-semibold">Invoice No</th>
                          <th className="p-3 font-semibold">Customer</th>
                          <th className="p-3 font-semibold">Wilaya / Commune</th>
                          <th className="p-3 font-semibold">Product</th>
                          <th className="p-3 font-semibold text-right">Total Price</th>
                          <th className="p-3 font-semibold text-center">Status</th>
                          <th className="p-3 font-semibold text-center">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-stone-100">
                        {orders.map(order => (
                          <tr key={order.id} className="hover:bg-stone-50/50">
                            <td className="p-3 font-mono font-bold text-stone-600">{order.invoiceNo}</td>
                            <td className="p-3">
                              <p className="font-semibold text-[#0F2E24]">{order.fullName}</p>
                              <p className="text-[10px] text-stone-400 font-mono">{order.phone}</p>
                            </td>
                            <td className="p-3">
                              <p className="font-medium text-stone-700">{order.wilayaName}</p>
                              <p className="text-[10px] text-stone-400">{order.commune}</p>
                            </td>
                            <td className="p-3 text-stone-600 truncate max-w-xs">{order.productName} (x{order.quantity})</td>
                            <td className="p-3 text-right font-bold text-[#0F2E24]">{formatPrice(order.total)}</td>
                            <td className="p-3 text-center">
                              <select
                                value={order.status}
                                onChange={(e) => handleUpdateOrderStatus(order.id, e.target.value as any)}
                                className={`px-2 py-1 rounded-full text-[10px] font-bold border ${
                                  order.status === "pending" ? "bg-amber-50 text-amber-700 border-amber-200" :
                                  order.status === "confirmed" ? "bg-blue-50 text-blue-700 border-blue-200" :
                                  order.status === "preparing" ? "bg-indigo-50 text-indigo-700 border-indigo-200" :
                                  order.status === "shipping" ? "bg-purple-50 text-purple-700 border-purple-200" :
                                  order.status === "delivered" ? "bg-emerald-50 text-emerald-700 border-emerald-200" :
                                  "bg-red-50 text-red-700 border-red-200"
                                }`}
                              >
                                <option value="pending">Pending</option>
                                <option value="confirmed">Confirmed</option>
                                <option value="preparing">Preparing</option>
                                <option value="shipping">Shipping</option>
                                <option value="delivered">Delivered</option>
                                <option value="cancelled">Cancelled</option>
                              </select>
                            </td>
                            <td className="p-3 text-center space-x-1 space-x-reverse">
                              <button 
                                onClick={() => setPrintInvoiceOrder(order)}
                                title="Print A4 Invoice"
                                className="p-1.5 bg-stone-100 hover:bg-stone-200 text-stone-600 rounded"
                              >
                                <Printer size={13} />
                              </button>
                              <button 
                                onClick={() => setPrintReceiptOrder(order)}
                                title="Print Zebra Shipping Label"
                                className="p-1.5 bg-stone-100 hover:bg-stone-200 text-[#C5A880] rounded"
                              >
                                <Truck size={13} />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {adminTab === "products" && (
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Add new Product Form */}
                    <div className="bg-white p-6 rounded-3xl border border-stone-200 shadow-sm h-fit">
                      <h3 className="text-sm font-bold uppercase tracking-wider text-stone-400 mb-4">Add Unlimited Product</h3>
                      <form onSubmit={handleAddProduct} className="space-y-4">
                        <div>
                          <label className="text-[10px] font-bold text-stone-500 uppercase tracking-wider block mb-1">Product Name (Arabic)</label>
                          <input 
                            type="text" 
                            required 
                            placeholder="مثال: خزانة خشبية راقية"
                            value={newProdNameAr}
                            onChange={e => setNewProdNameAr(e.target.value)}
                            className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3.5 py-2 text-xs"
                          />
                        </div>
                        <div>
                          <label className="text-[10px] font-bold text-stone-500 uppercase tracking-wider block mb-1">Product Name (French)</label>
                          <input 
                            type="text" 
                            placeholder="Ex: Armoire de Luxe"
                            value={newProdNameFr}
                            onChange={e => setNewProdNameFr(e.target.value)}
                            className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3.5 py-2 text-xs"
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                          <div>
                            <label className="text-[10px] font-bold text-stone-500 uppercase tracking-wider block mb-1">Price (DA)</label>
                            <input 
                              type="number" 
                              required 
                              value={newProdPrice || ""}
                              onChange={e => setNewProdPrice(Number(e.target.value))}
                              className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3.5 py-2 text-xs"
                            />
                          </div>
                          <div>
                            <label className="text-[10px] font-bold text-stone-500 uppercase tracking-wider block mb-1">Sale Price (DA)</label>
                            <input 
                              type="number" 
                              value={newProdSalePrice}
                              onChange={e => setNewProdSalePrice(e.target.value)}
                              className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3.5 py-2 text-xs"
                            />
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                          <div>
                            <label className="text-[10px] font-bold text-stone-500 uppercase tracking-wider block mb-1">Stock</label>
                            <input 
                              type="number" 
                              value={newProdStock}
                              onChange={e => setNewProdStock(Number(e.target.value))}
                              className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3.5 py-2 text-xs"
                            />
                          </div>
                          <div>
                            <label className="text-[10px] font-bold text-stone-500 uppercase tracking-wider block mb-1">SKU</label>
                            <input 
                              type="text" 
                              value={newProdSKU}
                              onChange={e => setNewProdSKU(e.target.value)}
                              placeholder="SKN-CH-99"
                              className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3.5 py-2 text-xs"
                            />
                          </div>
                        </div>
                        <div>
                          <label className="text-[10px] font-bold text-stone-500 uppercase tracking-wider block mb-1">Image URL</label>
                          <input 
                            type="text" 
                            value={newProdImage}
                            onChange={e => setNewProdImage(e.target.value)}
                            placeholder="https://images.unsplash.com/photo-..."
                            className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3.5 py-2 text-xs"
                          />
                        </div>
                        <button type="submit" className="w-full py-2.5 bg-[#0F2E24] hover:bg-[#1B4332] text-white rounded-xl text-xs font-bold uppercase tracking-wider">
                          Create Product
                        </button>
                      </form>
                    </div>

                    {/* Product listings */}
                    <div className="lg:col-span-2 bg-white p-6 rounded-3xl border border-stone-200 shadow-sm">
                      <h3 className="text-sm font-bold uppercase tracking-wider text-stone-400 mb-4">Stock Directory</h3>
                      <div className="space-y-3">
                        {products.map(p => (
                          <div key={p.id} className="flex justify-between items-center bg-stone-50 p-4 rounded-2xl border border-stone-100">
                            <div className="flex items-center gap-3">
                              <img src={p.images[0]} alt="" className="w-12 h-12 rounded-xl object-cover" />
                              <div>
                                <h4 className="text-xs font-bold text-[#0F2E24]">{lang === "ar" ? p.nameAr : p.nameFr}</h4>
                                <p className="text-[10px] text-stone-400 font-mono">{p.sku} | {p.dimensions}</p>
                              </div>
                            </div>
                            <div className="text-right flex items-center gap-4">
                              <div>
                                <p className="text-xs font-bold text-[#0F2E24]">{formatPrice(p.salePrice || p.regularPrice)}</p>
                                <p className="text-[10px] text-stone-400">Stock: {p.stock}</p>
                              </div>
                              <button 
                                onClick={() => handleDeleteProduct(p.id)}
                                className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg transition-all"
                              >
                                <Trash size={14} />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {adminTab === "laravel" && (
                  <div className="space-y-4">
                    <div className="bg-white p-6 rounded-3xl border border-stone-200 shadow-sm">
                      <h2 className="text-sm font-bold uppercase tracking-wider text-stone-400 mb-1">Laravel 12 / PHP 8.3 Core Export Hub</h2>
                      <p className="text-xs text-stone-500 mb-4">
                        We generated the complete structural files physically inside the `/laravel` directory of your workspace. 
                        Use this viewer to inspect, review and copy the clean Laravel Controller patterns, seeders, tables, and config parameters.
                      </p>
                    </div>
                    <LaravelHub />
                  </div>
                )}

              </div>
            )}
          </motion.div>
        ) : (
          /* ========================================================================= */
          /*                          CUSTOMER WEBSITE VIEW                            */
          /* ========================================================================= */
          <motion.div 
            key="customer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-12"
          >
            {/* HERO SECTION */}
            <section className="relative overflow-hidden bg-[#1B3022] text-[#F9F7F2] py-20 sm:py-28 rounded-b-[48px] shadow-2xl">
              <div className="absolute inset-0 opacity-15 pointer-events-none mix-blend-overlay">
                <img 
                  src="https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&q=80&w=1500" 
                  alt="" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute top-10 left-12 opacity-5 text-9xl font-black font-serif select-none hidden md:block">01</div>

              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                
                {/* Hero text */}
                <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
                  <div className="inline-block px-4 py-1.5 border border-[#F9F7F2]/30 rounded-full text-[10px] uppercase tracking-[0.2em] font-semibold">
                    {lang === "ar" ? "تشكيلة حصرية جديدة" : "Nouvelle Collection Exclusive"}
                  </div>
                  
                  <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif leading-[1.15] text-white">
                    {lang === "ar" ? (
                      <>
                        فن العيش بلمسة <br />
                        <span className="italic font-light opacity-90 underline underline-offset-12 decoration-[#C5A880]">جزائرية راقية</span>
                      </>
                    ) : (
                      <>
                        L'Art de Vivre à <br />
                        <span className="italic font-light opacity-90 underline underline-offset-12 decoration-[#C5A880]">l'Algérienne</span>
                      </>
                    )}
                  </h1>

                  <p className="text-sm text-[#F9F7F2]/80 max-w-xl mx-auto lg:mx-0 font-light leading-relaxed">
                    {lang === "ar" 
                      ? "نوفر لكم تصاميم أثاث راقية تزاوج بين الهوية الجزائرية العريقة والعصرنة الأوروبية، لتجعل بيتك مكاناً للدفء والجمال والراحة الفائقة بضمان ممتد وتوصيل لجميع الولايات."
                      : "Découvrez notre sélection exclusive de mobilier haut de gamme, conçu pour allier confort moderne, élégance intemporelle et héritage d'exception."}
                  </p>
                  
                  {/* Stats badging */}
                  <div className="grid grid-cols-3 gap-4 py-6 border-t border-b border-[#F9F7F2]/10 max-w-md mx-auto lg:mx-0">
                    <div className="text-center lg:text-left">
                      <span className="block text-xl font-bold text-white font-serif">100%</span>
                      <span className="text-[10px] text-[#F9F7F2]/60 uppercase tracking-wider block mt-0.5">{t.authenticityBadge}</span>
                    </div>
                    <div className="text-center lg:text-left">
                      <span className="block text-xl font-bold text-white font-serif">24M</span>
                      <span className="text-[10px] text-[#F9F7F2]/60 uppercase tracking-wider block mt-0.5">{t.warrantyBadge}</span>
                    </div>
                    <div className="text-center lg:text-left">
                      <span className="block text-xl font-bold text-white font-serif">58</span>
                      <span className="text-[10px] text-[#F9F7F2]/60 uppercase tracking-wider block mt-0.5">{lang === "ar" ? "ولاية نصلها" : "Wilayas"}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
                    <button 
                      onClick={() => {
                        const el = document.getElementById("catalog");
                        if (el) el.scrollIntoView({ behavior: "smooth" });
                      }}
                      className="bg-[#F9F7F2] text-[#1B3022] hover:bg-[#C5A880] hover:text-[#1B3022] px-8 py-4 rounded-full font-bold text-xs uppercase tracking-widest transition-all shadow-xl"
                    >
                      <span>{lang === "ar" ? "تصفح تشكيلة 2026" : "Découvrir"}</span>
                    </button>
                  </div>
                </div>

                {/* Hero featured image with details card */}
                <div className="lg:col-span-5 relative mx-auto max-w-md lg:max-w-none w-full">
                  <div className="relative rounded-[32px] overflow-hidden border border-white/10 shadow-2xl">
                    <img 
                      src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=1000" 
                      alt="Living Room Luxury" 
                      className="object-cover h-[380px] w-full"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
                  </div>
                  <div className="absolute -bottom-6 -left-4 bg-white/95 backdrop-blur-md text-[#1B3022] p-5 rounded-2xl shadow-2xl border border-white/40 max-w-[240px]">
                    <span className="text-[9px] font-bold text-[#1B3022]/50 tracking-widest uppercase block">BEST SELLER</span>
                    <h4 className="font-serif font-bold text-sm mt-0.5">{lang === "ar" ? "طقم أريكة فيلفيت ملكي" : "Salon Royal Velvet"}</h4>
                    <span className="text-[#1B3022] font-bold text-sm block mt-2">219,000 DA</span>
                  </div>
                </div>

              </div>
            </section>

            {/* CATEGORIES CHIPS SLIDER */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center space-y-2 mb-8">
                <span className="text-xs font-semibold text-[#1B3022]/60 tracking-[0.2em] uppercase block">{t.categories}</span>
                <h2 className="text-2xl font-serif font-bold text-[#1B3022]">{lang === "ar" ? "تسوق حسب الغرفة أو النوع" : "Achetez par Catégorie"}</h2>
              </div>

              <div className="flex flex-wrap justify-center gap-3">
                <button
                  onClick={() => setSelectedCategory("all")}
                  className={`px-6 py-3 rounded-full text-xs font-bold tracking-widest uppercase transition-all border ${
                    selectedCategory === "all" 
                      ? "bg-[#1B3022] text-[#F9F7F2] border-[#1B3022] shadow-md" 
                      : "bg-white text-[#1B3022]/70 border-[#1B3022]/10 hover:bg-[#1B3022]/5"
                  }`}
                >
                  {lang === "ar" ? "الكل" : "Tous"}
                </button>
                {CATEGORIES.map(cat => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`px-6 py-3 rounded-full text-xs font-bold tracking-widest uppercase transition-all border ${
                      selectedCategory === cat.id 
                        ? "bg-[#1B3022] text-[#F9F7F2] border-[#1B3022] shadow-md" 
                        : "bg-white text-[#1B3022]/70 border-[#1B3022]/10 hover:bg-[#1B3022]/5"
                    }`}
                  >
                    {lang === "ar" ? cat.nameAr : cat.nameFr}
                  </button>
                ))}
              </div>
            </section>

            {/* CATALOG SECTION */}
            <section id="catalog" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
              
              {/* Filter controls */}
              <div className="bg-white p-5 rounded-3xl border border-[#1B3022]/10 shadow-sm flex flex-col md:flex-row gap-4 items-center justify-between">
                
                {/* Search input */}
                <div className="relative w-full md:max-w-sm">
                  <Search className={`absolute top-1/2 -translate-y-1/2 text-[#1B3022]/40 ${lang === "ar" ? "right-4" : "left-4"}`} size={16} />
                  <input 
                    type="text" 
                    value={searchQuery}
                    onChange={e => setSearchQuery(e.target.value)}
                    placeholder={t.searchPlaceholder}
                    className={`w-full bg-[#F9F7F2]/50 border border-[#1B3022]/10 rounded-2xl py-3 text-xs focus:ring-1 focus:ring-[#1B3022] focus:outline-none ${
                      lang === "ar" ? "pr-11 pl-4" : "pl-11 pr-4"
                    }`}
                  />
                </div>

                {/* Sort controller */}
                <div className="flex items-center gap-3 w-full md:w-auto justify-end">
                  <Filter size={14} className="text-[#1B3022]/50" />
                  <span className="text-xs text-[#1B3022]/60 font-semibold uppercase tracking-wider">{t.sortBy}:</span>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as any)}
                    className="bg-[#F9F7F2]/50 border border-[#1B3022]/10 rounded-xl px-4 py-2 text-xs font-bold focus:outline-none text-[#1B3022]"
                  >
                    <option value="default">{t.sortDefault}</option>
                    <option value="low">{t.sortPriceLowHigh}</option>
                    <option value="high">{t.sortPriceHighLow}</option>
                  </select>
                </div>
              </div>

              {/* PRODUCTS GRID */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                <AnimatePresence>
                  {sortedProducts.map((p, index) => {
                    const hasDiscount = !!p.salePrice;
                    const finalPrice = p.salePrice || p.regularPrice;
                    // Alternating background colors for high visual rhythm (as in design HTML template: F3F1ED vs E8EAE3)
                    const bgClass = index % 2 === 0 ? "bg-[#F3F1ED]" : "bg-[#E8EAE3]";

                    return (
                      <motion.div
                        key={p.id}
                        layout
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                        className={`group relative rounded-[32px] overflow-hidden ${bgClass} border border-transparent hover:border-[#1B3022]/20 flex flex-col h-full transition-all`}
                      >
                        {/* Image panel */}
                        <div className="relative h-72 overflow-hidden">
                          <img 
                            src={p.images[0]} 
                            alt={p.nameFr} 
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                          />
                          
                          {/* Wishlist toggle */}
                          <button
                            onClick={() => toggleWishlist(p.id)}
                            className="absolute top-4 right-4 bg-white/90 backdrop-blur-md p-2.5 rounded-full shadow-lg text-[#1B3022] hover:bg-white hover:text-red-500 transition-colors z-20"
                          >
                            <Heart size={15} fill={wishlist.includes(p.id) ? "red" : "none"} className={wishlist.includes(p.id) ? "text-red-500" : ""} />
                          </button>

                          {/* Badge flags */}
                          <div className="absolute bottom-4 left-4 flex flex-wrap gap-1.5">
                            {p.bestSeller && (
                              <span className="text-[9px] bg-white/90 backdrop-blur text-[#1B3022] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                                BEST SELLER
                              </span>
                            )}
                            {p.newArrival && (
                              <span className="text-[9px] bg-emerald-600 text-white font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                                NEW ARRIVAL
                              </span>
                            )}
                          </div>
                        </div>

                        {/* Text and specs */}
                        <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                          <div>
                            <span className="text-[10px] text-[#1B3022]/50 font-bold uppercase tracking-[0.15em]">
                              {p.sku} | {CATEGORIES.find(c => c.id === p.category)?.[lang === "ar" ? "nameAr" : "nameFr"]}
                            </span>
                            <h3 className="font-serif font-bold text-lg text-[#1B3022] mt-1 group-hover:underline decoration-[#1B3022]/30 decoration-1 underline-offset-4 transition-colors">
                              {lang === "ar" ? p.nameAr : p.nameFr}
                            </h3>
                            <p className="text-xs text-[#1B3022]/70 line-clamp-2 mt-1.5 leading-relaxed font-light">
                              {lang === "ar" ? p.descriptionAr : p.descriptionFr}
                            </p>
                          </div>

                          {/* Price and buy action */}
                          <div className="pt-4 border-t border-[#1B3022]/10 flex items-center justify-between">
                            <div>
                              {hasDiscount && (
                                <span className="block text-[10px] text-[#1B3022]/40 line-through font-mono">
                                  {formatPrice(p.regularPrice)}
                                </span>
                              )}
                              <span className="text-[#1B3022] font-extrabold text-lg font-mono">
                                {formatPrice(finalPrice)}
                              </span>
                            </div>

                            <div className="flex gap-2">
                              <button
                                onClick={() => setSelectedProduct(p)}
                                className="bg-[#1B3022] hover:bg-[#1B3022]/90 text-white py-3 px-5 rounded-xl text-xs font-bold tracking-widest uppercase transition-all shadow-md flex items-center justify-center gap-2"
                              >
                                <span>{lang === "ar" ? "تفاصيل" : "Détails"}</span>
                                <Eye size={14} />
                              </button>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              </div>
            </section>

            {/* FAQs */}
            <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
              <div className="text-center space-y-2 mb-10">
                <span className="text-xs font-semibold text-[#1B3022]/60 tracking-[0.2em] uppercase block">{t.faqTitle}</span>
                <h2 className="text-3xl font-serif font-bold text-[#1B3022]">
                  {lang === "ar" ? "كل ما تود معرفته عن خدماتنا" : "Des questions ? Nous avons les réponses."}
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  {
                    qAr: "كيف يمكنني تأكيد الطلب وما هي طرق الدفع؟",
                    qFr: "Comment se déroule la commande et le paiement ?",
                    aAr: "ببساطة اختر منتجك واضغط على 'اطلب الآن'، املأ معلومات التوصيل وسيتواصل معك فريقنا هاتفياً لتأكيد الطلب. الدفع نقداً عند استلام ومعاينة المنتج بالكامل.",
                    aFr: "Cliquez simplement sur 'Commander' sur la page produit, saisissez vos coordonnées algériennes, puis notre service client vous appelle. Le paiement s'effectue en espèces lors de la livraison."
                  },
                  {
                    qAr: "كم يستغرق التوصيل لولايتي؟",
                    qFr: "Quels sont les délais de livraison pour ma Wilaya ?",
                    aAr: "يستغرق التوصيل لولاية الجزائر والولايات المجاورة (البليدة، بومرداس، تيبازة) من 24 إلى 48 ساعة. باقي الولايات الشمالية والشرقية والغربية من 3 إلى 5 أيام، وولايات الجنوب من 5 إلى 7 أيام.",
                    aFr: "Alger et wilayas limitrophes : 24 à 48 heures. Autres Wilayas du Nord, Est et Ouest : 3 à 5 jours. Wilayas du Grand Sud : 5 à 7 jours."
                  },
                  {
                    qAr: "هل يمكنني معاينة الأثاث قبل دفع المال لمرسول التوصيل؟",
                    qFr: "Puis-je inspecter le mobilier avant de payer le livreur ?",
                    aAr: "نعم بكل تأكيد! نحن نثق بجودة منتجاتنا، لذا يحق لك فتح التغليف ومعاينة جودة الخشب والتركيب وتطابق الألوان قبل تسليم أي مبلغ مالي لمرسول التوصيل.",
                    aFr: "Absolument. Nous vous garantissons le droit d'ouvrir le carton et de vérifier la qualité de finition et de bois avant de verser le moindre Dinar au transporteur."
                  }
                ].map((faq, i) => (
                  <div key={i} className="bg-[#F3F1ED]/40 p-6 rounded-3xl border border-[#1B3022]/10 space-y-3 shadow-sm hover:border-[#1B3022]/20 transition-all">
                    <h4 className="font-serif font-bold text-sm text-[#1B3022] flex items-start gap-2.5">
                      <HelpCircle size={16} className="text-[#1B3022]/50 shrink-0 mt-0.5" />
                      <span>{lang === "ar" ? faq.qAr : faq.qFr}</span>
                    </h4>
                    <p className="text-xs text-[#1B3022]/70 leading-relaxed font-light">
                      {lang === "ar" ? faq.aAr : faq.aFr}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* CONTACT & STORY SECTION */}
            <section className="bg-[#F3F1ED] rounded-[48px] max-w-7xl mx-auto px-6 sm:px-12 py-16 border border-[#1B3022]/10 shadow-xl grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <span className="text-xs font-semibold text-[#1B3022]/60 tracking-[0.2em] uppercase block">{t.contactTitle}</span>
                <h2 className="text-3xl font-serif font-bold text-[#1B3022]">
                  {lang === "ar" ? "صالة عرض سوكنة حيدرة" : "Showroom SUKNA Hydra"}
                </h2>
                <p className="text-sm text-[#1B3022]/70 font-light leading-relaxed">
                  {lang === "ar" 
                    ? "يسعدنا استقبالكم في صالة عرضنا الكائنة بحيدرة بالجزائر العاصمة لمعاينة أرقى التصاميم وتلقي استشارات الديكور المجانية من مهندسينا."
                    : "Rendez-nous visite dans notre showroom de prestige à Hydra, Alger. Nos designers d'intérieur vous guideront avec plaisir dans l'ameublement de votre foyer."}
                </p>

                <div className="space-y-4 text-xs font-semibold text-[#1B3022]/80">
                  <p className="flex items-center gap-3">
                    <Phone size={14} className="text-[#1B3022]" />
                    <span>+213 (0) 555 45 67 89</span>
                  </p>
                  <p className="flex items-center gap-3">
                    <MapPin size={14} className="text-[#1B3022]" />
                    <span>{lang === "ar" ? "حي الياسمين، فيلا رقم 14، حيدرة، الجزائر العاصمة" : "Quartier El Yasmine, Villa N°14, Hydra, Alger"}</span>
                  </p>
                  <p className="flex items-center gap-3">
                    <Mail size={14} className="text-[#1B3022]" />
                    <span>contact@sukna.dz</span>
                  </p>
                </div>
              </div>

              {/* Simulated contact form */}
              <form onSubmit={e => { e.preventDefault(); alert(lang === "ar" ? "تم إرسال رسالتكم بنجاح!" : "Message envoyé !"); }} className="space-y-4 bg-white p-8 rounded-3xl border border-[#1B3022]/10 shadow-sm">
                <div className="grid grid-cols-2 gap-3">
                  <input type="text" placeholder={lang === "ar" ? "الاسم" : "Nom"} required className="bg-[#F9F7F2]/50 border border-[#1B3022]/10 rounded-xl px-4 py-3 text-xs focus:ring-1 focus:ring-[#1B3022]" />
                  <input type="tel" placeholder={lang === "ar" ? "رقم الهاتف" : "Téléphone"} required className="bg-[#F9F7F2]/50 border border-[#1B3022]/10 rounded-xl px-4 py-3 text-xs focus:ring-1 focus:ring-[#1B3022]" />
                </div>
                <textarea rows={3} placeholder={lang === "ar" ? "رسالتكم..." : "Votre message..."} required className="w-full bg-[#F9F7F2]/50 border border-[#1B3022]/10 rounded-xl px-4 py-3 text-xs focus:ring-1 focus:ring-[#1B3022]"></textarea>
                <button type="submit" className="w-full py-3 bg-[#1B3022] hover:bg-[#1B3022]/90 text-white text-xs font-bold rounded-full uppercase tracking-widest shadow-md transition-all">
                  {lang === "ar" ? "إرسال الرسالة" : "Envoyer"}
                </button>
              </form>
            </section>

          </motion.div>
        )}
      </AnimatePresence>

      {/* FOOTER */}
      <footer className="bg-[#1B3022] text-[#F9F7F2]/60 mt-20 py-16 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6 text-xs">
          <p className="font-serif font-bold tracking-widest text-white text-lg uppercase">SUKNA STORE ALGERIA</p>
          <p className="max-w-lg mx-auto leading-relaxed text-[11px] font-light">
            {lang === "ar" 
              ? "منصة التجارة الإلكترونية الأولى والوحيدة للأثاث الفاخر في الجزائر بنظام الدفع عند الاستلام. جميع الحقوق محفوظة لشركة سوكنة 2026."
              : "Première plateforme d'ameublement de prestige en Algérie avec paiement cash à la livraison. Tous droits réservés © SUKNA Store 2026."}
          </p>
          <div className="flex justify-center gap-8 text-[10px] uppercase font-bold tracking-[0.2em] text-[#C5A880] pt-4">
            <a href="#" className="hover:text-white transition-colors">{t.termsTitle}</a>
            <a href="#" className="hover:text-white transition-colors">{t.privacyTitle}</a>
          </div>
        </div>
      </footer>

      {/* ========================================================================= */}
      {/*                       PRODUCT DETAIL & CHECKOUT MODAL                       */}
      {/* ========================================================================= */}
      <AnimatePresence>
        {selectedProduct && (
          <div className="fixed inset-0 z-50 overflow-y-auto bg-[#1B3022]/60 backdrop-blur-sm flex items-center justify-center p-4">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-[#F9F7F2] rounded-[32px] shadow-2xl max-w-4xl w-full overflow-hidden border border-[#1B3022]/10 flex flex-col md:flex-row relative max-h-[90vh] md:max-h-[85vh]"
            >
              
              {/* Close Button */}
              <button 
                onClick={() => { setSelectedProduct(null); setQuickCheckoutProduct(null); }}
                className="absolute top-4 right-4 z-10 bg-white/90 hover:bg-[#1B3022] text-[#1B3022] hover:text-[#F9F7F2] p-2 rounded-full border border-[#1B3022]/10 transition-colors"
              >
                <X size={16} />
              </button>

              {/* Left Side: Images & Reviews */}
              <div className="w-full md:w-1/2 p-6 flex flex-col overflow-y-auto border-r border-[#1B3022]/10">
                <div className="space-y-4">
                  {/* Big Image with zoom capability */}
                  <div className="relative aspect-video rounded-2xl overflow-hidden bg-white border border-[#1B3022]/10 group">
                    <img 
                      src={zoomedImage || selectedProduct.images[0]} 
                      alt="" 
                      className="w-full h-full object-cover" 
                    />
                    <div className="absolute top-2 right-2 bg-[#1B3022]/90 text-[#F9F7F2] text-[9px] font-bold px-3 py-1 rounded uppercase tracking-wider">
                      24M Warranty
                    </div>
                  </div>

                  {/* Thumbnails */}
                  <div className="flex gap-2.5">
                    {selectedProduct.images.map((img, idx) => (
                      <button
                        key={idx}
                        onClick={() => setZoomedImage(img)}
                        className={`w-14 h-14 rounded-xl overflow-hidden border-2 transition-all ${zoomedImage === img ? "border-[#1B3022]" : "border-transparent"}`}
                      >
                        <img src={img} alt="" className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>

                  {/* Spec Sheet */}
                  <div className="bg-[#F3F1ED] p-5 rounded-2xl border border-[#1B3022]/10 space-y-2">
                    <h4 className="text-xs font-bold text-[#1B3022] uppercase tracking-[0.1em]">{t.specifications}</h4>
                    <div className="text-[11px] text-[#1B3022]/80 space-y-1 font-mono">
                      <p><strong>{t.sku}:</strong> {selectedProduct.sku}</p>
                      <p><strong>{t.material}:</strong> {selectedProduct.materials[0]}</p>
                      <p><strong>{t.dimensions}:</strong> {selectedProduct.dimensions}</p>
                      <p><strong>{t.weight}:</strong> {selectedProduct.weight} KG</p>
                    </div>
                  </div>

                  {/* Reviews widget */}
                  <div className="space-y-3 pt-2">
                    <h4 className="text-xs font-bold text-[#1B3022] uppercase tracking-[0.1em]">{t.reviews}</h4>
                    <div className="space-y-2 max-h-36 overflow-y-auto">
                      {reviews.filter(r => r.productId === selectedProduct.id).map(r => (
                        <div key={r.id} className="bg-white p-3.5 rounded-xl border border-[#1B3022]/10">
                          <div className="flex justify-between items-center mb-1">
                            <span className="text-xs font-bold text-[#1B3022]">{r.customerName}</span>
                            <div className="flex text-amber-500">
                              {[...Array(r.rating)].map((_, i) => <Star key={i} size={10} fill="currentColor" />)}
                            </div>
                          </div>
                          <p className="text-[11px] text-[#1B3022]/70 leading-relaxed">
                            {lang === "ar" ? r.commentAr || r.commentFr : r.commentFr || r.commentAr}
                          </p>
                        </div>
                      ))}
                    </div>

                    {/* Add Review */}
                    <form onSubmit={handleSubmitReview} className="space-y-2 border-t border-[#1B3022]/10 pt-3">
                      <p className="text-[10px] font-bold text-[#1B3022]/50 uppercase tracking-[0.1em]">{t.addReview}</p>
                      <div className="flex gap-2">
                        <input 
                          type="text" 
                          required
                          value={newReviewName}
                          onChange={e => setNewReviewName(e.target.value)}
                          placeholder={t.yourName} 
                          className="flex-1 bg-white border border-[#1B3022]/10 rounded-xl px-3 py-2 text-[11px] focus:ring-1 focus:ring-[#1B3022] focus:outline-none" 
                        />
                        <select 
                          value={newReviewRating} 
                          onChange={e => setNewReviewRating(Number(e.target.value))}
                          className="bg-white border border-[#1B3022]/10 rounded-xl px-2 py-2 text-[11px] font-bold focus:ring-1 focus:ring-[#1B3022] focus:outline-none"
                        >
                          <option value="5">5 ★</option>
                          <option value="4">4 ★</option>
                          <option value="3">3 ★</option>
                        </select>
                      </div>
                      <input 
                        type="text" 
                        required
                        value={newReviewComment}
                        onChange={e => setNewReviewComment(e.target.value)}
                        placeholder={t.writeReview} 
                        className="w-full bg-white border border-[#1B3022]/10 rounded-xl px-3 py-2 text-[11px] focus:ring-1 focus:ring-[#1B3022] focus:outline-none" 
                      />
                      <button type="submit" className="w-full py-2 bg-[#1B3022] hover:bg-[#1B3022]/90 text-[#F9F7F2] rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all">
                        {t.submitReview}
                      </button>
                    </form>
                  </div>

                </div>
              </div>

              {/* Right Side: Fast checkout form */}
              <div className="w-full md:w-1/2 p-6 flex flex-col justify-between overflow-y-auto bg-white">
                <div className="space-y-4">
                  
                  {/* Product Header */}
                  <div>
                    <span className="text-[9px] bg-[#1B3022]/10 text-[#1B3022] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider">
                      Algeria Cash on Delivery
                    </span>
                    <h2 className="text-xl font-serif font-bold text-[#1B3022] mt-2">
                      {lang === "ar" ? selectedProduct.nameAr : selectedProduct.nameFr}
                    </h2>
                    <p className="text-sm font-semibold text-[#1B3022] mt-1 font-mono">
                      {formatPrice(selectedProduct.salePrice || selectedProduct.regularPrice)}
                    </p>
                  </div>

                  {/* Form section */}
                  <form onSubmit={handlePlaceOrder} className="space-y-3.5">
                    
                    {/* Full Name */}
                    <div>
                      <label className="text-[10px] font-bold text-[#1B3022]/60 uppercase tracking-[0.1em] block mb-1">
                        {t.fullNameLabel} <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <User className={`absolute top-1/2 -translate-y-1/2 text-[#1B3022]/40 ${lang === "ar" ? "right-3" : "left-3"}`} size={14} />
                        <input 
                          type="text"
                          required
                          value={fullName}
                          onChange={e => setFullName(e.target.value)}
                          placeholder="مثال: أحمد بن علي"
                          className={`w-full bg-white border rounded-xl py-2.5 text-xs focus:ring-1 focus:ring-[#1B3022] focus:outline-none ${
                            lang === "ar" ? "pr-9 pl-4" : "pl-9 pr-4"
                          } ${formErrors.fullName ? "border-red-500 bg-red-50/20" : "border-[#1B3022]/10"}`}
                        />
                      </div>
                      {formErrors.fullName && <span className="text-[9px] text-red-500 block mt-0.5">{formErrors.fullName}</span>}
                    </div>

                    {/* Phone */}
                    <div>
                      <label className="text-[10px] font-bold text-[#1B3022]/60 uppercase tracking-[0.1em] block mb-1">
                        {t.phoneLabel} <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <Phone className={`absolute top-1/2 -translate-y-1/2 text-[#1B3022]/40 ${lang === "ar" ? "right-3" : "left-3"}`} size={14} />
                        <input 
                          type="tel"
                          required
                          value={phone}
                          onChange={e => setPhone(e.target.value)}
                          placeholder="Ex: 0661223344"
                          className={`w-full bg-white border rounded-xl py-2.5 text-xs focus:ring-1 focus:ring-[#1B3022] focus:outline-none ${
                            lang === "ar" ? "pr-9 pl-4" : "pl-9 pr-4"
                          } ${formErrors.phone ? "border-red-500 bg-red-50/20" : "border-[#1B3022]/10"}`}
                        />
                      </div>
                      {formErrors.phone && <span className="text-[9px] text-red-500 block mt-0.5">{formErrors.phone}</span>}
                    </div>

                    {/* Wilaya & Commune */}
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-[10px] font-bold text-[#1B3022]/60 uppercase tracking-[0.1em] block mb-1">
                          {t.wilayaLabel}
                        </label>
                        <select 
                          value={selectedWilayaId}
                          onChange={(e) => setSelectedWilayaId(Number(e.target.value))}
                          className="w-full bg-white border border-[#1B3022]/10 rounded-xl px-3 py-2.5 text-xs font-semibold focus:ring-1 focus:ring-[#1B3022] focus:outline-none"
                        >
                          {ALGERIA_WILAYAS.map(w => (
                            <option key={w.id} value={w.id}>
                              {w.code} - {lang === "ar" ? w.nameAr : w.nameFr}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="text-[10px] font-bold text-[#1B3022]/60 uppercase tracking-[0.1em] block mb-1">
                          {t.communeLabel}
                        </label>
                        <select 
                          value={selectedCommune}
                          onChange={(e) => setSelectedCommune(e.target.value)}
                          className="w-full bg-white border border-[#1B3022]/10 rounded-xl px-3 py-2.5 text-xs font-semibold focus:ring-1 focus:ring-[#1B3022] focus:outline-none"
                        >
                          {activeWilaya.communes.map((comm, idx) => (
                            <option key={idx} value={comm}>{comm}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Address Detail */}
                    <div>
                      <label className="text-[10px] font-bold text-[#1B3022]/60 uppercase tracking-[0.1em] block mb-1">
                        {t.addressLabel} <span className="text-red-500">*</span>
                      </label>
                      <input 
                        type="text"
                        required
                        value={address}
                        onChange={e => setAddress(e.target.value)}
                        placeholder="مثال: حي الياسمين عمارة ب رقم 4"
                        className={`w-full bg-white border rounded-xl px-3.5 py-2.5 text-xs focus:ring-1 focus:ring-[#1B3022] focus:outline-none ${
                          formErrors.address ? "border-red-500 bg-red-50/20" : "border-[#1B3022]/10"
                        }`}
                      />
                      {formErrors.address && <span className="text-[9px] text-red-500 block mt-0.5">{formErrors.address}</span>}
                    </div>

                    {/* Quantity & Shipping option */}
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-[10px] font-bold text-[#1B3022]/60 uppercase tracking-[0.1em] block mb-1">
                          {t.quantity}
                        </label>
                        <div className="flex items-center border border-[#1B3022]/10 rounded-xl overflow-hidden bg-white">
                          <button 
                            type="button" 
                            onClick={() => setQty(Math.max(1, qty - 1))}
                            className="px-3 py-2 text-[#1B3022]/60 hover:bg-[#F3F1ED] font-bold transition-colors"
                          >
                            -
                          </button>
                          <span className="flex-1 text-center font-bold text-xs">{qty}</span>
                          <button 
                            type="button" 
                            onClick={() => setQty(Math.min(selectedProduct.stock, qty + 1))}
                            className="px-3 py-2 text-[#1B3022]/60 hover:bg-[#F3F1ED] font-bold transition-colors"
                          >
                            +
                          </button>
                        </div>
                      </div>

                      <div>
                        <label className="text-[10px] font-bold text-[#1B3022]/60 uppercase tracking-[0.1em] block mb-1">
                          Type Livraison
                        </label>
                        <select 
                          value={shippingType}
                          onChange={(e) => setShippingType(e.target.value as any)}
                          className="w-full bg-white border border-[#1B3022]/10 rounded-xl px-3 py-2.5 text-xs font-semibold focus:ring-1 focus:ring-[#1B3022] focus:outline-none"
                        >
                          <option value="home">{lang === "ar" ? "توصيل للبيت" : "À Domicile"}</option>
                          <option value="desk">{lang === "ar" ? "استلام من مكتب التوصيل" : "Stop Desk"}</option>
                        </select>
                      </div>
                    </div>

                    {/* Promo Coupon Area */}
                    <div>
                      <label className="text-[10px] font-bold text-[#1B3022]/40 uppercase tracking-[0.1em] block mb-1">Coupon code (Optional)</label>
                      <div className="flex gap-2">
                        <input 
                          type="text" 
                          value={couponCode}
                          onChange={e => setCouponCode(e.target.value)}
                          placeholder="Ex: SUKNA5" 
                          className="flex-1 bg-white border border-[#1B3022]/10 rounded-xl px-3.5 py-2 text-xs font-mono focus:ring-1 focus:ring-[#1B3022] focus:outline-none" 
                        />
                        <button 
                          type="button" 
                          onClick={handleApplyCoupon}
                          className="px-4 bg-[#1B3022] hover:bg-[#1B3022]/90 text-white rounded-xl text-xs font-bold transition-all"
                        >
                          Apply
                        </button>
                      </div>
                      {couponError && <span className="text-[9px] text-red-500 block mt-0.5">{couponError}</span>}
                      {discountPercent > 0 && <span className="text-[10px] text-emerald-600 block mt-0.5">✓ Coupon applied: -{discountPercent}%</span>}
                    </div>

                    {/* Order summary calculator */}
                    <div className="bg-[#F3F1ED] p-4.5 rounded-2xl border border-[#1B3022]/10 text-xs space-y-2">
                      <div className="flex justify-between">
                        <span className="text-[#1B3022]/60">Sous-total:</span>
                        <span className="font-mono font-bold text-[#1B3022]">
                          {formatPrice((selectedProduct.salePrice || selectedProduct.regularPrice) * qty)}
                        </span>
                      </div>
                      {discountPercent > 0 && (
                        <div className="flex justify-between text-emerald-600 font-bold">
                          <span>Discount ({discountPercent}%):</span>
                          <span className="font-mono">
                            -{formatPrice(((selectedProduct.salePrice || selectedProduct.regularPrice) * qty) * (discountPercent / 100))}
                          </span>
                        </div>
                      )}
                      <div className="flex justify-between">
                        <span className="text-[#1B3022]/60">{t.shippingCost} ({shippingType === "home" ? "Home" : "Desk"}):</span>
                        <span className="font-mono font-bold text-[#1B3022]">
                          {formatPrice(shippingType === "home" ? activeWilaya.shippingHome : activeWilaya.shippingDesk)}
                        </span>
                      </div>
                      <div className="flex justify-between font-serif font-bold text-sm border-t border-[#1B3022]/10 pt-2 text-[#1B3022]">
                        <span>{t.totalAmount}:</span>
                        <span className="font-mono text-[#1B3022] text-lg">
                          {formatPrice(
                            (((selectedProduct.salePrice || selectedProduct.regularPrice) * qty) * (1 - discountPercent / 100)) + 
                            (shippingType === "home" ? activeWilaya.shippingHome : activeWilaya.shippingDesk)
                          )}
                        </span>
                      </div>
                    </div>

                    {/* Order place button */}
                    <button 
                      type="submit" 
                      className="w-full py-3.5 bg-[#1B3022] hover:bg-[#1B3022]/90 text-white rounded-full font-bold text-xs uppercase tracking-widest transition-all shadow-md flex items-center justify-center gap-2"
                    >
                      <span>{t.placeOrderBtn}</span>
                    </button>
                  </form>

                </div>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* SUCCESS ORDER PANEL MODAL */}
      <AnimatePresence>
        {showSuccessOrder && (
          <div className="fixed inset-0 z-50 bg-stone-900/60 backdrop-blur-sm flex items-center justify-center p-4">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-[32px] p-8 max-w-md w-full shadow-2xl border border-stone-100 text-center space-y-6"
            >
              <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center mx-auto text-emerald-600">
                <CheckCircle size={32} />
              </div>
              <div>
                <h2 className="text-xl font-bold font-display text-[#0F2E24]">{t.successTitle}</h2>
                <p className="text-xs text-stone-500 mt-2 leading-relaxed">{t.successDesc}</p>
              </div>

              <div className="bg-stone-50 p-4 rounded-2xl border border-stone-100 text-xs text-left space-y-1.5 font-mono">
                <p><strong>{t.orderNo}:</strong> {showSuccessOrder.invoiceNo}</p>
                <p><strong>{t.fullNameLabel}:</strong> {showSuccessOrder.fullName}</p>
                <p><strong>{t.wilayaLabel}:</strong> {showSuccessOrder.wilayaName} - {showSuccessOrder.commune}</p>
                <p><strong>Total Cash COD:</strong> {formatPrice(showSuccessOrder.total)}</p>
              </div>

              <button 
                onClick={() => setShowSuccessOrder(null)}
                className="w-full py-3 bg-[#0F2E24] text-white font-bold rounded-xl text-xs uppercase tracking-wider shadow"
              >
                Super, merci !
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
