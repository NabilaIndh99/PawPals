/* ============================================================
   PawPals — script.js FINAL (Batch 1 + 2)
   ============================================================ */
const PAWPALS_STORAGE_KEY = "pawpals_state_v1";
const PAWPALS_SEED_VERSION = 2;

function pawPalsApp() {
  return {
    // ============ STATE DASAR ============
    isLoggedIn: false,
    currentRole: null,
    currentUser: null,
    activePage: "home",
    accountTab: "orders",
    cartDrawerOpen: false,
    mobileFilterOpen: false,
    sellerAddModal: false,
    adminProductModal: false,
    selectedProduct: null,
    detailMode: "b2c",
    detailQty: 1,
    toast: { show: false, message: "", type: "success" },
    paymentReference:
      "PAW-" + Math.random().toString(36).slice(2, 8).toUpperCase(),
    virtualAccountNumber:
      "8808" + Math.floor(1000000000 + Math.random() * 9000000000),
    qrRenderError: "",

    // ============ FORM ============
    loginRole: "member",
    loginForm: { username: "demo", password: "demo" },
    adminLoginForm: { username: "", password: "" },
    registerForm: {
      name: "",
      username: "",
      email: "",
      phone: "",
      password: "",
      confirmPassword: "",
      role: "member",
      businessName: "",
      businessAddress: "",
    },

    businessModels: [
      {
        id: "member",
        name: "Member",
        icon: "user",
        desc: "Belanja retail & grosir, kumpulkan poin.",
        demoUser: "demo",
        demoPass: "demo",
      },
      {
        id: "affiliate",
        name: "Affiliate",
        icon: "share-2",
        desc: "Bagikan link, dapatkan komisi 5%.",
        demoUser: "affiliate",
        demoPass: "affiliate",
      },
      {
        id: "seller",
        name: "Seller",
        icon: "store",
        desc: "Buka toko, jual produk B2C & B2B.",
        demoUser: "seller",
        demoPass: "seller",
      },
    ],

    memberData: {
      points: 1250,
      tier: "Gold",
      vouchers: [
        { code: "PAWPALS15", type: "percent", value: 15, minSpend: 100000 },
        { code: "GROSIR50K", type: "fixed", value: 50000, minSpend: 500000 },
      ],
    },

    affiliateData: {
      code: "ANDIPAWS5",
      clicks: 1420,
      orders: 68,
      commission: 2340000,
      pendingCommission: 125000,
      withdrawals: [],
      history: [
        {
          date: "2025-01-12",
          orderId: "ORD-2025-0012",
          type: "B2C",
          value: 450000,
          status: "Cair",
        },
        {
          date: "2025-01-10",
          orderId: "ORD-2025-0009",
          type: "B2B",
          value: 2500000,
          status: "Pending",
        },
        {
          date: "2025-01-08",
          orderId: "ORD-2025-0006",
          type: "B2C",
          value: 320000,
          status: "Cair",
        },
        {
          date: "2025-01-05",
          orderId: "ORD-2025-0003",
          type: "B2B",
          value: 4200000,
          status: "Cair",
        },
      ],
    },

    filters: {
      search: "",
      category: "All",
      pet: "All",
      wholesaleOnly: false,
      sort: "featured",
      minPrice: null,
      maxPrice: null,
      minRating: 0,
      store: "All",
    },

    checkoutForm: {
      courier: "PawExpress Reguler",
      shippingCost: 15000,
      paymentMethod: "QRIS Instant",
      voucherCode: "",
      addressId: "addr-1",
      note: "",
    },

    addresses: [
      {
        id: "addr-1",
        label: "Rumah",
        recipient: "Nabila Indah Kurniadi",
        phone: "0812-8899-7766",
        detail:
          "Jl. Kemang Raya No. 42, Mampang Prapatan, Jakarta Selatan, DKI Jakarta 12730",
        isDefault: true,
      },
    ],
    addressModalOpen: false,
    addressForm: {
      id: null,
      label: "Rumah",
      recipient: "",
      phone: "",
      detail: "",
      isDefault: false,
    },

    adminProductForm: {
      id: null,
      name: "",
      brand: "PawPals Official",
      category: "Pet Food",
      pet: "Kucing",
      retailPrice: 150000,
      wholesalePrice: 125000,
      moq: 5,
      stock: 50,
      image: "",
    },
    newProductForm: {
      name: "",
      brand: "PawPals Official",
      category: "Pet Food",
      pet: "Kucing",
      description: "",
      retailPrice: 120000,
      discountPrice: null,
      wholesalePrice: 95000,
      moq: 5,
      stock: 40,
      image: "",
      imagePreview: "",
    },

    petTypes: [
      { name: "Anjing", emoji: "🐶" },
      { name: "Kucing", emoji: "🐱" },
      { name: "Burung", emoji: "🦜" },
      { name: "Ikan", emoji: "🐠" },
      { name: "Kelinci", emoji: "🐰" },
      { name: "Hamster", emoji: "🐹" },
      { name: "Reptil", emoji: "🦎" },
      { name: "Lainnya", emoji: "🐾" },
    ],
    categories: [
      {
        name: "Pet Food",
        emoji: "🍲",
        subtitle: "Dry, Wet, Grain-Free & Organic Food",
      },
      {
        name: "Treats & Snacks",
        emoji: "🦴",
        subtitle: "Dental Treats & Training Snacks",
      },
      {
        name: "Pet Accessories",
        emoji: "🦮",
        subtitle: "Collar, Leash, Harness, Bed & Bowl",
      },
      {
        name: "Toys & Entertainment",
        emoji: "🎾",
        subtitle: "Interactive Toys & Scratching Post",
      },
      {
        name: "Grooming & Hygiene",
        emoji: "🛁",
        subtitle: "Shampoo, Brush, Wipes & Perfume",
      },
      {
        name: "Health & Wellness",
        emoji: "🩺",
        subtitle: "Vitamin, Dental & Flea Care",
      },
      {
        name: "Cat Supplies",
        emoji: "🐈",
        subtitle: "Cat Litter, Litter Box & Furniture",
      },
      {
        name: "Small Animals",
        emoji: "🐹",
        subtitle: "Rabbit, Hamster, Bird, Fish & Reptile",
      },
    ],

    products: [
      {
        id: 1,
        name: "Royal Holistic Grain-Free Salmon & Sweet Potato 4kg",
        sku: "PP-FD-001",
        brand: "NutriPaws",
        store: "PawPals Official Flagship",
        category: "Pet Food",
        pet: "Anjing",
        retailPrice: 345000,
        discountPrice: 299000,
        isWholesale: true,
        moq: 5,
        wholesalePrice: 255000,
        tiers: [
          { label: "5 - 9 Unit", min: 5, max: 9, price: 255000 },
          { label: "10 - 24 Unit", min: 10, max: 24, price: 238000 },
          { label: "25+ Unit", min: 25, max: null, price: 220000 },
        ],
        stock: 85,
        rating: "4.9",
        badge: "Best Seller",
        image:
          "https://images.unsplash.com/photo-1589924691995-400dc9ecc119?auto=format&fit=crop&w=700&q=80",
        description:
          "Makanan anjing kering bebas biji-bijian dengan protein salmon segar kaya Omega-3 untuk kesehatan kulit, bulu berkilau, dan pencernaan sensitif.",
      },
      {
        id: 2,
        name: "PurrOrganic Indoor Hairball Control Cat Food 2.5kg",
        sku: "PP-FD-002",
        brand: "PurrOrganic",
        store: "PawPals Official Flagship",
        category: "Pet Food",
        pet: "Kucing",
        retailPrice: 215000,
        discountPrice: 189000,
        isWholesale: true,
        moq: 6,
        wholesalePrice: 162000,
        tiers: [
          { label: "6 - 11 Unit", min: 6, max: 11, price: 162000 },
          { label: "12 - 29 Unit", min: 12, max: 29, price: 150000 },
          { label: "30+ Unit", min: 30, max: null, price: 139000 },
        ],
        stock: 120,
        rating: "4.9",
        badge: "Top Rated",
        image:
          "https://images.unsplash.com/photo-1574158622682-e40e69881006?auto=format&fit=crop&w=700&q=80",
        description:
          "Formula khusus kucing rumahan dengan serat alami untuk mencegah hairball, mengontrol bau kotoran, dan menjaga berat badan ideal.",
      },
      {
        id: 3,
        name: "EcoTofu Clumping Cat Litter Green Tea 7L",
        sku: "PP-CT-003",
        brand: "CleanPaw",
        store: "HealthyPet Supply Jakarta",
        category: "Cat Supplies",
        pet: "Kucing",
        retailPrice: 85000,
        discountPrice: null,
        isWholesale: true,
        moq: 10,
        wholesalePrice: 64000,
        tiers: [
          { label: "10 - 29 Unit", min: 10, max: 29, price: 64000 },
          { label: "30 - 59 Unit", min: 30, max: 59, price: 58000 },
          { label: "60+ Unit", min: 60, max: null, price: 52000 },
        ],
        stock: 240,
        rating: "4.8",
        badge: "Eco Choice",
        image:
          "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=700&q=80",
        description:
          "Pasir kucing berbahan ampas tahu organik 100% biodegradable, cepat menggumpal, bebas debu, dan aman disiram ke toilet.",
      },
      {
        id: 4,
        name: "Kong Classic Rubber Chew Toy Medium",
        sku: "PP-TY-004",
        brand: "Kong",
        store: "PlayfulPaws Toys",
        category: "Toys & Entertainment",
        pet: "Anjing",
        retailPrice: 165000,
        discountPrice: 145000,
        isWholesale: false,
        moq: 0,
        wholesalePrice: null,
        tiers: [],
        stock: 60,
        rating: "4.7",
        badge: "Interactive",
        image:
          "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?auto=format&fit=crop&w=700&q=80",
        description:
          "Mainan karet tahan kunyah untuk anjing, dapat diisi treats untuk melatih mental dan mengurangi kebosanan.",
      },
      {
        id: 5,
        name: "Gentle Paws Oatmeal Dog Shampoo 500ml",
        sku: "PP-GR-005",
        brand: "GentlePaws",
        store: "HappyTails Grooming",
        category: "Grooming & Hygiene",
        pet: "Anjing",
        retailPrice: 95000,
        discountPrice: null,
        isWholesale: true,
        moq: 12,
        wholesalePrice: 72000,
        tiers: [
          { label: "12 - 23 Unit", min: 12, max: 23, price: 72000 },
          { label: "24+ Unit", min: 24, max: null, price: 65000 },
        ],
        stock: 180,
        rating: "4.9",
        badge: "Hypoallergenic",
        image:
          "https://images.unsplash.com/photo-1601758124510-52d02ddb7cbd?auto=format&fit=crop&w=700&q=80",
        description:
          "Sampo oatmeal hypoallergenic untuk kulit sensitif anjing, melembutkan bulu dan mengurangi gatal.",
      },
      {
        id: 6,
        name: "Vitaboost Cat Multivitamin 60 Tablets",
        sku: "PP-HL-006",
        brand: "VitaPet",
        store: "HealthyPet Supply Jakarta",
        category: "Health & Wellness",
        pet: "Kucing",
        retailPrice: 78000,
        discountPrice: 69000,
        isWholesale: true,
        moq: 10,
        wholesalePrice: 58000,
        tiers: [
          { label: "10 - 19 Unit", min: 10, max: 19, price: 58000 },
          { label: "20+ Unit", min: 20, max: null, price: 52000 },
        ],
        stock: 95,
        rating: "4.8",
        badge: "Vet Approved",
        image:
          "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=700&q=80",
        description:
          "Suplemen multivitamin lengkap untuk kucing, mendukung imunitas, nafsu makan, dan kesehatan kulit.",
      },
      {
        id: 7,
        name: "Bird Kingdom Premium Seed Mix 1kg",
        sku: "PP-SA-007",
        brand: "BirdKingdom",
        store: "AvianCare Store",
        category: "Small Animals",
        pet: "Burung",
        retailPrice: 55000,
        discountPrice: null,
        isWholesale: true,
        moq: 15,
        wholesalePrice: 42000,
        tiers: [
          { label: "15 - 29 Unit", min: 15, max: 29, price: 42000 },
          { label: "30+ Unit", min: 30, max: null, price: 38000 },
        ],
        stock: 150,
        rating: "4.6",
        badge: "Premium Mix",
        image:
          "https://images.unsplash.com/photo-1552728089-57bdde30beb3?auto=format&fit=crop&w=700&q=80",
        description:
          "Campuran biji-bijian premium untuk burung kicau dan parrot kecil, kaya nutrisi dan vitamin.",
      },
      {
        id: 8,
        name: "AquaPure Fish Tank Filter Mini",
        sku: "PP-SA-008",
        brand: "AquaPure",
        store: "AquaticLife Store",
        category: "Small Animals",
        pet: "Ikan",
        retailPrice: 210000,
        discountPrice: 189000,
        isWholesale: false,
        moq: 0,
        wholesalePrice: null,
        tiers: [],
        stock: 40,
        rating: "4.7",
        badge: "Silent",
        image:
          "https://images.unsplash.com/photo-1522069169874-c58ec4b76be5?auto=format&fit=crop&w=700&q=80",
        description:
          "Filter akuarium mini ultra-silent, cocok untuk tank 20-40L dengan sistem filtrasi 3 lapis.",
      },
    ],

    cart: [],
    wishlist: [],
    orders: [
      {
        id: "ORD-2025-0100",
        date: "2025-01-15",
        status: "Dikirim",
        summary: "2 item • Retail B2C",
        payment: "QRIS",
        total: 388000,
        type: "B2C",
      },
      {
        id: "ORD-2025-0095",
        date: "2025-01-10",
        status: "Selesai",
        summary: "1 item • Grosir B2B",
        payment: "VA BCA",
        total: 1275000,
        type: "B2B",
      },
    ],
    myPets: [
      {
        name: "Mochi",
        breed: "Persian Cat",
        age: "2 tahun",
        emoji: "🐱",
        diet: "Grain-Free",
      },
      {
        name: "Bruno",
        breed: "Golden Retriever",
        age: "3 tahun",
        emoji: "🐶",
        diet: "High Protein",
      },
    ],

    incomingOrders: [
      {
        id: "ORD-2025-0201",
        date: "2025-01-16 09:24",
        buyer: "Nabila Indah Kurniadi",
        phone: "0812-8899-7766",
        address:
          "Jl. Kemang Raya No. 42, Mampang Prapatan, Jakarta Selatan, DKI Jakarta 12730",
        type: "B2C",
        payment: "QRIS Instant",
        status: "Baru",
        courier: "PawExpress Reguler",
        trackingNo: null,
        items: [
          {
            name: "Royal Holistic Grain-Free Salmon 4kg",
            qty: 1,
            price: 299000,
          },
          { name: "Gentle Paws Oatmeal Shampoo 500ml", qty: 2, price: 95000 },
        ],
        subtotal: 489000,
        shipping: 15000,
        total: 504000,
        note: "Tolong dibungkus rapi ya kak.",
        timeline: [
          { time: "2025-01-16 09:24", label: "Pesanan dibuat oleh pembeli" },
          { time: "2025-01-16 09:25", label: "Pembayaran QRIS terverifikasi" },
        ],
      },
      {
        id: "ORD-2025-0200",
        date: "2025-01-16 08:10",
        buyer: "HappyTail Petshop (B2B)",
        phone: "0813-1122-3344",
        address: "Ruko Green Garden Blok C No. 12, Jakarta Barat 11820",
        type: "B2B",
        payment: "Virtual Account BCA",
        status: "Perlu Dikirim",
        courier: "PawCargo Grosir",
        trackingNo: null,
        items: [
          { name: "PurrOrganic Indoor Cat Food 2.5kg", qty: 12, price: 150000 },
          { name: "EcoTofu Clumping Litter 7L", qty: 20, price: 58000 },
        ],
        subtotal: 2960000,
        shipping: 35000,
        total: 2995000,
        note: "",
        timeline: [
          { time: "2025-01-16 08:10", label: "Pesanan dibuat oleh pembeli" },
          { time: "2025-01-16 08:12", label: "Pembayaran VA terverifikasi" },
          { time: "2025-01-16 08:15", label: "Menunggu seller mengirim" },
        ],
      },
      {
        id: "ORD-2025-0195",
        date: "2025-01-15 17:42",
        buyer: "Budi Santoso",
        phone: "0857-5566-7788",
        address: "Jl. Melati Indah No. 7, Bandung 40115",
        type: "B2C",
        payment: "Transfer Bank",
        status: "Dikirim",
        courier: "PawExpress Reguler",
        trackingNo: "PAWEXP-88990012",
        items: [
          { name: "Kong Classic Rubber Chew Toy M", qty: 1, price: 145000 },
        ],
        subtotal: 145000,
        shipping: 15000,
        total: 160000,
        note: "",
        timeline: [
          { time: "2025-01-15 17:42", label: "Pesanan dibuat oleh pembeli" },
          {
            time: "2025-01-15 17:50",
            label: "Pembayaran transfer terverifikasi",
          },
          { time: "2025-01-16 07:30", label: "Paket diserahkan ke kurir" },
        ],
      },
      {
        id: "ORD-2025-0188",
        date: "2025-01-14 14:20",
        buyer: "Siti Aminah",
        phone: "0811-2233-4455",
        address: "Jl. Sudirman No. 100, Surabaya 60271",
        type: "B2C",
        payment: "QRIS Instant",
        status: "Selesai",
        courier: "PawExpress Reguler",
        trackingNo: "PAWEXP-88989900",
        items: [
          { name: "Vitaboost Cat Multivitamin 60 Tabs", qty: 2, price: 69000 },
        ],
        subtotal: 138000,
        shipping: 15000,
        total: 153000,
        note: "",
        timeline: [
          { time: "2025-01-14 14:20", label: "Pesanan dibuat" },
          { time: "2025-01-14 14:22", label: "Pembayaran terverifikasi" },
          { time: "2025-01-14 16:00", label: "Paket diserahkan ke kurir" },
          { time: "2025-01-15 11:00", label: "Paket diterima pembeli" },
        ],
      },
      {
        id: "ORD-2025-0180",
        date: "2025-01-13 11:05",
        buyer: "Andi Wijaya",
        phone: "0812-3344-5566",
        address: "Jl. Ahmad Yani No. 5, Semarang 50141",
        type: "B2C",
        payment: "QRIS Instant",
        status: "Batal",
        courier: "PawExpress Reguler",
        trackingNo: null,
        items: [
          { name: "Bird Kingdom Premium Seed Mix 1kg", qty: 1, price: 55000 },
        ],
        subtotal: 55000,
        shipping: 15000,
        total: 70000,
        note: "Cancel karena salah pilih.",
        timeline: [
          { time: "2025-01-13 11:05", label: "Pesanan dibuat" },
          { time: "2025-01-13 11:30", label: "Dibatalkan pembeli" },
        ],
      },
      {
        id: "ORD-2025-0175",
        date: "2025-01-12 08:45",
        buyer: "Rina Lestari",
        phone: "0899-8877-6655",
        address: "Jl. Diponegoro No. 88, Yogyakarta 55223",
        type: "B2C",
        payment: "Virtual Account BCA",
        status: "Retur",
        courier: "PawExpress Reguler",
        trackingNo: "PAWEXP-88989800",
        items: [
          { name: "AquaPure Fish Tank Filter Mini", qty: 1, price: 189000 },
        ],
        subtotal: 189000,
        shipping: 15000,
        total: 204000,
        note: "Barang tidak sesuai deskripsi.",
        timeline: [
          { time: "2025-01-12 08:45", label: "Pesanan dibuat" },
          { time: "2025-01-12 09:00", label: "Pembayaran terverifikasi" },
          { time: "2025-01-12 15:00", label: "Paket dikirim" },
          { time: "2025-01-14 10:00", label: "Pembeli mengajukan retur" },
        ],
      },
    ],

    orderTab: "Semua",
    orderSearch: "",
    selectedOrder: null,
    orderDetailOpen: false,
    resiModalOpen: false,
    selectedResiOrder: null,

    users: [
      {
        id: "u-admin",
        name: "Super Admin",
        username: "admin",
        email: "admin@pawpals.id",
        phone: "",
        password: "admin",
        role: "admin",
      },
      {
        id: "u-demo",
        name: "Nabila Indah Kurniadi",
        username: "demo",
        email: "demo@pawpals.id",
        phone: "0812-8899-7766",
        password: "demo",
        role: "member",
      },
      {
        id: "u-aff",
        name: "Andi Pratama",
        username: "affiliate",
        email: "affiliate@pawpals.id",
        phone: "",
        password: "affiliate",
        role: "affiliate",
      },
      {
        id: "u-sell",
        name: "PawPals Official",
        username: "seller",
        email: "seller@pawpals.id",
        phone: "",
        password: "seller",
        role: "seller",
        businessName: "PawPals Official Supply Store",
        businessAddress: "Jakarta",
      },
    ],

    referralCode: null,

    // ============ INIT ============
    initApp() {
      this.loadState();
      this.captureReferral();
      this.$watch("activePage", () => {
        this.$nextTick(() => lucide.createIcons());
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
      this.$watch("isLoggedIn", () =>
        this.$nextTick(() => lucide.createIcons()),
      );
      this.$watch("cartDrawerOpen", () =>
        this.$nextTick(() => lucide.createIcons()),
      );
      this.$watch("toast.show", () =>
        this.$nextTick(() => lucide.createIcons()),
      );
      this.$watch("orderDetailOpen", () =>
        this.$nextTick(() => lucide.createIcons()),
      );
      this.$watch("currentRole", () =>
        this.$nextTick(() => lucide.createIcons()),
      );
      this.$watch("addressModalOpen", () =>
        this.$nextTick(() => lucide.createIcons()),
      );
      this.$watch("adminProductModal", () =>
        this.$nextTick(() => lucide.createIcons()),
      );
      this.$watch("cart", () => this.saveState(), { deep: true });
      this.$watch("wishlist", () => this.saveState(), { deep: true });
      this.$watch("orders", () => this.saveState(), { deep: true });
      this.$watch("incomingOrders", () => this.saveState(), { deep: true });
      this.$watch("products", () => this.saveState(), { deep: true });
      this.$watch("memberData", () => this.saveState(), { deep: true });
      this.$watch("affiliateData", () => this.saveState(), { deep: true });
      this.$watch("myPets", () => this.saveState(), { deep: true });
      this.$watch("addresses", () => this.saveState(), { deep: true });
      this.$watch("users", () => this.saveState(), { deep: true });
      this.$nextTick(() => lucide.createIcons());
    },

    saveState() {
      try {
        localStorage.setItem(
          PAWPALS_STORAGE_KEY,
          JSON.stringify({
            version: PAWPALS_SEED_VERSION,
            isLoggedIn: this.isLoggedIn,
            currentRole: this.currentRole,
            currentUserId: this.currentUser?.id || null,
            cart: this.cart,
            wishlist: this.wishlist,
            orders: this.orders,
            incomingOrders: this.incomingOrders,
            products: this.products,
            memberData: this.memberData,
            affiliateData: this.affiliateData,
            myPets: this.myPets,
            addresses: this.addresses,
            users: this.users,
          }),
        );
      } catch (e) {
        console.warn("PawPals: gagal simpan", e);
      }
    },

    loadState() {
      try {
        const raw = localStorage.getItem(PAWPALS_STORAGE_KEY);
        if (!raw) return;
        const d = JSON.parse(raw);
        if (d.version !== PAWPALS_SEED_VERSION) {
          this.resetDemoData(false);
          return;
        }
        this.cart = d.cart || [];
        this.wishlist = d.wishlist || [];
        this.orders = d.orders || this.orders;
        this.incomingOrders = d.incomingOrders || this.incomingOrders;
        this.products = d.products || this.products;
        this.memberData = d.memberData || this.memberData;
        this.affiliateData = d.affiliateData || this.affiliateData;
        this.myPets = d.myPets || this.myPets;
        this.addresses = d.addresses || this.addresses;
        this.users = d.users || this.users;
        if (d.isLoggedIn && d.currentUserId) {
          const u = this.users.find((x) => x.id === d.currentUserId);
          if (u) {
            this.isLoggedIn = true;
            this.currentRole = u.role;
            this.currentUser = u;
          }
        }
      } catch (e) {
        console.warn("PawPals: gagal load", e);
      }
    },

    resetDemoData(showToast = true) {
      localStorage.removeItem(PAWPALS_STORAGE_KEY);
      if (showToast) this.showToast("Data demo direset. Memuat ulang...");
      setTimeout(() => location.reload(), 500);
    },

    captureReferral() {
      const params = new URLSearchParams(window.location.search);
      const ref = params.get("ref");
      if (ref) {
        this.referralCode = ref;
        localStorage.setItem("pawpals_ref", ref);
      } else {
        this.referralCode = localStorage.getItem("pawpals_ref") || null;
      }
    },

    // ============ GUARD ============
    canAccess(page) {
      if (page === "admin" || page === "admin-login")
        return this.currentRole === "admin";
      if (page === "seller") return this.currentRole === "seller";
      if (page === "affiliate") return this.currentRole === "affiliate";
      if (page === "account" || page === "checkout")
        return this.currentRole === "member";
      return true;
    },

    navigate(page, tab = null) {
      if (!this.canAccess(page)) {
        this.showToast("Anda tidak memiliki akses ke halaman ini.", "error");
        return;
      }
      this.activePage = page;
      if (tab) this.accountTab = tab;
      this.$nextTick(() => lucide.createIcons());
    },

    goToCatalogWholesale() {
      this.filters = {
        ...this.filters,
        wholesaleOnly: true,
        category: "All",
        pet: "All",
      };
      this.navigate("catalog");
    },
    filterByCategory(name) {
      this.filters.category = name;
      this.filters.pet = "All";
      this.navigate("catalog");
    },
    filterByPet(name) {
      this.filters.pet = name;
      this.filters.category = "All";
      this.navigate("catalog");
    },
    resetFilters() {
      this.filters = {
        search: "",
        category: "All",
        pet: "All",
        wholesaleOnly: false,
        sort: "featured",
        minPrice: null,
        maxPrice: null,
        minRating: 0,
        store: "All",
      };
    },

    // ============ AUTH ============
    loginAs(model) {
      this.loginRole = model;
      const m = this.businessModels.find((x) => x.id === model);
      this.loginForm = { username: m.demoUser, password: m.demoPass };
      this.navigate("login");
    },

    login() {
      const { username, password } = this.loginForm;
      if (!username || !password)
        return this.showToast("Username dan password wajib diisi.", "error");
      const user = this.users.find(
        (u) => u.username === username || u.email === username,
      );
      if (!user) return this.showToast("Akun tidak ditemukan.", "error");
      if (user.password !== password)
        return this.showToast("Password salah.", "error");
      if (user.role !== this.loginRole && user.role !== "admin") {
        return this.showToast(
          `Akun ini terdaftar sebagai ${user.role}, bukan ${this.loginRole}.`,
          "error",
        );
      }
      this.isLoggedIn = true;
      this.currentRole = user.role;
      this.currentUser = user;
      this.saveState();
      this.showToast(`Login berhasil sebagai ${user.name}!`);
      if (user.role === "member") this.navigate("account", "orders");
      else if (user.role === "affiliate") this.navigate("affiliate");
      else if (user.role === "seller") this.navigate("seller");
      else if (user.role === "admin") this.navigate("admin");
    },

    adminLogin() {
      const { username, password } = this.adminLoginForm;
      const user = this.users.find(
        (u) => u.username === username && u.role === "admin",
      );
      if (!user || user.password !== password)
        return this.showToast(
          "Kredensial admin salah. Coba admin/admin.",
          "error",
        );
      this.isLoggedIn = true;
      this.currentRole = "admin";
      this.currentUser = user;
      this.saveState();
      this.showToast("Login Admin berhasil!");
      this.navigate("admin");
    },

    register() {
      const f = this.registerForm;
      if (
        !f.name.trim() ||
        !f.username.trim() ||
        !f.email.trim() ||
        !f.password
      )
        return this.showToast(
          "Lengkapi nama, username, email, dan password.",
          "error",
        );
      if (f.password.length < 6)
        return this.showToast("Password minimal 6 karakter.", "error");
      if (f.password !== f.confirmPassword)
        return this.showToast("Konfirmasi password tidak cocok.", "error");
      if (this.users.some((u) => u.username === f.username))
        return this.showToast("Username sudah dipakai.", "error");
      if (this.users.some((u) => u.email === f.email))
        return this.showToast("Email sudah terdaftar.", "error");
      if (
        f.role === "seller" &&
        (!f.businessName.trim() || !f.businessAddress.trim())
      )
        return this.showToast("Seller wajib isi nama & alamat usaha.", "error");
      this.users.push({ id: "u-" + Date.now(), ...f });
      this.saveState();
      this.showToast("Registrasi berhasil! Silakan login.");
      this.loginRole = f.role;
      this.loginForm = { username: f.username, password: "" };
      this.registerForm = {
        name: "",
        username: "",
        email: "",
        phone: "",
        password: "",
        confirmPassword: "",
        role: "member",
        businessName: "",
        businessAddress: "",
      };
      this.navigate("login");
    },

    switchModel(model) {
      if (model === this.currentRole) return;
      if (!this.currentUser)
        return this.showToast("Silakan login ulang.", "error");
      if (
        this.currentUser.role !== "admin" &&
        this.currentUser.role !== model
      ) {
        return this.showToast(
          `Akun Anda tidak memiliki akses ke model ${model}.`,
          "error",
        );
      }
      this.currentRole = model;
      const m = this.businessModels.find((x) => x.id === model);
      this.showToast(`Beralih ke model ${m?.name || model}.`);
      if (model === "member") this.navigate("account", "orders");
      else if (model === "affiliate") this.navigate("affiliate");
      else if (model === "seller") this.navigate("seller");
      else if (model === "admin") this.navigate("admin");
    },

    logout() {
      this.isLoggedIn = false;
      this.currentRole = null;
      this.currentUser = null;
      this.saveState();
      this.navigate("home");
      this.showToast("Anda telah keluar.");
    },

    roleLabel() {
      const m = this.businessModels.find((x) => x.id === this.currentRole);
      return m ? m.name : this.currentRole === "admin" ? "Admin" : "";
    },
    roleSubLabel() {
      if (this.currentRole === "member")
        return `${this.memberData.tier} • ${this.memberData.points} poin`;
      if (this.currentRole === "affiliate") return "Komisi 5%";
      if (this.currentRole === "seller") return "Toko Terverifikasi";
      if (this.currentRole === "admin") return "Super Admin";
      return "";
    },
    currentRoleIcon() {
      return (
        {
          member: "user",
          affiliate: "share-2",
          seller: "store",
          admin: "shield-check",
        }[this.currentRole] || "user"
      );
    },

    // ============ FILTERED ============
    get filteredProducts() {
      let list = [...this.products];
      if (this.filters.category !== "All")
        list = list.filter((p) => p.category === this.filters.category);
      if (this.filters.pet !== "All")
        list = list.filter((p) => p.pet === this.filters.pet);
      if (this.filters.wholesaleOnly) list = list.filter((p) => p.isWholesale);
      if (this.filters.store !== "All")
        list = list.filter((p) => p.store === this.filters.store);
      if (this.filters.minPrice != null)
        list = list.filter(
          (p) => (p.discountPrice || p.retailPrice) >= this.filters.minPrice,
        );
      if (this.filters.maxPrice != null)
        list = list.filter(
          (p) => (p.discountPrice || p.retailPrice) <= this.filters.maxPrice,
        );
      if (this.filters.minRating)
        list = list.filter((p) => Number(p.rating) >= this.filters.minRating);
      if (this.filters.search.trim()) {
        const q = this.filters.search.toLowerCase();
        list = list.filter(
          (p) =>
            p.name.toLowerCase().includes(q) ||
            p.brand.toLowerCase().includes(q),
        );
      }
      const price = (p) => p.discountPrice || p.retailPrice;
      if (this.filters.sort === "price_asc")
        list.sort((a, b) => price(a) - price(b));
      else if (this.filters.sort === "price_desc")
        list.sort((a, b) => price(b) - price(a));
      else if (this.filters.sort === "rating")
        list.sort((a, b) => Number(b.rating) - Number(a.rating));
      else if (this.filters.sort === "newest")
        list.sort((a, b) => Number(b.id) - Number(a.id));
      else if (this.filters.sort === "best_seller")
        list.sort(
          (a, b) =>
            (b.badge === "Best Seller" ? 1 : 0) -
            (a.badge === "Best Seller" ? 1 : 0),
        );
      return list;
    },

    get uniqueStores() {
      return ["All", ...new Set(this.products.map((p) => p.store))];
    },

    // ============ DETAIL ============
    openProductDetail(product, mode = "b2c") {
      this.selectedProduct = product;
      this.detailMode = mode;
      this.detailQty = mode === "b2b" ? product.moq : 1;
      this.navigate("detail");
    },
    decrementDetailQty() {
      const min =
        this.detailMode === "b2b" ? this.selectedProduct?.moq || 1 : 1;
      if (this.detailQty > min) this.detailQty--;
    },
    get computedDetailUnitPrice() {
      if (!this.selectedProduct) return 0;
      if (this.detailMode === "b2c")
        return (
          this.selectedProduct.discountPrice || this.selectedProduct.retailPrice
        );
      const tiers = this.selectedProduct.tiers || [];
      const tier = tiers.find(
        (t) =>
          this.detailQty >= t.min &&
          (t.max === null || this.detailQty <= t.max),
      );
      return tier
        ? tier.price
        : this.selectedProduct.wholesalePrice ||
            this.selectedProduct.retailPrice;
    },

    // ============ WISHLIST ============
    toggleWishlist(id) {
      if (this.wishlist.includes(id)) {
        this.wishlist = this.wishlist.filter((x) => x !== id);
        this.showToast("Dihapus dari wishlist.");
      } else {
        this.wishlist.push(id);
        this.showToast("Ditambahkan ke wishlist.");
      }
    },
    isWishlisted(id) {
      return this.wishlist.includes(id);
    },

    // ============ CART ============
    addToCart(product, qty, mode = "b2c") {
      if (product.stock < 1) return this.showToast("Stok habis.", "error");
      if (mode === "b2b" && !product.isWholesale)
        return this.showToast("Produk tidak tersedia untuk B2B.", "error");
      if (mode === "b2b" && qty < product.moq)
        return this.showToast(
          `Minimum order grosir ${product.moq} unit.`,
          "error",
        );
      if (qty > product.stock)
        return this.showToast(
          `Stok tidak cukup. Tersedia ${product.stock}.`,
          "error",
        );
      const existing = this.cart.find(
        (i) => i.product.id === product.id && i.mode === mode,
      );
      if (existing) {
        const newQty = existing.qty + qty;
        if (newQty > product.stock)
          return this.showToast(
            `Stok tidak cukup. Tersedia ${product.stock}.`,
            "error",
          );
        existing.qty = newQty;
      } else {
        this.cart.push({ product, qty, mode });
      }
      this.showToast(`${product.name} ditambahkan (${mode.toUpperCase()}).`);
      this.cartDrawerOpen = true;
    },
    removeFromCart(idx) {
      this.cart.splice(idx, 1);
    },
    updateCartQty(idx, qty) {
      const item = this.cart[idx];
      if (!item) return;
      if (qty < 1) return this.removeFromCart(idx);
      if (qty > item.product.stock)
        return this.showToast(
          `Stok tidak cukup. Tersedia ${item.product.stock}.`,
          "error",
        );
      if (item.mode === "b2b" && qty < item.product.moq)
        return this.showToast(
          `Minimum grosir ${item.product.moq} unit.`,
          "error",
        );
      item.qty = qty;
    },
    getCartItemMode(item) {
      return item.mode || "b2c";
    },
    getCartItemUnitPrice(item) {
      const p = item.product;
      if (item.mode === "b2b") {
        const tiers = p.tiers || [];
        const tier = tiers.find(
          (t) => item.qty >= t.min && (t.max === null || item.qty <= t.max),
        );
        return tier ? tier.price : p.wholesalePrice || p.retailPrice;
      }
      return p.discountPrice || p.retailPrice;
    },
    get cartSubtotal() {
      return this.cart.reduce(
        (sum, item) => sum + this.getCartItemUnitPrice(item) * item.qty,
        0,
      );
    },
    get totalCartQty() {
      return this.cart.reduce((sum, item) => sum + item.qty, 0);
    },

    get checkoutVoucher() {
      if (!this.checkoutForm.voucherCode) return null;
      return (
        this.memberData.vouchers.find(
          (v) => v.code === this.checkoutForm.voucherCode.toUpperCase(),
        ) || null
      );
    },
    get checkoutDiscount() {
      const v = this.checkoutVoucher;
      if (!v) return 0;
      if (this.cartSubtotal < v.minSpend) return 0;
      return v.type === "percent"
        ? Math.floor((this.cartSubtotal * v.value) / 100)
        : v.value;
    },
    get checkoutTotal() {
      return Math.max(
        0,
        this.cartSubtotal -
          this.checkoutDiscount +
          this.checkoutForm.shippingCost,
      );
    },

    buyNow(product, qty, mode) {
      if (this.cart.length > 0)
        this.showToast(
          "Keranjang diganti dengan produk 'Beli Sekarang'.",
          "info",
        );
      this.cart = [{ product, qty, mode }];
      this.navigate("checkout");
    },

    // ============ CHECKOUT ============
    submitCheckout() {
      if (this.cart.length === 0)
        return this.showToast("Keranjang masih kosong.", "error");
      for (const item of this.cart) {
        if (item.qty > item.product.stock)
          return this.showToast(
            `Stok ${item.product.name} tidak cukup.`,
            "error",
          );
        if (item.mode === "b2b" && item.qty < item.product.moq)
          return this.showToast(
            `MOQ ${item.product.name} belum terpenuhi.`,
            "error",
          );
      }
      const addr =
        this.addresses.find((a) => a.id === this.checkoutForm.addressId) ||
        this.addresses[0];
      if (!addr)
        return this.showToast("Alamat pengiriman belum diisi.", "error");

      const total = this.checkoutTotal;
      const orderId = "ORD-" + Date.now().toString().slice(-7);
      const orderType = this.cart.some((i) => i.mode === "b2b") ? "B2B" : "B2C";
      const dateStr = this.nowStr();
      const isPaid = [
        "QRIS Instant",
        "Virtual Account BCA",
        "E-Wallet",
        "Transfer Bank",
      ].includes(this.checkoutForm.paymentMethod);
      const paymentStatus = isPaid ? "Paid" : "Unpaid";

      const timeline = [
        { time: dateStr, label: "Pesanan dibuat oleh pembeli" },
      ];
      if (isPaid)
        timeline.push({
          time: dateStr,
          label: `Pembayaran ${this.checkoutForm.paymentMethod} terverifikasi`,
        });
      else timeline.push({ time: dateStr, label: "Menunggu pembayaran" });

      const newBuyerOrder = {
        id: orderId,
        date: dateStr.slice(0, 10),
        status: isPaid ? "Diproses" : "Belum Bayar",
        summary: `${this.cart.length} item • ${orderType === "B2B" ? "Grosir B2B" : "Retail B2C"}`,
        payment: this.checkoutForm.paymentMethod,
        total,
        type: orderType,
        paymentStatus,
        items: this.cart.map((i) => ({
          name: i.product.name,
          qty: i.qty,
          price: this.getCartItemUnitPrice(i),
        })),
        address: addr.detail,
        phone: addr.phone,
        timeline: [...timeline],
      };
      this.orders.unshift(newBuyerOrder);

      this.incomingOrders.unshift({
        id: orderId,
        date: dateStr,
        buyer: addr.recipient,
        phone: addr.phone,
        address: addr.detail,
        type: orderType,
        payment: this.checkoutForm.paymentMethod,
        paymentStatus,
        status: isPaid ? "Baru" : "Belum Bayar",
        courier: this.checkoutForm.courier,
        trackingNo: null,
        items: this.cart.map((i) => ({
          name: i.product.name,
          qty: i.qty,
          price: this.getCartItemUnitPrice(i),
        })),
        subtotal: this.cartSubtotal,
        shipping: this.checkoutForm.shippingCost,
        total,
        note: this.checkoutForm.note || "",
        timeline: [...timeline],
      });

      if (isPaid) {
        for (const item of this.cart) {
          const p = this.products.find((x) => x.id === item.product.id);
          if (p) p.stock = Math.max(0, p.stock - item.qty);
        }
        this.memberData.points += Math.floor(total / 1000);
        if (this.referralCode) {
          this.affiliateData.pendingCommission += Math.floor(total * 0.05);
          this.affiliateData.history.unshift({
            date: dateStr.slice(0, 10),
            orderId,
            type: orderType,
            value: total,
            status: "Pending",
          });
        }
      }

      this.cart = [];
      this.checkoutForm.voucherCode = "";
      this.checkoutForm.note = "";
      this.saveState();
      this.navigate("account", "orders");
      this.showToast(
        `Pesanan ${orderId} berhasil! ${isPaid ? "Pembayaran terverifikasi." : "Silakan selesaikan pembayaran."}`,
      );
    },

    // ============ SINKRONISASI ============
    syncOrderStatus(order) {
      const buyerOrder = this.orders.find((o) => o.id === order.id);
      if (buyerOrder) {
        buyerOrder.status = order.status;
        if (order.trackingNo) buyerOrder.trackingNo = order.trackingNo;
        if (order.timeline) buyerOrder.timeline = [...order.timeline];
      }
    },
    processOrder(order) {
      order.status = "Perlu Dikirim";
      order.timeline.push({
        time: this.nowStr(),
        label: "Pesanan diproses seller",
      });
      this.syncOrderStatus(order);
      this.saveState();
      this.showToast(`Pesanan ${order.id} diproses.`);
    },
    shipOrder(order) {
      order.status = "Dikirim";
      order.trackingNo =
        order.trackingNo ||
        "PAWEXP-" + Math.floor(10000000 + Math.random() * 90000000);
      order.timeline.push({
        time: this.nowStr(),
        label: `Paket dikirim via ${order.courier} • Resi ${order.trackingNo}`,
      });
      this.syncOrderStatus(order);
      this.saveState();
      this.showToast(`Pesanan ${order.id} dikirim. Resi: ${order.trackingNo}`);
    },
    completeOrder(order) {
      order.status = "Selesai";
      order.timeline.push({
        time: this.nowStr(),
        label: "Pesanan diterima pembeli",
      });
      this.syncOrderStatus(order);
      const aff = this.affiliateData.history.find(
        (h) => h.orderId === order.id && h.status === "Pending",
      );
      if (aff) {
        aff.status = "Approved";
        const komisi = Math.floor(aff.value * 0.05);
        this.affiliateData.pendingCommission = Math.max(
          0,
          this.affiliateData.pendingCommission - komisi,
        );
        this.affiliateData.commission += komisi;
      }
      this.saveState();
      this.showToast(`Pesanan ${order.id} selesai.`);
    },
    cancelOrder(order) {
      order.status = "Batal";
      order.timeline.push({
        time: this.nowStr(),
        label: "Dibatalkan oleh seller",
      });
      this.syncOrderStatus(order);
      this.saveState();
      this.showToast(`Pesanan ${order.id} dibatalkan.`, "error");
    },
    approveReturn(order) {
      order.status = "Selesai";
      order.timeline.push({
        time: this.nowStr(),
        label: "Retur disetujui, dana dikembalikan",
      });
      this.syncOrderStatus(order);
      this.saveState();
      this.showToast(`Retur ${order.id} disetujui.`);
    },
    handleOrderAction(order) {
      if (!order) return;
      if (order.status === "Baru") return this.processOrder(order);
      if (order.status === "Perlu Dikirim") return this.shipOrder(order);
      if (order.status === "Dikirim") return this.completeOrder(order);
      if (order.status === "Retur") return this.approveReturn(order);
      this.showToast("Tidak ada aksi untuk status ini.", "error");
    },

    // ============ MEMBER ORDERS ============
    get memberOrderTabs() {
      return [
        "Semua",
        "Belum Bayar",
        "Diproses",
        "Dikemas",
        "Dikirim",
        "Selesai",
        "Batal",
        "Retur",
      ];
    },
    get memberOrdersFiltered() {
      if (this.accountTab !== "orders") return this.orders;
      return this.orders;
    },
    confirmOrderReceived(order) {
      const inc = this.incomingOrders.find((o) => o.id === order.id);
      if (inc) this.completeOrder(inc);
      else {
        order.status = "Selesai";
        this.saveState();
      }
      this.showToast("Pesanan dikonfirmasi diterima.");
    },
    requestReturn(order) {
      const inc = this.incomingOrders.find((o) => o.id === order.id);
      if (inc) {
        inc.status = "Retur";
        inc.timeline.push({
          time: this.nowStr(),
          label: "Pembeli mengajukan retur",
        });
        this.syncOrderStatus(inc);
      } else {
        order.status = "Retur";
      }
      this.saveState();
      this.showToast("Pengajuan retur dikirim ke seller.");
    },

    // ============ ALAMAT ============
    get selectedAddress() {
      return (
        this.addresses.find((a) => a.id === this.checkoutForm.addressId) ||
        this.addresses[0]
      );
    },
    openAddressModal(addr = null) {
      this.addressForm = addr
        ? { ...addr }
        : {
            id: null,
            label: "Rumah",
            recipient: "",
            phone: "",
            detail: "",
            isDefault: false,
          };
      this.addressModalOpen = true;
    },
    saveAddress() {
      const f = this.addressForm;
      if (!f.recipient.trim() || !f.phone.trim() || !f.detail.trim())
        return this.showToast("Lengkapi nama, telepon, dan alamat.", "error");
      if (f.id) {
        const idx = this.addresses.findIndex((a) => a.id === f.id);
        if (idx >= 0) this.addresses[idx] = { ...f };
      } else {
        this.addresses.push({ ...f, id: "addr-" + Date.now() });
      }
      if (f.isDefault)
        this.addresses.forEach(
          (a) => (a.isDefault = a.recipient === f.recipient),
        );
      this.addressModalOpen = false;
      this.saveState();
      this.showToast("Alamat disimpan.");
    },

    // ============ AFFILIATE ============
    copyReferralLink() {
      const url = `https://pawpals.id/?ref=${this.affiliateData.code}`;
      navigator.clipboard?.writeText(url);
      this.showToast("Link referral disalin!");
    },
    withdrawCommission() {
      if (this.affiliateData.commission <= 0)
        return this.showToast("Tidak ada komisi yang bisa ditarik.", "error");
      const amount = this.affiliateData.commission;
      this.affiliateData.withdrawals.unshift({
        id: "WD-" + Date.now().toString().slice(-6),
        date: this.nowStr().slice(0, 10),
        amount,
        status: "Menunggu Persetujuan",
        reason: "",
      });
      this.affiliateData.commission = 0;
      this.saveState();
      this.showToast(
        `Pengajuan penarikan ${this.formatRupiah(amount)} dikirim ke admin.`,
      );
    },

    // ============ SELLER PRODUK ============
    createSellerProduct() {
      const f = this.newProductForm;
      if (!f.name.trim())
        return this.showToast("Nama produk wajib diisi.", "error");
      if (!f.retailPrice || f.retailPrice <= 0)
        return this.showToast("Harga retail wajib diisi.", "error");
      if (!f.stock || f.stock < 1)
        return this.showToast("Stok minimal 1.", "error");

      // Logika mengambil gambar (dari file upload, URL, atau placeholder)
      const finalImage =
        f.image && f.image.trim()
          ? f.image.trim()
          : "https://placehold.co/600x600/F8F6F0/174C43?text=" +
            encodeURIComponent(f.name.slice(0, 20));

      this.products.push({
        id: Date.now(),
        name: f.name.trim(),
        sku: "PP-NEW-" + Math.floor(Math.random() * 9000 + 1000),
        brand: f.brand || "PawPals Official",
        store:
          this.currentUser?.businessName || "PawPals Official Supply Store",
        category: f.category,
        pet: f.pet || "Kucing",
        retailPrice: f.retailPrice,
        discountPrice: f.discountPrice || null,
        isWholesale: true,
        moq: f.moq,
        wholesalePrice: f.wholesalePrice,
        tiers: [
          {
            label: `${f.moq}+ Unit`,
            min: f.moq,
            max: null,
            price: f.wholesalePrice,
          },
        ],
        stock: f.stock,
        rating: "4.5",
        badge: "New",
        image: finalImage,
        description: f.description || "Produk baru dari seller PawPals.",
      });

      this.sellerAddModal = false;
      this.newProductForm = {
        name: "",
        brand: "PawPals Official",
        category: "Pet Food",
        pet: "Kucing",
        description: "",
        retailPrice: 120000,
        discountPrice: null,
        wholesalePrice: 95000,
        moq: 5,
        stock: 40,
        image: "",
        imagePreview: "",
      };
      this.saveState();
      this.showToast("Produk berhasil ditambahkan.");
    },

    // ==========================================
    // TAMBAHAN: 3 Fungsi pendukung Upload Gambar
    // ==========================================
    handleSellerImageUpload(event) {
      const file = event.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (e) => {
        this.newProductForm.image = e.target.result;
        this.newProductForm.imagePreview = e.target.result;
      };
      reader.readAsDataURL(file);
    },
    setSellerImageFromUrl() {
      this.newProductForm.imagePreview = this.newProductForm.image;
    },
    clearSellerImage() {
      this.newProductForm.image = "";
      this.newProductForm.imagePreview = "";
    },
    handleSellerImageUpload(event) {
      const file = event.target.files?.[0];
      if (!file) return;
      if (!file.type.startsWith("image/")) {
        this.showToast("File harus berupa gambar (JPG/PNG/WebP).", "error");
        return;
      }
      if (file.size > 2 * 1024 * 1024) {
        this.showToast("Ukuran gambar maksimal 2MB.", "error");
        return;
      }
      const reader = new FileReader();
      reader.onload = (e) => {
        this.newProductForm.image = e.target.result;
        this.newProductForm.imagePreview = e.target.result;
      };
      reader.readAsDataURL(file);
    },
    setSellerImageFromUrl() {
      const url = this.newProductForm.image?.trim();
      this.newProductForm.imagePreview = url || "";
    },
    clearSellerImage() {
      this.newProductForm.image = "";
      this.newProductForm.imagePreview = "";
    },
    handleAdminImageUpload(event) {
      const file = event.target.files?.[0];
      if (!file) return;
      if (!file.type.startsWith("image/"))
        return this.showToast("File harus gambar.", "error");
      if (file.size > 2 * 1024 * 1024)
        return this.showToast("Maks 2MB.", "error");
      const reader = new FileReader();
      reader.onload = (e) => {
        this.adminProductForm.image = e.target.result;
      };
      reader.readAsDataURL(file);
    },
    deleteSellerProduct(id) {
      if (!confirm("Hapus produk ini?")) return;
      this.products = this.products.filter((p) => p.id !== id);
      this.saveState();
      this.showToast("Produk dihapus.");
    },
    adjustStock(product, delta) {
      const p = this.products.find((x) => x.id === product.id);
      if (!p) return;
      const newStock = Math.max(0, p.stock + delta);
      if (!p.stockHistory) p.stockHistory = [];
      p.stockHistory.unshift({
        time: this.nowStr(),
        change: delta,
        from: p.stock,
        to: newStock,
        by: this.currentUser?.username || "seller",
      });
      p.stock = newStock;
      this.saveState();
      this.showToast(`Stok ${p.name} → ${newStock} unit.`);
    },

    // ============ SELLER ORDERS ============
    get orderTabs() {
      return [
        "Semua",
        "Baru",
        "Perlu Dikirim",
        "Dikirim",
        "Selesai",
        "Batal",
        "Retur",
      ];
    },
    get newOrderCount() {
      return this.incomingOrders.filter((o) => o.status === "Baru").length;
    },
    orderTabCount(tab) {
      return tab === "Semua"
        ? this.incomingOrders.length
        : this.incomingOrders.filter((o) => o.status === tab).length;
    },
    get filteredOrders() {
      let list = [...this.incomingOrders];
      if (this.orderTab !== "Semua")
        list = list.filter((o) => o.status === this.orderTab);
      if (this.orderSearch.trim()) {
        const q = this.orderSearch.toLowerCase();
        list = list.filter(
          (o) =>
            o.id.toLowerCase().includes(q) || o.buyer.toLowerCase().includes(q),
        );
      }
      return list;
    },
    openOrderDetail(order) {
      this.selectedOrder = order;
      this.orderDetailOpen = true;
      this.$nextTick(() => lucide.createIcons());
    },
    orderStatusClass(status) {
      return (
        {
          Baru: "bg-blue-100 text-blue-800 border-blue-200",
          "Perlu Dikirim": "bg-amber-100 text-amber-800 border-amber-200",
          Dikirim: "bg-indigo-100 text-indigo-800 border-indigo-200",
          Selesai: "bg-emerald-100 text-emerald-800 border-emerald-200",
          Batal: "bg-red-100 text-red-800 border-red-200",
          Retur: "bg-purple-100 text-purple-800 border-purple-200",
          "Belum Bayar": "bg-stone-100 text-stone-700 border-stone-200",
        }[status] || "bg-stone-100 text-stone-700 border-stone-200"
      );
    },
    orderActionLabel(status) {
      return (
        {
          Baru: "Proses Pesanan",
          "Perlu Dikirim": "Kirim Sekarang",
          Dikirim: "Tandai Selesai",
          Selesai: "Selesai",
          Batal: "Dibatalkan",
          Retur: "Setujui Retur",
          "Belum Bayar": "Menunggu Bayar",
        }[status] || ""
      );
    },
    printInvoice(order) {
      this.selectedResiOrder = order;
      this.resiModalOpen = true;
      this.$nextTick(() => lucide.createIcons());
    },
    executePrint() {
      window.print();
    },

    // ============ ADMIN ============
    openAdminProductModal() {
      this.adminProductForm = {
        id: null,
        name: "",
        brand: "PawPals Official",
        category: "Pet Food",
        pet: "Kucing",
        retailPrice: 150000,
        wholesalePrice: 125000,
        moq: 5,
        stock: 50,
        image: "",
      };
      this.adminProductModal = true;
    },
    openAdminEditProduct(p) {
      this.adminProductForm = { ...p };
      this.adminProductModal = true;
    },
    saveAdminProduct() {
      const f = this.adminProductForm;
      if (!f.name.trim())
        return this.showToast("Nama produk wajib diisi.", "error");
      if (f.id) {
        const idx = this.products.findIndex((p) => p.id === f.id);
        if (idx >= 0)
          this.products[idx] = { ...this.products[idx], ...f, id: f.id };
        this.showToast("Produk diperbarui.");
      } else {
        this.products.push({
          ...f,
          id: Date.now(),
          sku: "PP-ADM-" + Math.floor(Math.random() * 9000 + 1000),
          store: "PawPals Official Flagship",
          isWholesale: true,
          discountPrice: null,
          tiers: [
            {
              label: `${f.moq}+ Unit`,
              min: f.moq,
              max: null,
              price: f.wholesalePrice,
            },
          ],
          rating: "4.5",
          badge: "New",
          image:
            f.image ||
            "https://placehold.co/600x600/F8F6F0/174C43?text=" +
              encodeURIComponent(f.name.slice(0, 20)),
          description: "Produk baru dari admin.",
        });
        this.showToast("Produk baru ditambahkan.");
      }
      this.adminProductModal = false;
      this.saveState();
    },
    approveWithdrawal(w) {
      w.status = "Disetujui";
      this.saveState();
      this.showToast(`Penarikan ${w.id} disetujui.`);
    },
    rejectWithdrawal(w) {
      const reason = prompt("Alasan penolakan:") || "Tidak memenuhi syarat";
      w.status = "Ditolak";
      w.reason = reason;
      this.affiliateData.commission += w.amount;
      this.saveState();
      this.showToast(`Penarikan ${w.id} ditolak.`, "error");
    },
    adminDeleteProduct(id) {
      if (!confirm("Hapus produk dari marketplace?")) return;
      this.products = this.products.filter((p) => p.id !== id);
      this.saveState();
      this.showToast("Produk dihapus.");
    },

    // ============ UTIL ============
    renderDemoQr() {
      const el = document.getElementById("demoQrisCanvas");
      if (!el) return;
      el.innerHTML = "";
      this.qrRenderError = "";
      if (typeof QRCode === "undefined") {
        this.qrRenderError = "Pustaka QR belum siap.";
        return;
      }
      try {
        new QRCode(el, {
          text: `PAWPALS-DEMO-${this.paymentReference}`,
          width: 160,
          height: 160,
        });
      } catch (e) {
        this.qrRenderError = "Gagal render QR.";
      }
    },
    addSamplePet() {
      const emojis = ["🐱", "🐶", "🐰", "🐦"];
      this.myPets.push({
        name: "Anabul " + (this.myPets.length + 1),
        breed: "Mixed Breed",
        age: "1 tahun",
        emoji: emojis[this.myPets.length % emojis.length],
        diet: "Regular",
      });
      this.showToast("Anabul baru ditambahkan.");
    },
    copyVoucher(code) {
      navigator.clipboard?.writeText(code);
      this.showToast(`Voucher ${code} disalin!`);
    },
    nowStr() {
      const d = new Date();
      const pad = (n) => String(n).padStart(2, "0");
      return (
        d.getFullYear() +
        "-" +
        pad(d.getMonth() + 1) +
        "-" +
        pad(d.getDate()) +
        " " +
        pad(d.getHours()) +
        ":" +
        pad(d.getMinutes())
      );
    },
    formatRupiah(num) {
      if (num === null || num === undefined) return "Rp 0";
      return "Rp " + Number(num).toLocaleString("id-ID");
    },
    showToast(message, type = "success") {
      this.toast = { show: true, message, type };
      this.$nextTick(() => lucide.createIcons());
      clearTimeout(this._toastTimer);
      this._toastTimer = setTimeout(() => {
        this.toast.show = false;
      }, 3000);
    },
  };
}
