import imgWoodenFrames from './product images/WOODEN FRAMES.png';
import imgTeak from './product images/Teak Wood Doors.jpg';
import imgTeakOld from './product images/TEAK WOOD DOORS.png';
import imgPoojaDoors from './product images/pooja door.png';
import imgVeneer from './product images/Veneer Doors.jpg';
import imgVeneerOld from './product images/VENEER DOORS.png';
import imgLaminate from './product images/Laminate Doors.jpg';
import imgLaminateOld from './product images/LAMINATE DOORS.png';
import imgMicroCoated from './product images/Micro Coated Doors.png';
import imgMemran from './product images/Memran Doors.png';
import imgWpc from './product images/WPC Door and Frames.png';
import imgWpcOld from './product images/WPC DOORS Premium.png';
import imgWpcFrames from './product images/WPC FRAMES.png';
import imgPlywood from './product images/PLYWOOD.png';
import imgBlockBoard from './product images/Block Board Door.png';
import imgLaminates from './product images/Laminates door.jpg';
import imgLocks from './product images/Locks and Handles.jpg';
import imgLocksOld from './product images/hands and locks.png';

// Import real gallery images
import g1 from './gallery/WhatsApp Image 2026-10-08 at 10.04.11 AM.jpeg';
import g2 from './gallery/WhatsApp Image 2026-10-08 at 10.04.11 AM (1).jpeg';
import g3 from './gallery/WhatsApp Image 2026-10-08 at 10.04.12 AM.jpeg';
import g4 from './gallery/WhatsApp Image 2026-10-08 at 10.04.12 AM (1).jpeg';
import g5 from './gallery/WhatsApp Image 2026-10-08 at 10.04.13 AM.jpeg';
import g6 from './gallery/WhatsApp Image 2026-10-08 at 10.04.13 AM (1).jpeg';
import g7 from './gallery/WhatsApp Image 2026-10-08 at 10.04.14 AM.jpeg';
import g8 from './gallery/WhatsApp Image 2026-10-08 at 10.04.14 AM (1).jpeg';
import g9 from './gallery/WhatsApp Image 2026-10-08 at 10.04.15 AM.jpeg';
import g10 from './gallery/WhatsApp Image 2026-10-08 at 10.04.16 AM.jpeg';
import g11 from './gallery/WhatsApp Image 2026-10-08 at 10.04.17 AM.jpeg';
import g12 from './gallery/WhatsApp Image 2026-10-08 at 10.04.17 AM (1).jpeg';

const commonGallery = [g1, g2, g3];
const alternativeGallery = [g4, g5, g6];

export const products = [
  {
    id: 1,
    title: "Wooden Frames",
    description: "Premium wooden door frames.",
    category: "Frames",
    image: imgWoodenFrames,
    tagline: "The Foundation of Every Great Door.",
    fullDescription: "A great door deserves an equally great frame. Our wooden frames are engineered for structural integrity and a perfect fit.",
    features: ["Precision Milled Profiles", "Available in Teak / Hardwood", "Pre-Drilled for Hardware"],
    specs: { material: "Hardwood/Teak", thickness: "Standard", sizes: "Custom" },
    gallery: [imgWoodenFrames, imgWpcFrames, ...commonGallery]
  },
  {
    id: 2,
    title: "Teak Wood Doors",
    description: "Premium teakwood for luxury & durability.",
    category: "Doors",
    image: imgTeak,
    tagline: "Timeless Teak. Lasting Luxury.",
    fullDescription: "Crafted from sustainably sourced, A-grade seasoned teak wood, our Teak Wood Doors bring unmistakable richness, structural strength, and timeless architectural presence to main entrances and signature rooms. Each timber log is carefully kiln-seasoned to optimal moisture levels to prevent warping, shrinking, or cracking across changing Indian climates.\n\nRich in natural oleoresins, genuine teak inherently resists termites, borers, moisture, and fungal decay without heavy chemical treatment. Available in classic raised-panel, contemporary fluted, and bespoke CNC or hand-carved designs, every door is precision-sanded and finished to highlight the warm golden-brown grain—backed by JK Group's 10-year manufacturing warranty.",
    features: [
      "Sustainably Sourced A-Grade Teak",
      "Kiln-Seasoned for Zero Warping",
      "Natural Oil & Termite Resistance",
      "Custom Panel & Hand-Carved Profiles",
      "Superior Acoustic & Thermal Insulation",
      "10-Year Manufacturing Warranty"
    ],
    specs: {
      material: "Solid Seasoned Teak Wood",
      thickness: "35mm / 45mm (Custom Available)",
      finish: "Natural Teak Oil / Matt / Gloss PU",
      sizes: "Custom to Opening Dimensions",
      application: "Main Entrances, Villas & Master Suites",
      warranty: "10 Years"
    },
    gallery: [imgTeak, imgTeakOld, ...alternativeGallery]
  },
  {
    id: 13,
    title: "Pooja Doors",
    description: "Sacred temple doors with Om & Lotus carvings, acoustic brass bells & ambient backlight.",
    category: "Doors",
    subCategory: "Pooja Doors",
    image: imgPoojaDoors,
    tagline: "Divine Elegance for Auspicious Living.",
    fullDescription: "Specially crafted Pooja Mandir doors manufactured from seasoned teak wood to honour sacred spaces with serenity and traditional artistry. Designed to welcome positive energy into your home, each door features auspicious Om and Lotus carvings, warm vertical glow slits, acoustic pure brass temple bells, and precision-fitted architectural brass handles.\n\nConstructed as single-leaf or traditional double-leaf mandir shutters with matching seasoned teak frames, every piece is proportioned to Vastu guidelines and finished in hand-rubbed natural teak oil or satin PU for enduring spiritual elegance.",
    features: [
      "Auspicious Om & Lotus Handcrafted Carvings",
      "Seasoned Teak Wood Core & Frame",
      "Warm Ambient Light Slit / Backlit Design",
      "Acoustic Pure Brass Bells Inset Options",
      "Traditional Double-Leaf Mandir Shutter",
      "100% Vastu Compliant Dimensions & Detailing"
    ],
    specs: {
      material: "Solid Teak Wood & Pure Brass Accents",
      thickness: "35mm / 45mm",
      finish: "Natural Teak Oil / Satin PU",
      sizes: "Custom to Mandir Dimensions",
      application: "Home Pooja Rooms & Mandirs",
      warranty: "10 Years"
    },
    gallery: [imgPoojaDoors, g10, g1, g12]
  },
  {
    id: 3,
    title: "Veneer Doors",
    description: "Natural wood veneer with modern design.",
    category: "Doors",
    image: imgVeneer,
    tagline: "The Elegance of Natural Wood.",
    fullDescription: "Our Veneer Doors combine the authentic beauty of hand-selected natural wood grains with precision-engineered structural stability. Thin, book-matched slices of Burma teak, walnut, white oak, and exotic timber veneers are bonded under high pressure and temperature onto a seasoned, kiln-dried hardwood core using waterproof phenolic resin.\n\nThis engineered construction delivers the warm aesthetic of solid hardwood at a balanced weight while resisting seasonal expansion and bowing. Offered with subtle CNC grooves, metallic inlays, or flush minimalist styling, our Veneer Doors are ideal for bedrooms, living spaces, and upscale commercial interiors—backed by a 7-year warranty.",
    features: [
      "Genuine Book-Matched Wood Veneer",
      "Kiln-Dried Engineered Hardwood Core",
      "Waterproof Phenol-Bonded Pressing",
      "Teak, Walnut, Oak & Exotic Species",
      "Custom CNC Grooves & Metal Inlays",
      "7-Year Manufacturing Warranty"
    ],
    specs: {
      material: "Natural Wood Veneer on Engineered Core",
      core: "Seasoned Hardwood / Tubular Core",
      thickness: "32mm / 40mm",
      finish: "Raw Ready-to-Polish / Matte & Gloss PU",
      sizes: "Custom",
      application: "Bedrooms, Living Rooms & Executive Offices",
      warranty: "7 Years"
    },
    gallery: [imgVeneer, imgVeneerOld, ...commonGallery]
  },
  {
    id: 4,
    title: "Laminate Doors",
    description: "Stylish, durable and low maintenance.",
    category: "Doors",
    image: imgLaminate,
    tagline: "Bold Designs. Zero Compromise.",
    fullDescription: "Engineered for everyday durability and contemporary appeal, JK Group's Laminate Doors feature premium high-pressure decorative laminates (HPL) bonded seamlessly to a robust, seasoned flush plywood core. The dense outer skin resists scratches, stains, impacts, and daily wear, making them effortless to clean without any periodic polishing.\n\nAvailable in an extensive curated palette of realistic wood grains, tactile stone textures, matte solids, and designer metallic-line patterns, our Laminate Doors provide reliable performance across apartments, villas, offices, and hospitality projects—backed by a 5-year warranty.",
    features: [
      "High-Pressure Laminate (HPL) Skin",
      "Scratch, Stain & Impact Resistant",
      "Seasoned Flush Plywood Core",
      "Zero Polishing & Easy to Wipe Clean",
      "Wood-Grain, Matte & Textured Finishes",
      "5-Year Manufacturing Warranty"
    ],
    specs: {
      material: "High-Pressure Laminate on Flush Core",
      core: "Kiln-Seasoned Hardwood / BWP Core",
      thickness: "30mm / 38mm",
      finish: "Suede, Matte, Gloss & Textured HPL",
      sizes: "Custom",
      application: "Residential Bedrooms, Apartments & Offices",
      warranty: "5 Years"
    },
    gallery: [imgLaminate, imgLaminateOld, ...alternativeGallery]
  },
  {
    id: 5,
    title: "Micro Coated Doors",
    description: "Premium micro coated finish.",
    category: "Doors",
    image: imgMicroCoated,
    tagline: "Modern Precision Coating.",
    fullDescription: "JK Group's Micro Coated Doors are factory-finished using multi-layer precision micro-coating technology to create an ultra-smooth, uniform, and refined surface. Applied over a calibrated, high-density engineered wood core, the cured micro-coat seals the door face against ambient humidity, minor surface scuffs, and UV fading.\n\nDesigned for projects seeking a sleek, ready-to-install architectural look without on-site painting delays, these doors deliver consistent colour depth and crisp edge detailing across single residences and large multi-unit developments alike.",
    features: [
      "Multi-Layer Precision Micro Coating",
      "Silky Ultra-Smooth Factory Finish",
      "Moisture & Humidity Resistant Seal",
      "UV-Stable Colour Consistency",
      "Calibrated Engineered Flush Core",
      "Ready-to-Install with Zero Site Paint"
    ],
    specs: {
      material: "Micro-Coated Engineered Wood",
      core: "Calibrated Seasoned Hardwood Core",
      thickness: "30mm / 35mm",
      finish: "Satin / Matte Factory Micro-Coat",
      sizes: "Custom",
      application: "Modern Apartments, Bedrooms & Commercial Suites"
    },
    gallery: [imgMicroCoated, ...commonGallery]
  },
  {
    id: 6,
    title: "Primer Doors",
    description: "Ready-to-paint primer doors.",
    category: "Doors",
    image: g8,
    tagline: "A Blank Canvas.",
    fullDescription: "Our Primer Doors provide architects, contractors, and homeowners with a precision-calibrated, factory-primed foundation ready for custom on-site finishing. Each door leaf is constructed with a stable seasoned core and pre-treated with multiple sanded coats of high-build primer for superior topcoat adhesion and uniform absorption.\n\nWhether you plan to finish your doors in rich PU, automotive duco, satin enamel, or wall-matched emulsion, JK Group Primer Doors eliminate uneven grain bleed and significantly cut on-site preparation time while ensuring a crisp, blemish-free final coat.",
    features: [
      "Uniform High-Build Factory Primer",
      "Machine-Sanded Paint-Ready Surface",
      "Compatible with PU, Duco & Enamel",
      "Stable Seasoned Engineered Core",
      "Flush & Custom CNC Grooved Options",
      "Saves On-Site Putty & Prep Labour"
    ],
    specs: {
      material: "Factory-Primed Engineered Flush Core",
      core: "Seasoned Hardwood / Block Board Core",
      thickness: "30mm / 35mm / 38mm",
      finish: "Smooth Sanded White Primer",
      sizes: "Custom",
      application: "Custom-Painted Residential & Commercial Interiors"
    },
    gallery: alternativeGallery
  },
  {
    id: 7,
    title: "Memran Doors",
    description: "Membrane pressed doors with stunning profiles.",
    category: "Doors",
    image: imgMemran,
    tagline: "Seamless Membrane Finish.",
    fullDescription: "Manufactured using high-pressure vacuum membrane pressing, JK Group's Memran Doors wrap durable, flexible PVC decorative foil seamlessly around precision CNC-routed 3D door profiles. Because the foil wraps continuously over raised panels, curves, and edges, there are no exposed edge-banding joints—preventing peeling and moisture ingress.\n\nBuilt over a high-density engineered core for smooth hinge holding and dimensional accuracy, Memran Doors offer classic panelled elegance and modern geometric embossing in rich wood-grain and matte shades at exceptional value.",
    features: [
      "Seamless Vacuum-Pressed PVC Foil",
      "Precision CNC-Routed 3D Embossed Profiles",
      "Zero Exposed Edge-Banding Joints",
      "Moisture, Stain & Termite Resistant",
      "Low-Maintenance Wipe-Clean Surface",
      "Classic & Contemporary Panel Designs"
    ],
    specs: {
      material: "Vacuum-Pressed PVC Membrane on HDF/MDF",
      core: "High-Density Engineered / Flush Core",
      thickness: "30mm / 35mm",
      finish: "Matte & Wood-Grain 3D Foil",
      sizes: "Custom",
      application: "Bedrooms, Kitchens & Residential Interiors"
    },
    gallery: [imgMemran, ...commonGallery]
  },
  {
    id: 8,
    title: "WPC Door and Frames",
    description: "100% Waterproof and termite resistant.",
    category: "WPC",
    image: imgWpc,
    tagline: "Built to Withstand.",
    fullDescription: "Engineered from a high-density blend of virgin polymer resin and fine wood fibres, JK Group's WPC (Wood-Plastic Composite) Doors and Frames are built for areas where conventional timber struggles. Completely 100% waterproof, termite-proof, and borer-proof, they never swell, rot, delaminate, or warp—even under constant exposure to water and steam.\n\nPaired with solid extruded WPC door frames that offer strong screw-holding capacity and clean mitred joinery, this range is the ideal long-life solution for bathrooms, utility rooms, balconies, coastal homes, and commercial wet zones—backed by our 10-year warranty.",
    features: [
      "100% Waterproof & Moisture Proof",
      "Completely Termite & Borer Proof",
      "High-Density Virgin Polymer WPC",
      "Zero Swelling, Rot or Warping",
      "Strong Screw Holding & Matching Frames",
      "10-Year Manufacturing Warranty"
    ],
    specs: {
      material: "Solid Wood-Plastic Composite (WPC)",
      thickness: "30mm / 35mm",
      finish: "Natural WPC / Paintable / Laminated / CNC",
      sizes: "Custom Doors & Matching Frames",
      application: "Bathrooms, Balconies, Utility & Wet Areas",
      warranty: "10 Years"
    },
    gallery: [imgWpc, imgWpcOld, imgWpcFrames, ...alternativeGallery]
  },
  {
    id: 9,
    title: "Ply Wood",
    description: "High quality marine grade plywood.",
    category: "Materials",
    image: imgPlywood,
    tagline: "Strength in Layers.",
    fullDescription: "Premium grade plywood available in various thicknesses for all woodworking needs.",
    features: ["Borer & Termite Proof", "High Core Density", "ISI Certified"],
    specs: { material: "Hardwood Layers", thickness: "18mm / 19mm", sizes: "8x4 ft" },
    gallery: [imgPlywood, ...commonGallery]
  },
  {
    id: 10,
    title: "Block Board",
    description: "Sturdy block boards for heavy furniture.",
    category: "Materials",
    image: imgBlockBoard,
    tagline: "Solid Foundation.",
    fullDescription: "Premium block boards designed for extreme load bearing applications.",
    features: ["Solid Pine Wood Core", "Warp Resistant", "Excellent Screw Holding"],
    specs: { material: "Pine/Hardwood", thickness: "19mm / 25mm", sizes: "8x4 ft" },
    gallery: [imgBlockBoard, ...alternativeGallery]
  },
  {
    id: 11,
    title: "Laminates",
    description: "Decorative laminate sheets.",
    category: "Materials",
    image: imgLaminates,
    tagline: "Endless Design Possibilities.",
    fullDescription: "A wide variety of decorative laminates in wood grains, solid colors, and textures.",
    features: ["High Pressure", "Scratch Resistant", "Vibrant Designs"],
    specs: { material: "Paper & Resin", thickness: "1mm", sizes: "8x4 ft" },
    gallery: [imgLaminates, ...commonGallery]
  },
  {
    id: 12,
    title: "Locks and Handles",
    description: "Premium architectural hardware.",
    category: "Hardware",
    image: imgLocks,
    tagline: "The Perfect Finishing Touch.",
    fullDescription: "High-security locks, mortise handles, hinges, and accessories.",
    features: ["Premium Finishes", "High Security", "Durable Mechanisms"],
    specs: { material: "Brass / SS / Zinc", finish: "Multiple", warranty: "5 Years" },
    gallery: [imgLocks, imgLocksOld, ...alternativeGallery]
  }
];
