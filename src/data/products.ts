// Backend-aligned Product Interface
export interface ProductCategory {
  _id: string;
  slug: string;
  name: string;
  shortDescription: string;
  longDescription: string;
  metaTitle: string;
  metaDescription: string;
  status: "active" | "inactive";
  priority: number;
  createdAt: string;
  updatedAt: string;
}

export interface ProductDetail {
  _id?: string;
  heading: string;
  name: string;
  image?: string;
  description: string;
  features: string[];
}

export interface Product {
  _id?: string;
  id?: string; // Local ID for compatibility
  name: string;
  slug: string;
  category: ProductCategory;
  shortDescription: string;
  longDescription: string;
  mainImage?: string;
  images?: string[];
  details: ProductDetail[];
  status: "active" | "inactive";
  priority: number;
  metaTitle: string;
  metaDescription: string;
  sku?: string;
  createdAt?: string;
  updatedAt?: string;
}

// Mock Backend Category
const framelessCategory: ProductCategory = {
  _id: "69b8e202f4b25c11c2724823",
  slug: "frameless-bi-folding-sliding-systems",
  name: "Frameless Bi-folding & Sliding Systems",
  shortDescription: "Experience ultimate transparency with completely unobstructed panoramic views.",
  longDescription: "Experience ultimate transparency with our frameless glass systems engineered in Singapore. By eliminating vertical profiles, we provide completely unobstructed panoramic views ideal for luxury residences and modern commercial spaces. Tested for 100,000+ cycles with minimalist aesthetics, premium durability, and professional installation. Available in multiple finishes: Matte Black, Hairline, Polished & Satin Stainless Steel. Supports panels up to 1000mm wide × 3000mm high with customizable configurations.",
  metaTitle: "Frameless Glass Systems | Panoramic Bi-folding & Sliding Doors",
  metaDescription: "Stunning frameless glass systems for uninterrupted views. Perfect for luxury homes and high-end commercial spaces seeking a minimalist look.",
  status: "active",
  priority: 45,
  createdAt: "2026-03-17T05:09:22.659Z",
  updatedAt: "2026-03-17T05:14:11.832Z",
};

const bifoldCategory: ProductCategory = {
  _id: "69b8e202f4b25c11c2724824",
  slug: "bi-folding-doors",
  name: "Bi-Folding Doors",
  shortDescription: "Sophisticated bifold doors for seamless interior-exterior connections.",
  longDescription: "Premium aluminum bi-folding doors combining elegant design with smooth motorized operation. Tested for 50,000+ cycles with thermal insulation and weather sealing. Perfect for residential villas and commercial showrooms seeking sophisticated transitions. Features wide glass panels up to 3000mm, advanced thermal breaks, and anodized/powder-coated finishes. 24/7 emergency support and comprehensive maintenance packages included with every installation.",
  metaTitle: "Premium Bi-Folding Doors | Modern Entrance Systems",
  metaDescription: "Sophisticated bifold doors that connect interior and exterior spaces seamlessly.",
  status: "active",
  priority: 40,
  createdAt: "2026-03-17T05:09:22.659Z",
  updatedAt: "2026-03-17T05:14:11.832Z",
};

const automatedCategory: ProductCategory = {
  _id: "69b8e202f4b25c11c2724825",
  slug: "automatic-entrance-systems",
  name: "Automatic Entrance Systems",
  shortDescription: "Hands-free automated doors for enhanced accessibility.",
  longDescription: "Advanced motion-sensor activated entrance systems designed for high-traffic commercial and institutional environments. Features infrared motion detection, adjustable opening speeds, and emergency manual override. ADA & accessibility compliant with remote diagnostics capability. Ideal for hospitals, malls, offices, and healthcare facilities. Includes 24/7 emergency service support, regular preventive maintenance, and comprehensive warranty coverage for continuous operation.",
  metaTitle: "Automatic Entrance Systems | Motion Sensor Doors",
  metaDescription: "Hands-free automated door systems for accessibility and convenience.",
  status: "active",
  priority: 50,
  createdAt: "2026-03-17T05:09:22.659Z",
  updatedAt: "2026-03-17T05:14:11.832Z",
};

export const products: Product[] = [
  {
    _id: "69b8f1aaf4b25c11c2724941",
    id: "frameless-sliding-stacking",
    name: "Frameless Sliding & Stacking",
    slug: "frameless-sliding-stacking",
    category: framelessCategory,
    shortDescription: "Minimalist frameless glass partitions with slide-and-stack mobility.",
    longDescription: "Estron's Singapore-engineered frameless glass system features 100mm rails and effortless slide-and-park mechanisms. Tested for 100,000 cycles, it's perfect for showrooms and flexible office zones.",
    mainImage: "/assets/image/about1.png",
    images: ["/assets/image/about1.png", "/assets/image/about2.png"],
    status: "active",
    priority: 30,
    metaTitle: "Frameless Sliding & Stacking | Premium Solutions by Glaz-tech",
    metaDescription: "Minimalist frameless glass partitions with slide-and-stack mobility.",
    details: [
      {
        heading: "Architectural Insight",
        name: "Key Features",
        description: "<p>Estron's movable glass partition system — engineered and manufactured in Singapore — is designed for seamless adaptability in high-end sliding window interiors. With a minimalist frameless sliding glass doors mechanism and a sleek 100mm door rail profile, it offers a contemporary look for corporate offices, showrooms, and hospitality environments where open space and transparency are key.</p>",
        features: [
          "Frameless sliding glass doors with 100mm top rail",
          "Supports glass panels up to 1000mm (W) × 3000mm (H)",
          "Engineered and made in Singapore by Estron",
        ],
      },
      {
        heading: "Engineered Elegance",
        name: "Performance & Customization",
        description: "<p>The system operates on a slide-and-stack principle, allowing multiple glass panels to move smoothly and park into compact bays. Fully customizable, it's ideal for projects that require spatial flexibility, such as conference rooms, retail shopfronts, or exhibition halls. This design supports a variety of layout configurations without compromising on aesthetics or performance.</p>",
        features: [
          "Slide & park mechanism allows multiple layout options",
          "Fully tailored fabrication for project-specific needs",
          "Designed for interior use only in high-traffic settings",
        ],
      },
      {
        heading: "Engineered Excellence",
        name: "Durability & Finishes",
        description: "<p>Tested for over 100,000 cycles, the system is built to last. It accommodates sliding window panels up to 1000mm wide and 3000mm tall using laminated safety glass. Finishing options such as Aluminium Hairline, Polished Stainless Steel, Satin Stainless, and Matte Black allow easy integration into premium design schemes.</p>",
        features: [
          "Tested for 100,000+ open/close cycles",
          "Available in Matte Black, Hairline, PSS, and SSS finishes",
          "Ideal for office partitions, shopfronts, and hotels",
        ],
      },
    ],
  },
  {
    _id: "69b8f1aaf4b25c11c2724942",
    id: "bifold-aluminum-doors",
    name: "Aluminum Bi-Folding Doors",
    slug: "aluminum-bifold-doors",
    category: bifoldCategory,
    shortDescription: "Premium aluminum bi-folding doors for seamless interior-exterior transitions.",
    longDescription: "Our flagship bi-folding door system combines superior engineering with minimalist aesthetics. Perfect for residential villas, commercial showrooms, and luxury hospitality spaces.",
    mainImage: "/assets/image/about3.png",
    images: ["/assets/image/about3.png", "/assets/image/about4.png"],
    status: "active",
    priority: 25,
    metaTitle: "Aluminum Bi-Folding Doors | Premium Entrance Solutions",
    metaDescription: "Premium aluminum bi-folding doors for seamless indoor-outdoor living.",
    details: [
      {
        heading: "Modern Design",
        name: "Superior Engineering",
        description: "<p>Crafted with precision, our aluminum bi-folding doors feature ultra-wide glass panels and smooth motorized operation. The minimalist frame design maximizes views while maintaining structural integrity and thermal performance.</p>",
        features: [
          "Wide glass panel configurations up to 3000mm",
          "Motorized smooth operation with manual override",
          "Thermal insulation rated for climate control",
          "Frameless aesthetics with aluminum strength",
        ],
      },
      {
        heading: "Durability & Performance",
        name: "Tested Excellence",
        description: "<p>Built to withstand 50,000+ open/close cycles, these doors are engineered for longevity. Weather sealing and thermal breaks ensure year-round comfort and energy efficiency.</p>",
        features: [
          "50,000+ cycle tested durability",
          "Weather-sealed with gaskets",
          "Thermal break technology for insulation",
          "Available in anodized and powder-coated finishes",
        ],
      },
    ],
  },
  {
    _id: "69b8f1aaf4b25c11c2724943",
    id: "auto-entrance-systems",
    name: "Automatic Entrance Doors",
    slug: "automatic-entrance-doors",
    category: automatedCategory,
    shortDescription: "Motion-sensor activated entrance systems for modern accessibility.",
    longDescription: "Our automatic entrance systems provide hands-free access for high-traffic commercial and institutional environments. Advanced motion detection with customizable opening speeds.",
    mainImage: "/assets/image/about2.png",
    images: ["/assets/image/about2.png"],
    status: "active",
    priority: 35,
    metaTitle: "Automatic Entrance Doors | Smart Access Solutions",
    metaDescription: "Motion-sensor activated doors for modern accessibility and convenience.",
    details: [
      {
        heading: "Smart Technology",
        name: "Access Solutions",
        description: "<p>Our automatic door systems feature advanced motion sensors, adjustable activation zones, and emergency manual override. Ideal for hospitals, malls, offices, and accessibility-compliant buildings.</p>",
        features: [
          "Infrared motion sensor activation",
          "Adjustable opening speed control",
          "Emergency manual override feature",
          "ADA and accessibility compliant",
        ],
      },
      {
        heading: "Reliable Performance",
        name: "Maintenance & Support",
        description: "<p>Engineered for continuous operation in high-traffic areas. Includes comprehensive maintenance packages and 24/7 emergency support.</p>",
        features: [
          "24/7 emergency service support",
          "Regular preventive maintenance included",
          "Remote diagnostics capability",
          "Comprehensive warranty coverage",
        ],
      },
    ],
  },
];

export const getProductById = (id: string): Product | undefined => {
  return products.find((p) => p.id === id || p.slug === id);
};

export const getProductsByCategory = (categorySlug: string): Product[] => {
  return products.filter((p) => p.category.slug === categorySlug);
};

export const categories = Array.from(
  new Set(products.map((p) => p.category.name))
);
