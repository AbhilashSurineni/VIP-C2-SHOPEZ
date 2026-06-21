const Product = require('../models/productModel');

// ─── Seed data with flat product attributes (32 items) ────────────────────────
const seedProductsList = [
  {
    title: "Iphone 12",
    category: "mobiles",
    gender: "Unisex",
    price: 79999,
    discount: 15,
    mainImg: "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=600&auto=format&fit=crop&q=80",
    description: "Apple iPhone 12 with 8GB RAM, dual cameras, Super Retina XDR display, A14 Bionic chip, and 5G connectivity.",
    carousel: [],
    sizes: ["128GB", "256GB"]
  },
  {
    title: "Realme buds",
    category: "Electronics",
    gender: "Unisex",
    price: 3999,
    discount: 35,
    mainImg: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=600&auto=format&fit=crop&q=80",
    description: "TWS buds with 10.2mm dynamic drivers, ANC (Active Noise Cancellation), 30-hour battery life, and sweat-proofing.",
    carousel: [],
    sizes: ["Standard"]
  },
  {
    title: "MRF cricket bat",
    category: "Sports-Equipment",
    gender: "Unisex",
    price: 1699,
    discount: 23,
    mainImg: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=600&auto=format&fit=crop&q=80",
    description: "Popular willow wood cricket bat from MRF. Suitable for all format plays in all weather conditions.",
    carousel: [],
    sizes: ["S", "M", "L"]
  },
  {
    title: "Nike Air Max Sneakers",
    category: "Fashion",
    gender: "Men",
    price: 12999,
    discount: 10,
    mainImg: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&auto=format&fit=crop&q=80",
    description: "Nike Air Max running and lifestyle sneakers featuring visible Air cushioning and breathable fabric mesh.",
    carousel: [],
    sizes: ["7", "8", "9", "10"]
  },
  {
    title: "Organic Green Tea",
    category: "Groceries",
    gender: "Unisex",
    price: 499,
    discount: 5,
    mainImg: "https://images.unsplash.com/photo-1597481499750-3e6b22637e12?w=600&auto=format&fit=crop&q=80",
    description: "Pure organic hand-picked green tea leaves from Himalayan gardens. Rich in antioxidants and wellness benefits.",
    carousel: [],
    sizes: ["250g", "500g"]
  },
  {
    title: "OnePlus Nord CE",
    category: "mobiles",
    gender: "Unisex",
    price: 24999,
    discount: 10,
    mainImg: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=600&auto=format&fit=crop&q=80",
    description: "Core Edition OnePlus device with 90Hz AMOLED display, 64MP triple camera, and 30W Warp Charge capability.",
    carousel: [],
    sizes: ["128GB", "256GB"]
  },
  {
    title: "Sony WH-1000XM4",
    category: "Electronics",
    gender: "Unisex",
    price: 29999,
    discount: 20,
    mainImg: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=80",
    description: "Industry-leading wireless active noise-cancelling headphones. Immersive spatial audio and 30 hours battery.",
    carousel: [],
    sizes: ["Standard"]
  },
  {
    title: "Spalding Basketball",
    category: "Sports-Equipment",
    gender: "Unisex",
    price: 2499,
    discount: 15,
    mainImg: "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=600&auto=format&fit=crop&q=80",
    description: "Official indoor/outdoor composite leather basketball. Offers superior grip and bounce retention.",
    carousel: [],
    sizes: ["Size 7"]
  },
  {
    title: "Zara Linen Shirt",
    category: "Fashion",
    gender: "Men",
    price: 3499,
    discount: 15,
    mainImg: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&auto=format&fit=crop&q=80",
    description: "Premium French flax linen shirt. Breezy structure styled for summer outings and casual settings.",
    carousel: [],
    sizes: ["M", "L", "XL"]
  },
  {
    title: "Premium Cashew Nuts",
    category: "Groceries",
    gender: "Unisex",
    price: 899,
    discount: 10,
    mainImg: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600&auto=format&fit=crop&q=80",
    description: "Super large, vacuum-packed crispy Cashew nuts. Cleaned and processed without preservatives.",
    carousel: [],
    sizes: ["500g"]
  },
  {
    title: "Samsung Galaxy S23",
    category: "mobiles",
    gender: "Unisex",
    price: 74999,
    discount: 12,
    mainImg: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=600&auto=format&fit=crop&q=80",
    description: "Samsung Galaxy flagship phone with 50MP triple camera system, Snapdragon 8 Gen 2 processor, and sleek body.",
    carousel: [],
    sizes: ["256GB"]
  },
  {
    title: "Dell UltraSharp Monitor",
    category: "Electronics",
    price: 35999,
    discount: 15,
    mainImg: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=600&auto=format&fit=crop&q=80",
    description: "Dell 27-inch 4K monitor. Offers color-accurate visual rendering, USB-C hub connectivity, and height adjustments.",
    carousel: [],
    sizes: ["27-inch"]
  },
  {
    title: "Nivia Football",
    category: "Sports-Equipment",
    gender: "Unisex",
    price: 1199,
    discount: 20,
    mainImg: "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=600&auto=format&fit=crop&q=80",
    description: "Nivia hand-stitched professional football. Multi-layer backing construction for true flight stability.",
    carousel: [],
    sizes: ["Size 5"]
  },
  {
    title: "H&M Summer Dress",
    category: "Fashion",
    gender: "Women",
    price: 2499,
    discount: 20,
    mainImg: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&auto=format&fit=crop&q=80",
    description: "Flowy sustainable floral summer dress. Made of breathable organic cotton fabric blends.",
    carousel: [],
    sizes: ["S", "M", "L"]
  },
  {
    title: "Extra Virgin Olive Oil",
    category: "Groceries",
    gender: "Unisex",
    price: 1499,
    discount: 8,
    mainImg: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=600&auto=format&fit=crop&q=80",
    description: "Cold-pressed extra virgin olive oil imported from Spain. Highly suitable for healthy salad dressings.",
    carousel: [],
    sizes: ["1 Liter"]
  },
  {
    title: "Google Pixel 7",
    category: "mobiles",
    gender: "Unisex",
    price: 59999,
    discount: 15,
    mainImg: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&auto=format&fit=crop&q=80",
    description: "Google Pixel phone with advanced Tensor G2 chip, clean Android UI, and high-performance photographic software.",
    carousel: [],
    sizes: ["128GB"]
  },
  {
    title: "HP Sprocket Photo Printer",
    category: "Electronics",
    gender: "Unisex",
    price: 8999,
    discount: 25,
    mainImg: "https://images.unsplash.com/photo-1584269600464-37b1b58a9fe7?w=600&auto=format&fit=crop&q=80",
    description: "Pocket-sized instant photo printer. Uses Zero Ink technology to print custom sticky stickers from phones.",
    carousel: [],
    sizes: ["Standard"]
  },
  {
    title: "Yonex Badminton Racket",
    category: "Sports-Equipment",
    gender: "Unisex",
    price: 3499,
    discount: 30,
    mainImg: "https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=600&auto=format&fit=crop&q=80",
    description: "Lightweight Yonex graphite badminton racket. High-tension string alignment for powerful smashing shots.",
    carousel: [],
    sizes: ["Standard"]
  },
  {
    title: "Levi's 501 Original Jeans",
    category: "Fashion",
    gender: "Men",
    price: 4599,
    discount: 10,
    mainImg: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&auto=format&fit=crop&q=80",
    description: "Classic Levis 501 jeans with straight fit, copper button fly detail, and tough raw cotton denim structure.",
    carousel: [],
    sizes: ["30", "32", "34", "36"]
  },
  {
    title: "Organic Honey",
    category: "Groceries",
    gender: "Unisex",
    price: 399,
    discount: 5,
    mainImg: "https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=600&auto=format&fit=crop&q=80",
    description: "Unfiltered organic honey harvested from forest beehives. Zero added sugars or corn syrups.",
    carousel: [],
    sizes: ["500g"]
  },
  {
    title: "iPhone 14 Pro",
    category: "mobiles",
    gender: "Unisex",
    price: 129999,
    discount: 10,
    mainImg: "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=600&auto=format&fit=crop&q=80",
    description: "iPhone 14 Pro featuring Dynamic Island display, 48MP primary camera sensor, and A16 Bionic processor.",
    carousel: [],
    sizes: ["128GB", "256GB"]
  },
  {
    title: "Logitech MX Master 3S",
    category: "Electronics",
    gender: "Unisex",
    price: 9499,
    discount: 10,
    mainImg: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=600&auto=format&fit=crop&q=80",
    description: "Premium ergonomic office productivity mouse. Features electromagnetic scroll and silent clicks.",
    carousel: [],
    sizes: ["Standard"]
  },
  {
    title: "Quechua Hiking Backpack",
    category: "Sports-Equipment",
    gender: "Unisex",
    price: 4999,
    discount: 15,
    mainImg: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&auto=format&fit=crop&q=80",
    description: "Waterproof 40L hiking pack. Equipped with ventilation straps, rain covers, and side poles slots.",
    carousel: [],
    sizes: ["40L"]
  },
  {
    title: "Biba Anarkali Salwar Suit",
    category: "Fashion",
    gender: "Women",
    price: 5999,
    discount: 25,
    mainImg: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600&auto=format&fit=crop&q=80",
    description: "Stunning handcrafted ethnic Anarkali suit with block-print motifs and matching cotton dupatta.",
    carousel: [],
    sizes: ["S", "M", "L", "XL"]
  },
  {
    title: "Basmati Rice 5kg",
    category: "Groceries",
    gender: "Unisex",
    price: 749,
    discount: 12,
    mainImg: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=600&auto=format&fit=crop&q=80",
    description: "Super long grain aged Basmati rice. Delivers rich natural aroma and soft texture on cooking.",
    carousel: [],
    sizes: ["5kg"]
  },
  {
    title: "Redmi Note 12 Pro",
    category: "mobiles",
    gender: "Unisex",
    price: 21999,
    discount: 18,
    mainImg: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=600&auto=format&fit=crop&q=80",
    description: "Redmi phone with 120Hz refresh rate display, 50MP Sony IMX766 primary camera, and 67W charging.",
    carousel: [],
    sizes: ["128GB"]
  },
  {
    title: "Keychron K2 Keyboard",
    category: "Electronics",
    gender: "Unisex",
    price: 7999,
    discount: 12,
    mainImg: "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=600&auto=format&fit=crop&q=80",
    description: "Keychron K2 wireless mechanical keyboard with blue tactile clicky switches and RGB backlight patterns.",
    carousel: [],
    sizes: ["Standard"]
  },
  {
    title: "Speedo Swimming Goggles",
    category: "Sports-Equipment",
    gender: "Unisex",
    price: 1299,
    discount: 10,
    mainImg: "https://images.unsplash.com/photo-1519183071298-a2962feb14f4?w=600&auto=format&fit=crop&q=80",
    description: "Anti-fog wide-view swimming goggles. Silicone seals ensure a leak-proof, comfortable fit around eyes.",
    carousel: [],
    sizes: ["Standard"]
  },
  {
    title: "FabIndia Cotton Saree",
    category: "Fashion",
    gender: "Women",
    price: 3999,
    discount: 15,
    mainImg: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600&auto=format&fit=crop&q=80",
    description: "Fabindia pure handwoven cotton saree. Features traditional border designs and patterns.",
    carousel: [],
    sizes: ["Free Size"]
  },
  {
    title: "Premium Almonds 1kg",
    category: "Groceries",
    gender: "Unisex",
    price: 1199,
    discount: 10,
    mainImg: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600&auto=format&fit=crop&q=80",
    description: "High quality California almonds. Loaded with nutrients, vitamin E, and dietary fiber.",
    carousel: [],
    sizes: ["1kg"]
  },
  {
    title: "Realme 11 Pro",
    category: "mobiles",
    gender: "Unisex",
    price: 23999,
    discount: 15,
    mainImg: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=600&auto=format&fit=crop&q=80",
    description: "Realme phone featuring a premium leather back finish, curved AMOLED screen, and 100MP camera lens.",
    carousel: [],
    sizes: ["256GB"]
  },
  {
    title: "Decathlon Dumbbells 10kg",
    category: "Sports-Equipment",
    gender: "Unisex",
    price: 2999,
    discount: 20,
    mainImg: "https://images.unsplash.com/photo-1638536532686-d610adfc8e5c?w=600&auto=format&fit=crop&q=80",
    description: "Set of two hexagonal dumbbells (5kg each). Encased in durable rubber layers to prevent floors scratch.",
    carousel: [],
    sizes: ["10kg Set"]
  }
];

// ─── Seed if empty / updated ───────────────────────────────────────────────────
const seedIfNeeded = async () => {
  const count = await Product.countDocuments();
  const hasOldSchema = await Product.findOne({ name: { $exists: true } });
  if (count < 30 || hasOldSchema) {
    console.log(`  Clearing stale products and seeding new 32-item catalog...`);
    await Product.deleteMany({});
    await Product.insertMany(seedProductsList);
    console.log('  Seeding complete.');
  }
};

// ─── Helper: format product _id → id ──────────────────────────────────────────
const formatProduct = (p) => {
  const obj = p.toObject();
  obj.id = obj._id.toString();
  return obj;
};

// ══════════════════════════════════════════════════════════════════════════════
//  PUBLIC ROUTES
// ══════════════════════════════════════════════════════════════════════════════

// GET /api/products
const getProducts = async (req, res, next) => {
  try {
    await seedIfNeeded();
    const { category, gender, search, sortBy } = req.query;
    let filter = {};

    // Support array filters or comma-separated lists for categories/gender
    if (category) {
      const categoriesArray = Array.isArray(category) 
        ? category 
        : category.split(',').map(c => c.trim());
      filter.category = { $in: categoriesArray.map(c => new RegExp(`^${c}$`, 'i')) };
    }

    if (gender) {
      const gendersArray = Array.isArray(gender) 
        ? gender 
        : gender.split(',').map(g => g.trim());
      filter.gender = { $in: gendersArray.map(g => new RegExp(`^${g}$`, 'i')) };
    }

    if (search) {
      filter.$or = [
        { title: { $regex: new RegExp(search, 'i') } },
        { description: { $regex: new RegExp(search, 'i') } }
      ];
    }

    let products = await Product.find(filter);

    // Apply sorting logic
    if (sortBy === 'Popular') {
      // Sort by rating (we don't have rating field in Schema.js, so fallback to discount high-to-low or default)
      products.sort((a, b) => b.discount - a.discount);
    } else if (sortBy === 'priceLowHigh') {
      products.sort((a, b) => {
        const finalA = a.price - (a.price * (a.discount / 100));
        const finalB = b.price - (b.price * (b.discount / 100));
        return finalA - finalB;
      });
    } else if (sortBy === 'priceHighLow') {
      products.sort((a, b) => {
        const finalA = a.price - (a.price * (a.discount / 100));
        const finalB = b.price - (b.price * (b.discount / 100));
        return finalB - finalA;
      });
    } else if (sortBy === 'Discount') {
      products.sort((a, b) => b.discount - a.discount);
    }

    res.status(200).json(products.map(formatProduct));
  } catch (error) {
    next(error);
  }
};

// GET /api/products/:id
const getProductById = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found.' });
    }
    res.status(200).json(formatProduct(product));
  } catch (error) {
    next(error);
  }
};

// ══════════════════════════════════════════════════════════════════════════════
//  ADMIN ROUTES
// ══════════════════════════════════════════════════════════════════════════════

// POST /api/products  (Admin)
const createProduct = async (req, res, next) => {
  try {
    const { title, category, gender, price, discount, mainImg, description, sizes } = req.body;

    if (!title || !category || !price || !mainImg || !description) {
      return res.status(400).json({ message: 'Title, category, price, mainImg, and description are required.' });
    }

    const product = new Product({
      title,
      category,
      gender: gender || 'Unisex',
      price,
      discount: discount || 0,
      mainImg,
      description,
      sizes: sizes || []
    });

    const saved = await product.save();
    res.status(201).json({
      message: 'Product created successfully!',
      product: formatProduct(saved)
    });
  } catch (error) {
    next(error);
  }
};

// PUT /api/products/:id  (Admin)
const updateProduct = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found.' });
    }

    const fields = ['title', 'category', 'gender', 'price', 'discount', 'mainImg', 'description', 'carousel', 'sizes'];
    fields.forEach(field => {
      if (req.body[field] !== undefined) {
        product[field] = req.body[field];
      }
    });

    const updated = await product.save();
    res.status(200).json({
      message: 'Product updated successfully!',
      product: formatProduct(updated)
    });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/products/:id  (Admin)
const deleteProduct = async (req, res, next) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found.' });
    }
    res.status(200).json({ message: 'Product deleted successfully.' });
  } catch (error) {
    next(error);
  }
};

// POST /api/products/:id/reviews  (Protected user)
const addProductReview = async (req, res, next) => {
  // Stub review function, Schema.js doesn't have a reviews array in product schema
  res.status(200).json({ message: 'Reviews are handled client-side or stubbed.' });
};

module.exports = {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  addProductReview
};
