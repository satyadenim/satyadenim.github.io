/* =====================================================================
   SATYA DENIM — PRODUCTS / STYLES
   ---------------------------------------------------------------------
   ✅ Image paths now point to your REAL photos in  images/content/
      (front view = main image; back/detail kept in `views` for a
       future gallery — harmless today).
   ✅ WASH_SWATCH gives every wash button its colour square.
      Products have no per-wash photos yet, so clicking a wash applies
      the CSS colour tint (see WASH_FILTER in app.js). Add an `images{}`
      map to any product later for true per-wash photos.
   ===================================================================== */

const CATEGORIES = ["Jeans", "Shirts", "Jackets", "Custom Fit", "Collection"];

/* Colour palette for wash squares (hex). Add any new wash names you use. */
const WASH_SWATCH = {
  "Dark Wash":   "#26364d",
  "Medium Wash": "#3f6fa1",
  "Light Blue":  "#8fb4d6",
  "Vintage Blue":"#5b86b0",
  "Raw Blue":    "#20344f",
  "Black":       "#1a1a1a",
  "Grey Wash":   "#6b7280",
  "White":       "#eef1f5",
  "Any wash — ask us": "#c9a15a",

};

const PRODUCTS = [
  // ---------------- Men JEANS ----------------
  { name: "Classic Straight Jeans", price: 900, category: "Jeans", gender: "Men",
    image: "images/content/jeans1-front.jpg", tag: "Bestseller",
    views: { front: "images/content/jeans1-front.jpg", back: "images/content/jeans1-back.jpg", detail: "images/content/jeans1-detail.jpg" },
    washes: ["Dark Wash", "Medium Wash", "Black", "White", "Raw Blue"], 
    waists: [28,30,32,34,36,38,40], lengths: [30,32,34,36,38,40], allowCustom: true },

  { name: "Classic Baggy Jeans", price: 1050, category: "Jeans", gender: "Men",
    image: "images/content/jeans1-front.jpg", tag: "Bestseller",
    views: { front: "images/content/jeans1-front.jpg", back: "images/content/jeans1-back.jpg", detail: "images/content/jeans1-detail.jpg" },
    washes: ["Dark Wash", "Medium Wash", "Black", "White", "Raw Blue"], 
    waists: [28,30,32,34,36,38,40], lengths: [30,32,34,36,38,40], allowCustom: true }, 
    
  { name: "Flared Jeans", price: 1050, category: "Jeans", gender: "Men",
    image: "images/content/jeans1-front.jpg", tag: "Bestseller",
    views: { front: "images/content/jeans1-front.jpg", back: "images/content/jeans1-back.jpg", detail: "images/content/jeans1-detail.jpg" },
    washes: ["Dark Wash", "Medium Wash", "Black", "White", "Raw Blue"], 
    waists: [28,30,32,34,36,38,40], lengths: [30,32,34,36,38,40], allowCustom: true },
    
  { name: "High Waist Jeans", price: 1050, category: "Jeans", gender: "Men",
    image: "images/content/jeans1-front.jpg", tag: "Bestseller",
    views: { front: "images/content/jeans1-front.jpg", back: "images/content/jeans1-back.jpg", detail: "images/content/jeans1-detail.jpg" },
    washes: ["Dark Wash", "Medium Wash", "Black", "White", "Raw Blue"], 
    waists: [28,30,32,34,36,38,40], lengths: [30,32,34,36,38,40], allowCustom: true },      
  
  { name: "Classic BootCut Jeans", price: 650, category: "Jeans", gender: "Men",
    image: "images/content/jeans1-front.jpg", tag: "Bestseller",
    views: { front: "images/content/jeans1-front.jpg", back: "images/content/jeans1-back.jpg", detail: "images/content/jeans1-detail.jpg" },
    washes: ["Dark Wash", "Medium Wash", "Black", "White", "Raw Blue"], 
    waists: [28,30,32,34,36,38,40], lengths: [30,32,34,36,38,40], allowCustom: true },

  { name: "Washed Jeans", price: 1100, category: "Jeans", gender: "Men",
    image: "images/content/jeans2-front.jpg", tag: "Bestseller",
    views: { front: "images/content/jeans2-front.jpg", back: "images/content/jeans2-back.jpg", detail: "images/content/jeans2-detail.jpg" },
    washes: ["Dark Wash", "Medium Wash", "Black", "White", "Raw Blue"], 
    waists: [28,30,32,34,36,38,40], lengths: [30,32,34,36,38,40], allowCustom: true }, 

  { name: "Classic Slim Fit Jeans", price: 950, category: "Jeans", gender: "Men",
    image: "images/content/jeans2-front.jpg", tag: "Bestseller",
    views: { front: "images/content/jeans2-front.jpg", back: "images/content/jeans2-back.jpg", detail: "images/content/jeans2-detail.jpg" },
    washes: ["Dark Wash", "Medium Wash", "Black", "White", "Raw Blue"], 
    waists: [28,30,32,34,36,38,40], lengths: [30,32,34,36,38,40], allowCustom: true },  

  { name: "Classic Cargo Jeans", price: 1250, category: "Jeans", gender: "Men",
    image: "images/content/jeans2-front.jpg", tag: "Bestseller",
    views: { front: "images/content/jeans2-front.jpg", back: "images/content/jeans2-back.jpg", detail: "images/content/jeans2-detail.jpg" },
    washes: ["Dark Wash", "Medium Wash", "Black", "White", "Raw Blue"], 
    waists: [28,30,32,34,36,38,40], lengths: [30,32,34,36,38,40], allowCustom: true },  

  { name: "Tone Jeans", price: 750, category: "Jeans", gender: "Men",
    image: "images/content/jeans2-front.jpg", tag: "Bestseller",
    views: { front: "images/content/jeans2-front.jpg", back: "images/content/jeans2-back.jpg", detail: "images/content/jeans2-detail.jpg" },
    washes: ["Dark Wash", "Medium Wash", "Black", "White", "Raw Blue"], 
    waists: [28,30,32,34,36,38,40], lengths: [30,32,34,36,38,40], allowCustom: true },
  
  { name: "Washed Cotton Casual Trouser", price: 750, category: "Jeans", gender: "Men",
    image: "images/content/jeans2-front.jpg", tag: "Bestseller",
    views: { front: "images/content/jeans2-front.jpg", back: "images/content/jeans2-back.jpg", detail: "images/content/jeans2-detail.jpg" },
    washes: ["Dark Wash", "Medium Wash", "Black", "White", "Raw Blue"], 
    waists: [28,30,32,34,36,38,40], lengths: [30,32,34,36,38,40], allowCustom: true },  

  // ---------------- Woman JEANS ----------------
  { name: "Skinny Jeans", price: 999, category: "Jeans", gender: "Women",
    image: "images/content/skinny-front.jpg", tag: "New",
    views: { front: "images/content/skinny-front.jpg", back: "images/content/skinny-back.jpg", detail: "images/content/skinny-detail.jpg" },
    washes: ["Dark Wash", "Medium Wash", "Black", "White", "Raw Blue"],
    waists: [28,30,32,34,36,38,40], lengths: [30,32,34,36,38,40], allowCustom: true },

  { name: "Slim Fit Jeans", price: 999, category: "Jeans", gender: "Women",
    image: "images/content/skinny-front.jpg", tag: "New",
    views: { front: "images/content/skinny-front.jpg", back: "images/content/skinny-back.jpg", detail: "images/content/skinny-detail.jpg" },
    washes: ["Dark Wash", "Medium Wash", "Black", "White", "Raw Blue"],
    waists: [28,30,32,34,36,38,40], lengths: [30,32,34,36,38,40], allowCustom: true },

  { name: "Straight Jeans", price: 999, category: "Jeans", gender: "Women",
    image: "images/content/skinny-front.jpg", tag: "New",
    views: { front: "images/content/skinny-front.jpg", back: "images/content/skinny-back.jpg", detail: "images/content/skinny-detail.jpg" },
    washes: ["Dark Wash", "Medium Wash", "Black", "White", "Raw Blue"],
    waists: [28,30,32,34,36,38,40], lengths: [30,32,34,36,38,40], allowCustom: true },

  { name: "Patched Jeans", price: 999, category: "Jeans", gender: "Women",
    image: "images/content/skinny-front.jpg", tag: "New",
    views: { front: "images/content/skinny-front.jpg", back: "images/content/skinny-back.jpg", detail: "images/content/skinny-detail.jpg" },
    washes: ["Dark Wash", "Medium Wash", "Black", "White", "Raw Blue"],
    waists: [28,30,32,34,36,38,40], lengths: [30,32,34,36,38,40], allowCustom: true },  
    
  { name: "Ruffle Jeans", price: 999, category: "Jeans", gender: "Women",
    image: "images/content/skinny-front.jpg", tag: "New",
    views: { front: "images/content/skinny-front.jpg", back: "images/content/skinny-back.jpg", detail: "images/content/skinny-detail.jpg" },
    washes: ["Dark Wash", "Medium Wash", "Black", "White", "Raw Blue"],
    waists: [28,30,32,34,36,38,40], lengths: [30,32,34,36,38,40], allowCustom: true },
    
  { name: "Boyfriend/Blogged Jeans", price: 999, category: "Jeans", gender: "Women",
    image: "images/content/skinny-front.jpg", tag: "New",
    views: { front: "images/content/skinny-front.jpg", back: "images/content/skinny-back.jpg", detail: "images/content/skinny-detail.jpg" },
    washes: ["Dark Wash", "Medium Wash", "Black", "White", "Raw Blue"],
    waists: [28,30,32,34,36,38,40], lengths: [30,32,34,36,38,40], allowCustom: true },    
    
  { name: "Baggy Jeans", price: 999, category: "Jeans", gender: "Women",
    image: "images/content/skinny-front.jpg", tag: "New",
    views: { front: "images/content/skinny-front.jpg", back: "images/content/skinny-back.jpg", detail: "images/content/skinny-detail.jpg" },
    washes: ["Dark Wash", "Medium Wash", "Black", "White", "Raw Blue"],
    waists: [28,30,32,34,36,38,40], lengths: [30,32,34,36,38,40], allowCustom: true }, 
    
  { name: "Wide Leg Jeans", price: 999, category: "Jeans", gender: "Women",
    image: "images/content/skinny-front.jpg", tag: "New",
    views: { front: "images/content/skinny-front.jpg", back: "images/content/skinny-back.jpg", detail: "images/content/skinny-detail.jpg" },
    washes: ["Dark Wash", "Medium Wash", "Black", "White", "Raw Blue"],
    waists: [28,30,32,34,36,38,40], lengths: [30,32,34,36,38,40], allowCustom: true },
    
  { name: "Flared Jeans", price: 999, category: "Jeans", gender: "Women",
    image: "images/content/skinny-front.jpg", tag: "New",
    views: { front: "images/content/skinny-front.jpg", back: "images/content/skinny-back.jpg", detail: "images/content/skinny-detail.jpg" },
    washes: ["Dark Wash", "Medium Wash", "Black", "White", "Raw Blue"],
    waists: [28,30,32,34,36,38,40], lengths: [30,32,34,36,38,40], allowCustom: true },
    
  { name: "BootCut Jeans", price: 999, category: "Jeans", gender: "Women",
    image: "images/content/skinny-front.jpg", tag: "New",
    views: { front: "images/content/skinny-front.jpg", back: "images/content/skinny-back.jpg", detail: "images/content/skinny-detail.jpg" },
    washes: ["Dark Wash", "Medium Wash", "Black", "White", "Raw Blue"],
    waists: [28,30,32,34,36,38,40], lengths: [30,32,34,36,38,40], allowCustom: true },    

  { name: "Balloon Jeans", price: 999, category: "Jeans", gender: "Women",
    image: "images/content/skinny-front.jpg", tag: "New",
    views: { front: "images/content/skinny-front.jpg", back: "images/content/skinny-back.jpg", detail: "images/content/skinny-detail.jpg" },
    washes: ["Dark Wash", "Medium Wash", "Black", "White", "Raw Blue"],
    waists: [28,30,32,34,36,38,40], lengths: [30,32,34,36,38,40], allowCustom: true },

  { name: "Bell Bottom Jeans", price: 999, category: "Jeans", gender: "Women",
    image: "images/content/skinny-front.jpg", tag: "New",
    views: { front: "images/content/skinny-front.jpg", back: "images/content/skinny-back.jpg", detail: "images/content/skinny-detail.jpg" },
    washes: ["Dark Wash", "Medium Wash", "Black", "White", "Raw Blue"],
    waists: [28,30,32,34,36,38,40], lengths: [30,32,34,36,38,40], allowCustom: true },    

  { name: "Mom Fit / High Waist Jeans", price: 999, category: "Jeans", gender: "Women",
    image: "images/content/mom-front.jpg", tag: "",
    views: { front: "images/content/mom-front.jpg", back: "images/content/mom-back.jpg", detail: "images/content/mom-detail.jpg" },
    washes: ["Dark Wash", "Medium Wash", "Black", "White", "Raw Blue"],
    waists: [28,30,32,34,36,38,40], lengths: [30,32,34,36,38,40], allowCustom: true },

  { name: "Low Waist Jeans", price: 999, category: "Jeans", gender: "Women",
    image: "images/content/mom-front.jpg", tag: "",
    views: { front: "images/content/mom-front.jpg", back: "images/content/mom-back.jpg", detail: "images/content/mom-detail.jpg" },
    washes: ["Dark Wash", "Medium Wash", "Black", "White", "Raw Blue"],
    waists: [28,30,32,34,36,38,40], lengths: [30,32,34,36,38,40], allowCustom: true },    
  
  { name: "Washed Cotton Casual Trouser", price: 850, category: "Jeans", gender: "Women",
    image: "images/content/jeans2-front.jpg", tag: "Bestseller",
    views: { front: "images/content/jeans2-front.jpg", back: "images/content/jeans2-back.jpg", detail: "images/content/jeans2-detail.jpg" },
    washes: ["Dark Wash", "Medium Wash", "Black", "White", "Raw Blue"], 
    waists: [28,30,32,34,36,38,40], lengths: [30,32,34,36,38,40], allowCustom: true },
    
  { name: "Classic Cargo Jeans", price: 1250, category: "Jeans", gender: "Women",
    image: "images/content/jeans2-front.jpg", tag: "Bestseller",
    views: { front: "images/content/jeans2-front.jpg", back: "images/content/jeans2-back.jpg", detail: "images/content/jeans2-detail.jpg" },
    washes: ["Dark Wash", "Medium Wash", "Black", "White", "Raw Blue"], 
    waists: [28,30,32,34,36,38,40], lengths: [30,32,34,36,38,40], allowCustom: true },    

  // ---------------- Men SHIRTS ----------------
  { name: "Denim Button-Up Shirt", price: 950, category: "Shirts", gender: "Men",
    image: "images/content/shirt1-front.jpg", tag: "New",
    views: { front: "images/content/shirt1-front.jpg", back: "images/content/shirt1-back.jpg", detail: "images/content/shirt1-detail.jpg" },
    washes: ["Medium Wash", "Dark Wash", "Black"], 
    sizes: ["S","M","L","XL","XXL"], allowCustom: true },

  { name: "Washed Cotton Casual Shirt", price: 850, category: "Shirts", gender: "Men",
    image: "images/content/washedshirt-front.jpg", tag: "",
    views: { front: "images/content/washedshirt-front.jpg", back: "images/content/washedshirt-back.jpg", detail: "images/content/washedshirt-detail.jpg" },
    washes: ["Light Blue", "Grey Wash"], 
    sizes: ["S","M","L","XL","XXL"], allowCustom: true },

  // ---------------- Woman SHIRTS ----------------    
  { name: "Fitted Denim Shirt", price: 950, category: "Shirts", gender: "Women",
    image: "images/content/fittedshirt-front.jpg", tag: "",
    views: { front: "images/content/fittedshirt-front.jpg", back: "images/content/fittedshirt-back.jpg", detail: "images/content/fittedshirt-detail.jpg" },
    washes: ["Light Blue", "Medium Wash", "White"], sizes: ["XS","S","M","L","XL"], allowCustom: true },
  
  { name: "Washed Cotton Casual Shirt", price: 850, category: "Shirts", gender: "Women",
    image: "images/content/washedshirt-front.jpg", tag: "",
    views: { front: "images/content/washedshirt-front.jpg", back: "images/content/washedshirt-back.jpg", detail: "images/content/washedshirt-detail.jpg" },
    washes: ["Light Blue", "Grey Wash"], sizes: ["S","M","L","XL","XXL"], allowCustom: true },

  // ---------------- Men JACKETS ----------------
  { name: "Denim Trucker Jacket", price: 1350, category: "Jackets", gender: "Men",
    image: "images/content/trucker-front.jpg", tag: "New",
    views: { front: "images/content/trucker-front.jpg", back: "images/content/trucker-back.jpg", detail: "images/content/trucker-detail.jpg" },
    washes: ["Medium Wash", "Dark Wash", "Black"], 
    sizes: ["S","M","L","XL","XXL"], allowCustom: true },

    // ---------------- Woman JACKETS ----------------
  { name: "Oversized Denim Jacket", price: 1350, category: "Jackets", gender: "Women",
    image: "images/content/jacket2-front.jpg", tag: "Bestseller",
    views: { front: "images/content/jacket2-front.jpg", back: "images/content/jacket2-back.jpg", detail: "images/content/jacket2-detail.jpg" },
    washes: ["Light Blue", "Vintage Blue"], sizes: ["S","M","L","XL"], allowCustom: true },

  // ---------------- CUSTOM FIT ----------------
  { name: "Custom Fit Jeans", price: 1100, category: "Custom Fit", gender: "Men",
    image: "images/content/tailored-front.jpg",
    views: { front: "images/content/tailored-front.jpg", back: "images/content/tailored-back.jpg", detail: "images/content/tailored-detail.jpg" },
    tag: "Made to Order",
    washes: ["Dark Wash", "Medium Wash", "Raw Blue", "Black"], allowCustom: true },

  { name: "Custom Fit Shirt", price: 900, category: "Custom Fit", gender: "Men",
    image: "images/content/tailored-front.jpg",
    views: { front: "images/content/tailored-front.jpg", back: "images/content/tailored-back.jpg", detail: "images/content/tailored-detail.jpg" },
    tag: "Made to Order",
    washes: ["Dark Wash", "Medium Wash", "Raw Blue", "Black"], allowCustom: true },
    
  { name: "Custom Fit Jeans", price: 1100, category: "Custom Fit", gender: "Women",
    image: "images/content/tailored-front.jpg",
    views: { front: "images/content/tailored-front.jpg", back: "images/content/tailored-back.jpg", detail: "images/content/tailored-detail.jpg" },
    tag: "Made to Order",
    washes: ["Dark Wash", "Medium Wash", "Raw Blue", "Black"], allowCustom: true },    

  { name: "Custom Fit Shirt", price: 600, category: "Custom Fit", gender: "Women",
    image: "images/content/customshirt-front.jpg", tag: "Made to Order",
    views: { front: "images/content/customshirt-front.jpg", back: "images/content/customshirt-back.jpg", detail: "images/content/customshirt-detail.jpg" },
    washes: ["Any wash — ask us"], allowCustom: true },
  
  // ---------------- COLLECTION ----------------
  // Replace with dedicated coll-j1-*.jpg / coll-s1-*.jpg photos when uploaded.
  { name: "Hustler Jeans", price: 1000, category: "Collection", gender: "Men",
    image: "images/content/jeans2-front.jpg", tag: "On-Demand",
    views: { front: "images/content/jeans2-front.jpg", back: "images/content/jeans2-back.jpg", detail: "images/content/jeans2-detail.jpg" },
    washes: ["Any wash — ask us"], allowCustom: true },

  { name: "Customized-DShirt", price: 800, category: "Collection", gender: "Men",
    image: "images/content/customshirt-front.jpg", tag: "On-Demand",
    views: { front: "images/content/customshirt-front.jpg", back: "images/content/customshirt-back.jpg", detail: "images/content/customshirt-detail.jpg" },
    washes: ["Any wash — ask us"], allowCustom: true },
];

/* ---- SIZE GUIDE (used by size-guide.html), inches ---- */
const SIZE_GUIDE = {
  Men: {
    jeans: { cols: ["Waist Size","Waist (in)","Hip (in)","Inseam / Length (in)"],
      rows: [["28","28–29","35","30 / 32 / 34"],["30","30–31","37","30 / 32 / 34"],["32","32–33","39","30 / 32 / 34"],["34","34–35","41","30 / 32 / 34"],["36","36–37","43","30 / 32 / 34"],["38","38–39","45","32 / 34"],["40","40–41","47","32 / 34"]] },
    tops: { cols: ["Size","Chest (in)","Waist (in)","Shoulder (in)"],
      rows: [["S","36–38","30–32","17"],["M","38–40","32–34","18"],["L","40–42","34–36","19"],["XL","42–44","36–38","20"],["XXL","44–46","38–40","21"]] },
  },
  Women: {
    jeans: { cols: ["Waist Size","Waist (in)","Hip (in)","Inseam / Length (in)"],
      rows: [["24","24–25","34","30 / 32"],["26","26–27","36","30 / 32"],["28","28–29","38","30 / 32"],["30","30–31","40","30 / 32"],["32","32–33","42","30 / 32"],["34","34–35","44","30 / 32"]] },
    tops: { cols: ["Size","Bust (in)","Waist (in)","Hip (in)"],
      rows: [["XS","31–32","24–25","34–35"],["S","33–34","26–27","36–37"],["M","35–36","28–29","38–39"],["L","37–39","30–32","40–42"],["XL","40–42","33–35","43–45"]] },
  },
};
