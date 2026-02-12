// ============================================
// Centralized Product Data
// Categories = what the device does
// Series = product family across categories
// ============================================

export interface Category {
  id: string;
  name: string;
  description: string;
  image: string;
  featured?: boolean;
}

export interface Series {
  id: string;
  name: string;
  description: string;
  color: string; // HSL-based tailwind class for badge
}

export interface Product {
  id: string;
  name: string;
  categoryId: string;
  seriesId: string;
  description: string;
  image: string;
  usps: [string, string];
}

// --- Categories ---
export const categories: Category[] = [
  {
    id: "specialty-devices",
    name: "Specialty Devices",
    description: "Advanced clinical solutions for specialized therapeutic needs",
    image: "/placeholder.svg",
    featured: true,
  },
  {
    id: "tens-therapy",
    name: "TENS Therapy Equipment",
    description: "Transcutaneous electrical nerve stimulation units",
    image: "/placeholder.svg",
  },
  {
    id: "ultrasound-therapy",
    name: "Ultrasound Therapy",
    description: "Therapeutic ultrasound devices for deep tissue treatment",
    image: "/placeholder.svg",
  },
  {
    id: "traction-devices",
    name: "Traction Devices",
    description: "Cervical and lumbar traction therapy systems",
    image: "/placeholder.svg",
  },
  {
    id: "laser-therapy",
    name: "LASER Therapy Equipment",
    description: "Low-level laser therapy for pain management",
    image: "/placeholder.svg",
  },
  {
    id: "interferential-therapy",
    name: "Interferential Therapy",
    description: "IFT units for deep tissue electrical stimulation",
    image: "/placeholder.svg",
  },
];

// --- Series ---
export const series: Series[] = [
  {
    id: "dyno-series",
    name: "Dyno Series",
    description: "High-performance devices engineered for intensive clinical environments",
    color: "bg-blue-100 text-blue-700",
  },
  {
    id: "neo-series",
    name: "Neo Series",
    description: "Next-generation compact units for modern physiotherapy practices",
    color: "bg-emerald-100 text-emerald-700",
  },
  {
    id: "pro-series",
    name: "Pro Series",
    description: "Professional-grade equipment with advanced programmable protocols",
    color: "bg-amber-100 text-amber-700",
  },
  {
    id: "aura-series",
    name: "Aura Series",
    description: "Ergonomic, portable devices designed for versatile clinical use",
    color: "bg-purple-100 text-purple-700",
  },
];

// --- Products ---
export const products: Product[] = [
  // Dyno Series
  {
    id: "dynostim",
    name: "DynoStim",
    categoryId: "tens-therapy",
    seriesId: "dyno-series",
    description: "Dual-channel TENS unit with 25 preset protocols for effective pain management",
    image: "/placeholder.svg",
    usps: ["25 Preset Protocols", "Dual-Channel Output"],
  },
  {
    id: "dynosound",
    name: "DynoSound",
    categoryId: "ultrasound-therapy",
    seriesId: "dyno-series",
    description: "1 & 3 MHz therapeutic ultrasound with continuous and pulsed modes",
    image: "/placeholder.svg",
    usps: ["Dual Frequency 1/3 MHz", "LCD Touchscreen"],
  },
  {
    id: "dynotrac",
    name: "DynoTrac",
    categoryId: "traction-devices",
    seriesId: "dyno-series",
    description: "Motorized cervical and lumbar traction unit with programmable cycles",
    image: "/placeholder.svg",
    usps: ["Cervical & Lumbar", "Programmable Cycles"],
  },
  {
    id: "dynolaser",
    name: "DynoLaser",
    categoryId: "laser-therapy",
    seriesId: "dyno-series",
    description: "Dual-probe low-level laser therapy device for accelerated tissue healing",
    image: "/placeholder.svg",
    usps: ["Dual Probe System", "Class 3B Laser"],
  },
  {
    id: "dynopulse",
    name: "DynoPulse",
    categoryId: "interferential-therapy",
    seriesId: "dyno-series",
    description: "4-channel IFT unit with vacuum electrode support and auto-scan",
    image: "/placeholder.svg",
    usps: ["4-Channel IFT", "Vacuum Electrode Support"],
  },

  // Neo Series
  {
    id: "neostim",
    name: "NeoStim",
    categoryId: "tens-therapy",
    seriesId: "neo-series",
    description: "Compact 2-channel TENS device with intuitive digital controls",
    image: "/placeholder.svg",
    usps: ["Compact Design", "Digital Controls"],
  },
  {
    id: "neosound",
    name: "NeoSound",
    categoryId: "ultrasound-therapy",
    seriesId: "neo-series",
    description: "Portable 1 MHz ultrasound unit with ergonomic applicator head",
    image: "/placeholder.svg",
    usps: ["Portable Unit", "Ergonomic Head"],
  },
  {
    id: "neobeam",
    name: "NeoBeam",
    categoryId: "laser-therapy",
    seriesId: "neo-series",
    description: "Single-probe LLLT device optimized for point-specific treatments",
    image: "/placeholder.svg",
    usps: ["Point-Specific Therapy", "Lightweight Build"],
  },

  // Pro Series
  {
    id: "prostim",
    name: "ProStim",
    categoryId: "tens-therapy",
    seriesId: "pro-series",
    description: "Advanced multi-mode TENS with EMS, IFT, and Russian stimulation built in",
    image: "/placeholder.svg",
    usps: ["Multi-Mode Therapy", "Clinical Grade"],
  },
  {
    id: "prosound",
    name: "ProSound",
    categoryId: "ultrasound-therapy",
    seriesId: "pro-series",
    description: "Premium 1/3 MHz combo ultrasound with real-time dosage feedback",
    image: "/placeholder.svg",
    usps: ["Real-Time Feedback", "Combo 1/3 MHz"],
  },
  {
    id: "protrac",
    name: "ProTrac",
    categoryId: "traction-devices",
    seriesId: "pro-series",
    description: "Digital traction system with automatic weight progression",
    image: "/placeholder.svg",
    usps: ["Auto Weight Progression", "Safety Lock"],
  },
  {
    id: "prowave",
    name: "ProWave",
    categoryId: "interferential-therapy",
    seriesId: "pro-series",
    description: "Advanced IFT with pre-modulated and vector scan capabilities",
    image: "/placeholder.svg",
    usps: ["Vector Scan Mode", "Pre-Modulated IFT"],
  },

  // Aura Series
  {
    id: "aurastim",
    name: "AuraStim",
    categoryId: "tens-therapy",
    seriesId: "aura-series",
    description: "Ultra-portable TENS with rechargeable battery and wireless pads",
    image: "/placeholder.svg",
    usps: ["Wireless Pads", "Rechargeable Battery"],
  },
  {
    id: "aurasound",
    name: "AuraSound",
    categoryId: "ultrasound-therapy",
    seriesId: "aura-series",
    description: "Handheld ultrasound unit designed for home-visit physiotherapy",
    image: "/placeholder.svg",
    usps: ["Handheld Design", "Home-Visit Ready"],
  },
  {
    id: "auratecar",
    name: "AuraTECAR",
    categoryId: "specialty-devices",
    seriesId: "aura-series",
    description: "448 kHz radiofrequency TECAR therapy unit for deep tissue recovery",
    image: "/placeholder.svg",
    usps: ["448 kHz RF", "Deep Tissue Therapy"],
  },
  {
    id: "auracombi",
    name: "AuraCombi",
    categoryId: "specialty-devices",
    seriesId: "neo-series",
    description: "Combination therapy unit with ultrasound and electrical stimulation",
    image: "/placeholder.svg",
    usps: ["Combo Therapy", "Compact Footprint"],
  },
];

// --- Helper Functions ---
export const getCategoryById = (id: string) => categories.find((c) => c.id === id);
export const getSeriesById = (id: string) => series.find((s) => s.id === id);

export const getProductsByCategory = (categoryId: string) =>
  products.filter((p) => p.categoryId === categoryId);

export const getProductsBySeries = (seriesId: string) =>
  products.filter((p) => p.seriesId === seriesId);

export const getSeriesForCategory = (categoryId: string) => {
  const seriesIds = [...new Set(getProductsByCategory(categoryId).map((p) => p.seriesId))];
  return seriesIds.map(getSeriesById).filter(Boolean) as Series[];
};

export const getCategoriesForSeries = (seriesId: string) => {
  const categoryIds = [...new Set(getProductsBySeries(seriesId).map((p) => p.categoryId))];
  return categoryIds.map(getCategoryById).filter(Boolean) as Category[];
};
