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

// Collect product images from src/assets/Products
import t1 from './assets/Products/t1.png';
import t2 from './assets/Products/t2.png';
import t3 from './assets/Products/t3.png';
import t4 from './assets/Products/t4.png';

import m1 from './assets/Products/m1.png';
import m2 from './assets/Products/m2.png';
import m3 from './assets/Products/m3.png';
import m4 from './assets/Products/m4.png';
import m5 from './assets/Products/m5.png';
import m6 from './assets/Products/m6.png';
import m7 from './assets/Products/m7.png';
import m8 from './assets/Products/m8.png';
import m9 from './assets/Products/m9.png';
import m10 from './assets/Products/m10.png';
import m11 from './assets/Products/m11.png';
import m12 from './assets/Products/m12.png';
import m13 from './assets/Products/m13.png';

const sortGlobImages = (modules) =>
  Object.entries(modules)
    .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
    .map(([, mod]) => mod);

const laminateDoorImages = sortGlobImages(
  import.meta.glob('./assets/Products/lamina/*.{png,jpg,jpeg,webp}', { eager: true, import: 'default' })
);
const laminateSheetImages = sortGlobImages(
  import.meta.glob('./assets/Products/lamin/*.{png,jpg,jpeg,webp}', { eager: true, import: 'default' })
);
const waterproofDoorModules = import.meta.glob('./assets/waterproof/*.{png,jpg,jpeg,webp}', { eager: true, import: 'default' });
const waterproofDoorImages = Object.entries(waterproofDoorModules)
  .sort(([a], [b]) => {
    const aFeatured = a.includes('12.04.30 PM (1)') ? -1 : 0;
    const bFeatured = b.includes('12.04.30 PM (1)') ? -1 : 0;
    if (aFeatured !== bFeatured) return aFeatured - bFeatured;
    return a.localeCompare(b, undefined, { numeric: true });
  })
  .map(([, mod]) => mod);

const commonGallery = [g1, g2, g3];
const alternativeGallery = [g4, g5, g6];

export const products = [
  {
    id: 1,
    title: "Wooden Frames",
    description: "Precision-milled seasoned Mahogany, Salwood, and Teakwood door frames engineered for structural stability and exact shutter fit.",
    category: "Frames",
    image: imgWoodenFrames,
    tagline: "The Foundation of Every Great Door.",
    fullDescription: "A great door deserves an equally great frame. JK Group's Wooden Frames (Chowkhats) are precision-milled from kiln-seasoned Mahogany, Salwood, and Teakwood timber to deliver long-term load-bearing strength, crisp rabbet edges, and an exact, rattle-free shutter fit.\n\nEach frame is treated against borers and termites, smoothly planed on CNC moulders, and available in single-rebate, double-rebate, and decorative architrave profiles. Pre-mortised hardware recesses and custom wall-thickness sections ensure fast, accurate site installation across residential villas, apartments, and commercial interiors—backed by a 7-year warranty.",
    features: [
      "Precision CNC-Milled Rebate Profiles",
      "Available in Mahogany, Salwood & Teakwood",
      "Anti-Termite & Borer Treated Timber",
      "Custom Wall Thickness & Architraves",
      "Pre-Drilled & Mortised Hardware Ready",
      "7-Year Manufacturing Warranty"
    ],
    specs: {
      material: "Seasoned Mahogany, Salwood & Teakwood",
      profile: "Single / Double Rebate & Architrave",
      thickness: "Custom Wall Section (75mm–150mm+)",
      finish: "Planed Smooth / Ready-to-Polish",
      sizes: "Custom to Door & Masonry Opening",
      warranty: "7 Years"
    },
    gallery: [imgWoodenFrames, imgWpcFrames, ...commonGallery]
  },
  {
    id: 2,
    title: "Teak Wood Doors",
    description: "Sustainably sourced A-grade seasoned teak doors with natural termite resistance & 10-year warranty.",
    category: "Doors",
    image: t2,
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
    gallery: [t2, t3, t4, t1, imgTeak, imgTeakOld, ...alternativeGallery]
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
    description: "Book-matched natural wood veneers over a kiln-dried engineered core with 7-year warranty.",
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
    description: "Scratch, stain & impact-resistant 3core laminate doors on seasoned flush cores.",
    category: "Doors",
    image: laminateDoorImages[0] || imgLaminate,
    tagline: "Bold Designs. Zero Compromise.",
    fullDescription: "Engineered for everyday durability and contemporary appeal, JK Group's Laminate Doors feature premium 3core decorative laminates bonded seamlessly to a robust, seasoned flush plywood core. The dense outer skin resists scratches, stains, impacts, and daily wear, making them effortless to clean without any periodic polishing.\n\nAvailable in an extensive curated palette of realistic wood grains, tactile stone textures, matte solids, and designer metallic-line patterns, our Laminate Doors provide reliable performance across apartments, villas, offices, and hospitality projects—backed by a 5-year warranty.",
    features: [
      "3core Laminate Surface Skin",
      "Scratch, Stain & Impact Resistant",
      "Seasoned Flush Plywood Core",
      "Zero Polishing & Easy to Wipe Clean",
      "Wood-Grain, Matte & Textured Finishes",
      "5-Year Manufacturing Warranty"
    ],
    specs: {
      material: "3core Laminate on Flush Core",
      core: "Kiln-Seasoned Hardwood / BWP Core",
      thickness: "30mm / 38mm",
      finish: "Suede, Matte, Gloss & Textured 3core",
      sizes: "Custom",
      application: "Residential Bedrooms, Apartments & Offices",
      warranty: "5 Years"
    },
    gallery: [...laminateDoorImages, imgLaminate, imgLaminateOld, ...alternativeGallery]
  },
  {
    id: 5,
    title: "Micro-Coated Doors",
    description: "Multi-layer factory micro-coated doors with silky smooth, humidity-resistant finish.",
    category: "Doors",
    image: m3,
    tagline: "Modern Precision Coating.",
    fullDescription: "JK Group's Micro-Coated Doors are factory-finished using multi-layer precision micro-coating technology to create an ultra-smooth, uniform, and refined surface. Applied over a calibrated, high-density engineered wood core, the cured micro-coat seals the door face against ambient humidity, minor surface scuffs, and UV fading.\n\nDesigned for projects seeking a sleek, ready-to-install architectural look without on-site painting delays, these doors deliver consistent colour depth and crisp edge detailing across single residences and large multi-unit developments alike.",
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
    gallery: [m3, m4, m5, m6, m7, m8, m9, m10, m11, m12, m13, imgMicroCoated, ...commonGallery]
  },
  {
    id: 6,
    title: "Primer Doors",
    description: "Machine-sanded, high-build factory-primed doors ready for PU, duco, or enamel paint.",
    category: "Doors",
    image: "/primer.png",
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
    gallery: ["/primer.png", ...alternativeGallery]
  },
  {
    id: 7,
    title: "Membrane Doors",
    description: "Seamless vacuum-pressed PVC membrane doors with CNC-routed 3D embossed profiles.",
    category: "Doors",
    image: imgMemran,
    tagline: "Seamless Membrane Finish.",
    fullDescription: "Manufactured using high-pressure vacuum membrane pressing, JK Group's Membrane Doors wrap durable, flexible PVC decorative foil seamlessly around precision CNC-routed 3D door profiles. Because the foil wraps continuously over raised panels, curves, and edges, there are no exposed edge-banding joints—preventing peeling and moisture ingress.\n\nBuilt over a high-density engineered core for smooth hinge holding and dimensional accuracy, Membrane Doors offer classic panelled elegance and modern geometric embossing in rich wood-grain and matte shades at exceptional value.",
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
    title: "WPC Doors and Frames",
    description: "100% waterproof, termite-proof virgin-polymer WPC doors and matching frames.",
    category: "WPC",
    image: "/wpc.png",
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
    gallery: ["/wpc.png", imgWpc, imgWpcOld, imgWpcFrames, ...alternativeGallery]
  },
  {
    id: 14,
    title: "Plywood",
    description: "BWR & BWP grade 100% Gurjan & Neem plywood paired with seasoned Mahogany, Salwood & Teakwood door frames.",
    category: "Frames",
    image: waterproofDoorImages[0] || imgWpc,
    tagline: "Waterproof Plywood & Precision Door Frames.",
    fullDescription: "Combining JK Group's BWR and BWP grade waterproof plywood sheets with precision-crafted wooden door frames, this range delivers complete structural reliability for residential and commercial interiors. Our 100% Gurjan wood face, pinewood, and neem-wood core plywood sheets conform to IS:303 and IS:1659 standards with Vacuum Pressure Treatment (VPT) and a 25-year warranty.\n\nPaired with our workshop-milled Mahogany, Salwood, and Teakwood door frames featuring accurate mortise-and-tenon joinery and anti-termite treatment, you get matched, moisture-resilient timber foundations built to last across every room.",
    features: [
      "100% Gurjan Face & Neem/Pine Core Plywood",
      "BWR & BWP Waterproof Grade (IS:303 / IS:1659)",
      "Seasoned Mahogany, Salwood & Teakwood Frames",
      "Precision Mortise & Tenon Frame Joinery",
      "VPT Borer & Termite Resistant Treatment",
      "25-Year Warranty on Waterproof Plywood"
    ],
    specs: {
      material: "Gurjan / Neem Plywood & Mahogany, Salwood, Teakwood Frames",
      grade: "BWR / BWP Waterproof Grade (IS:303 / IS:1659)",
      treatment: "Vacuum Pressure Treated (VPT) & Kiln-Seasoned",
      thickness: "Plywood 6mm–19mm / Frames Custom Wall Section",
      sizes: "8x4 ft Sheets & Custom Frame Dimensions",
      application: "Door Frames, Flush Shutters, Kitchens & Wet Areas",
      warranty: "25 Years (Plywood) / 7 Years (Frames)"
    },
    gallery: waterproofDoorImages
  },
  {
    id: 9,
    title: "Ply Wood",
    description: "IS-certified BWP & MR neem-wood and hardwood plywood with 100% full-core density and termite protection.",
    category: "Materials",
    image: m2,
    tagline: "Strength in Layers.",
    fullDescription: "JK Group supplies high-density, 100% full-core, full-panel plywood engineered for modular kitchens, wardrobes, door cores, and heavy-duty interior joinery. Manufactured from select seasoned neem wood and tropical hardwood veneers bonded with high-grade MR and BWP phenolic resins, our sheets meet IS 303 and marine-grade performance benchmarks.\n\nEvery sheet undergoes Vacuum Pressure Treatment (VPT) for lasting protection against borers, termites, and fungal decay while maintaining low moisture content (≤ 8%) and exceptional screw-holding strength.",
    features: [
      "100% Full-Core, Full-Panel Construction",
      "Neem Wood & Select Hardwood Layers",
      "BWP Marine & IS 303 Commercial Grades",
      "VPT Borer, Termite & Moisture Protection",
      "Low Moisture Content (≤ 8%) Stability",
      "Superior Screw-Holding & Calibration"
    ],
    specs: {
      material: "Neem Wood & Hardwood Veneer Core",
      grade: "BWP / Commercial (IS 303 Certified)",
      thickness: "6mm / 9mm / 12mm / 16mm / 18mm / 19mm",
      sizes: "8x4 ft (Standard & Custom Cut)",
      density: "720 kg/m³ High-Density Core",
      application: "Kitchens, Wardrobes, Partitioning & Doors"
    },
    gallery: [m2, m1, imgPlywood, ...commonGallery]
  },
  {
    id: 10,
    title: "Block Board",
    description: "Kiln-seasoned pine and hardwood core block boards built for warp-free wardrobes, tables & long panels.",
    category: "Materials",
    image: "/blockboard.png",
    tagline: "Solid Foundation.",
    fullDescription: "Engineered for long-span furniture and heavy load-bearing applications, JK Group's Block Boards feature tightly packed, kiln-seasoned pine wood and hardwood battens sandwiched between cross-banded face veneers and bonded with high-strength synthetic resin.\n\nUnlike ordinary boards that sag over long spans, our block boards maintain exceptional flatness, dimensional stability, and edge screw-holding capacity—making them the preferred choice for full-height wardrobe shutters, conference tables, bookshelves, and architectural partitions.",
    features: [
      "Seasoned Pine & Hardwood Batten Core",
      "Gap-Free Zero-Core-Void Pressing",
      "High Bending & Load-Bearing Strength",
      "Warp, Twist & Sag Resistant",
      "Borer & Termite Treated Timber",
      "Clean Edge & Face Screw Holding"
    ],
    specs: {
      material: "Kiln-Seasoned Pine / Hardwood Core",
      grade: "MR & BWR Grades",
      thickness: "19mm / 25mm",
      sizes: "8x4 ft (7x4 ft & Custom Available)",
      moisture: "≤ 10% Kiln-Dried",
      application: "Wardrobe Shutters, Tables, Shelves & Partitions"
    },
    gallery: ["/blockboard.png", imgBlockBoard, ...alternativeGallery]
  },
  {
    id: 11,
    title: "Laminates",
    description: "Curated decorative phenolic base laminate sheets in suede, matte, solid & wood-grain textures for doors and interiors.",
    category: "Materials",
    image: laminateSheetImages[0] || imgLaminates,
    tagline: "Endless Design Possibilities.",
    fullDescription: "Explore JK Group's curated collection of decorative phenolic base laminate sheets crafted from phenolic resin-impregnated kraft and décor papers cured under intense heat and pressure. Engineered for both door surfacing and bespoke interior cabinetry, our laminates deliver vibrant colour depth, realistic tactile grains, and lasting surface resilience.\n\nResistant to scratches, household stains, heat, and daily abrasion, our 1mm decorative sheets and liner laminates are available across suede finishes (5101-SF, 5108-SF, 5223-SF), rich wood grains, linen weaves, and contemporary solids.",
    features: [
      "1mm Phenolic Base Decorative Sheets",
      "Suede, Matte, Gloss & Linen Textures",
      "Scratch, Stain & Abrasion Resistant",
      "Heat & Everyday Moisture Resistant",
      "Color-Fast UV-Stable Décor Layer",
      "Ideal for Doors, Kitchens & Cabinetry"
    ],
    specs: {
      material: "Phenolic Base Kraft & Melamine Décor Paper",
      thickness: "1.0mm (0.8mm Liner Options)",
      finish: "Suede (SF), Matte, Gloss & Textured",
      sizes: "8x4 ft Standard Sheet",
      application: "Door Pressing, Wardrobes, Desks & Wall Panels"
    },
    gallery: [...laminateSheetImages, imgLaminates, ...commonGallery]
  },
  {
    id: 12,
    title: "Locks and Handles",
    description: "Architectural mortise locks, brass & SS handles, tower bolts & heavy-duty hinges built for lasting security.",
    category: "Hardware",
    image: imgLocks,
    tagline: "The Perfect Finishing Touch.",
    fullDescription: "Complete every JK Group door with architectural hardware engineered for smooth operation, refined aesthetics, and dependable security. Our curated hardware range includes heavy-duty mortise lock sets, solid brass and stainless-steel lever handles, antique main-door pull handles, concealed hinges, magnetic door stoppers, and precision tower bolts.\n\nCrafted from forged brass, SS-304 stainless steel, and high-grade zinc alloys with multi-layer PVD and electroplated finishes, every piece is tested for smooth latch action, corrosion resistance, and long-term durability—backed by up to a 5-year warranty.",
    features: [
      "Mortise Locks & Multi-Point Cylinders",
      "Solid Brass, SS-304 & Zinc Alloy Builds",
      "PVD Gold, Matte Black, Satin & Antique Finishes",
      "Heavy-Duty Ball-Bearing Door Hinges",
      "Main Door Pull Handles & Pooja Bells",
      "Up to 5-Year Mechanism Warranty"
    ],
    specs: {
      material: "Forged Brass / SS-304 / Zinc Alloy",
      finish: "Antique Brass, Matte Black, Satin Nickel & PVD",
      compatibility: "30mm to 45mm+ Wooden & WPC Doors",
      security: "Dimple Key & Pin-Cylinder Systems",
      warranty: "5 Years"
    },
    gallery: [imgLocks, imgLocksOld, ...alternativeGallery]
  }
];
