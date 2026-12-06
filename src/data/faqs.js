import { EMAIL, PHONE } from './site.config.js';

export const faqs = [
  {
    category: 'Mineral Fundamentals',
    categoryIcon: '🔬',
    question: 'What is Attapulgite clay and what are its primary industrial applications?',
    summary: 'Attapulgite (palygorskite) is a hydrated magnesium aluminium phyllosilicate mineral with a rod-like or needle-like crystal habit that forms a mechanical network in liquids without relying on sheet swelling.',
    points: [
      { title: 'Drilling Fluids', desc: 'Saline drilling mud viscosifier designed to meet API 13A Section 12 requirements for saltwater wells.' },
      { title: 'Paints & Coatings', desc: 'Inorganic thixotrope for anti-sag, pigment suspension and syneresis control.' },
      { title: 'Foundry Core Wash', desc: 'High-temperature suspension binder for mould and core wash refractory slurries.' },
      { title: 'Agrochemicals', desc: 'Sorptive non-swelling carrier for wettable powders, fertilizers and feed binders.' },
      { title: 'Industrial Absorbents', desc: 'Non-swelling 1–5 mm porous granules for industrial spill absorbents and pet litter.' }
    ],
    tags: ['CAS 12174-11-7', 'Needle Crystal Habit', 'Non-Swelling', 'Mechanical Suspension']
  },
  {
    category: 'Product Range',
    categoryIcon: '📦',
    question: 'Which attapulgite grades does Bento Clay Tech produce?',
    summary: 'Bento Clay Tech processes six standardized powder and granule attapulgite grades at its Kardej, Bhavnagar works in Gujarat:',
    points: [
      { title: '1. Salt Gel Grade Powder', desc: 'Min 35 cps @ 600 rpm · Tighter screen residue (max 4.0%) and max 8.0% moisture for saline and brine drilling.' },
      { title: '2. API-13A Section 12 Grade', desc: 'Min 30 cps @ 600 rpm · Drilling grade manufactured to meet API Spec 13A Section 12 physical requirements.' },
      { title: '3. Natural Attapulgite Powder', desc: '200 mesh (95% passing 75 μm) · Unmodified sorptive carrier for agrochemicals, fertilizers and feed binders.' },
      { title: '4. Flux Fine-200 Foundry Flux', desc: 'Min 95 ml swelling index (1 hr) · Thermally stable above 1400°C for foundry mould and core washes.' },
      { title: '5. Premium 325 Micronised Powder', desc: 'Below 44 μm (98.5% wet) / 1200–1600 cP · Superfine rheology modifier for paints, mastics and sealants.' },
      { title: '6. Natural Granules (1–5 mm)', desc: '1.0–5.0 mm screened sizing · Low-dust, non-swelling porous granules for spill absorbents and cat litter.' }
    ],
    tags: ['6 Product Grades', 'API 13A Section 12', 'Micronised 325 Mesh', '1–5 mm Granules']
  },
  {
    category: 'Custom Manufacturing',
    categoryIcon: '🎨',
    question: 'Can Bento Clay Tech customize particle sizing, moisture or mineral tone?',
    summary: 'Subject to minimum batch review, our Bhavnagar processing lines can adjust mesh classification, moisture drying targets and mineral tone against buyer formulation requirements.',
    points: [
      { title: 'Standard Mineral Tones', desc: 'Natural off-white and light cream/tan fractions sorted before milling.' },
      { title: 'Custom Mesh & Shade Matching', desc: 'Target particle sieve cuts and tone blending reviewed against buyer sample specifications.' },
      { title: 'Batch COA Verification', desc: 'Custom lots are tested in-house against agreed rheological or particle parameters.' }
    ],
    tags: ['Custom Mesh Cuts', 'Sample Evaluation', 'Batch Testing', 'Grade Flexibility']
  },
  {
    category: 'Drilling Engineering',
    categoryIcon: '🛢️',
    question: 'What is the difference between API 13A Section 9 and Section 12?',
    summary: 'API Specification 13A Section 9 covers sodium bentonite, which relies on osmotic swelling between clay platelets and loses viscosity in saltwater. Section 12 covers attapulgite, which builds viscosity in saline and brine fluids through physical fibre entanglement.',
    points: [
      { title: 'Electrolyte Tolerance', desc: 'Attapulgite maintains cutting suspension in saltwater, seawater and brine muds without flocculating.' },
      { title: 'Mechanical Gel Lattice', desc: 'Rod-like crystals entangle physically upon shear dispersion and recover gel strength when circulation pauses.' },
      { title: 'Test Standard', desc: 'Evaluated on Fann 35 viscometers and wet sieve screens per API RP 13B-1 procedures.' }
    ],
    tags: ['API 13A Section 12', 'Saltwater Drilling', 'Fibre Entanglement', 'API RP 13B-1']
  },
  {
    category: 'Quality & Testing',
    categoryIcon: '🛡️',
    question: 'How is API Specification 13A Section 12 tested on production lots?',
    summary: 'Production lots are manufactured to meet API Specification 13A Section 12 physical requirements and tested in-house per API RP 13B-1 on composite daily production samples. Describing a grade as meeting specification does not imply an API Monogram license.',
    points: [
      { title: 'Fann 35 Rheometer Reading', desc: 'Dial reading at 600 rpm tested in saline suspension against the minimum 30 cps requirement.' },
      { title: 'Wet Screen Residue', desc: 'Material retained on > 75 μm (200 mesh) wet sieve tested against the maximum 8.0% requirement.' },
      { title: 'Moisture Window (F7 Note)', desc: 'Site specification notes max 16.0% while the printed PDS lists max 10.0%; batch moisture is confirmed on the lot COA.' },
      { title: 'Composite Daily Sampling', desc: 'Tested on daily production composite samples, with lot-wise COA prepared for orders.' }
    ],
    tags: ['API RP 13B-1', 'Fann 35 @ 600 rpm', 'Lot COA Available', 'Wet Sieve Tested']
  },
  {
    category: 'Export Logistics',
    categoryIcon: '🚢',
    question: 'What packaging and containerization options are available?',
    summary: 'Standard supply uses heavy-duty moisture-barrier bags suited for domestic truckload transport and maritime container shipping on request:',
    points: [
      { title: '25 kg / 50 kg HDPE Bags', desc: 'Woven HDPE bags fitted with an inner polyethylene (PE) moisture-barrier liner.' },
      { title: '1 metric ton (MT) (1,000 kg) Bulk Bags', desc: 'FIBC jumbo sacks with lifting loops arranged per buyer handling setup.' },
      { title: 'ISPM-15 Pallets', desc: 'Heat-treated ISPM-15 export pallets with stretch-wrap available on request.' },
      { title: 'Container Loading', desc: 'Standard 20ft FCL containers load approximately 20 to 22 MT depending on packing format and port limits.' }
    ],
    tags: ['25 kg HDPE + PE Liner', '1 MT Bulk Bags', 'ISPM-15 Pallets', '20ft FCL Option']
  },
  {
    category: 'Shipping & Ports',
    categoryIcon: '🌐',
    question: 'Which export ports and Incoterms does Bento Clay Tech support?',
    summary: 'From our Kardej, Bhavnagar processing works in Gujarat, domestic orders move by truckload and export shipments are arranged from Mundra, Pipavav and Nhava Sheva ports on request.',
    points: [
      { title: 'Export Gateway Ports', desc: 'Export containers dispatched via Mundra, Pipavav and Nhava Sheva ports on request.' },
      { title: 'Lead Time & Scheduling', desc: 'Dispatch schedules depend on grade, bag format and order quantity, and are confirmed upon quotation.' },
      { title: 'Commercial Incoterms', desc: 'EXW Bhavnagar, FOB, CIF and CFR terms agreed per order.' }
    ],
    tags: ['Mundra Port', 'Pipavav Port', 'Nhava Sheva Port', 'EXW / FOB / CIF / CFR']
  },
  {
    category: 'Paints & Coatings',
    categoryIcon: '🖌️',
    question: 'How does Premium 325 mesh attapulgite perform in paints and coatings?',
    summary: 'Premium 325 acts as an inorganic thixotropic rheology modifier (below 44 μm, Brookfield viscosity 1200–1600 cP per PDS) for architectural paints, coatings, adhesives and sealants:',
    points: [
      { title: 'Shear-Thinning Flow', desc: 'Thins under brush, roller or spray shear to support smooth leveling and application.' },
      { title: 'Vertical Anti-Sag Control', desc: 'Rebuilds gel structure quickly after application to reduce sagging and drips.' },
      { title: 'Anti-Settling & Syneresis', desc: 'Helps suspend heavy pigments and mineral fillers in storage and resists microbial enzyme breakdown.' }
    ],
    tags: ['Below 44 μm', '1200–1600 cP', 'Anti-Sag', 'Anti-Settling']
  },
  {
    category: 'Industrial Absorbents',
    categoryIcon: '🐾',
    question: 'What are the key properties of Natural Attapulgite Granules 1–5 mm?',
    summary: 'Screened to 1.0–5.0 mm with low fines (2.6% reported under/oversize vs 5% spec, 5.6% moisture, pH 7.6), our porous attapulgite granules absorb industrial spills and pet liquids without turning to mud:',
    points: [
      { title: 'Porous Capillary Uptake', desc: 'Micro-porous granule structure wicks oils, coolants, water and household liquids into the granule core.' },
      { title: 'Non-Swelling Rigid Structure', desc: 'Unlike swelling bentonite, saturated granules retain solid shape under foot or shop traffic.' },
      { title: 'Low Dust & Odor Holding', desc: 'Controlled screening keeps fines low while micropores retain volatile liquid odors.' }
    ],
    tags: ['1.0–5.0 mm Sizing', '5.6% PDS Moisture', 'Non-Swelling', 'Low Dust']
  },
  {
    category: 'Sample Program',
    categoryIcon: '📬',
    question: 'Can buyers request laboratory evaluation samples before bulk ordering?',
    summary: 'Yes, sample enquiries are accepted through our RFQ form or direct WhatsApp/email desk. Sample availability, sample weight, courier charges and accompanying documentation are confirmed against business requests.',
    points: [
      { title: 'Grade-Matched Evaluation', desc: 'Samples represent production-grade screening and drying parameters for your lab validation.' },
      { title: 'Accompanying PDF Data Sheet', desc: 'All 6 grade Product Data Sheets (PDS) are freely downloadable without form gating, with sample COA confirmed on dispatch.' },
      { title: 'Fast Submission', desc: 'Select "Yes" under Need a sample in our RFQ form along with your destination city or port.' }
    ],
    tags: ['Sample Enquiry via RFQ', 'Un-gated PDS Downloads', 'Batch COA Option', 'Lab Evaluation']
  },
  {
    category: 'Order MOQs',
    categoryIcon: '⚖️',
    question: 'What are the minimum order quantities (MOQ) and payment terms?',
    summary: 'Minimum order quantities depend on grade, packing format (25 kg HDPE bags vs 1 MT bulk bags) and domestic truckload or containerized ocean freight routing:',
    points: [
      { title: 'Export Container Reference', desc: 'One 20ft FCL container typically accommodates 20 to 22 MT depending on palletization and port limits.' },
      { title: 'Domestic Truckload Orders', desc: 'Full-truckload and consolidated trial orders are quoted per destination distance and bag specification.' },
      { title: 'Commercial Payment Terms', desc: 'Payment structure (such as T/T or Letter of Credit) and lead time are confirmed per Proforma Invoice.' }
    ],
    tags: ['MOQ Confirmed per RFQ', '20ft FCL Capacity ~20-22 MT', 'Domestic Truck Dispatch', 'L/C or T/T Terms']
  },
  {
    category: 'Storage & Safety',
    categoryIcon: '🏭',
    question: 'How should attapulgite powder and granules be stored?',
    summary: 'Attapulgite is a natural, non-swelling, non-combustible silicate mineral. Storing sealed 25 kg HDPE PE-lined bags in a cool, dry, covered warehouse off the floor preserves target moisture levels.',
    points: [
      { title: 'Moisture Barrier Packaging', desc: 'PE inner liners protect powder and granules against ambient humidity uptake during warehousing and ocean transit.' },
      { title: 'Palletized Stacking', desc: 'Store away from direct ground dampness and open rain exposure.' },
      { title: 'Mineral Handling', desc: 'Standard industrial mineral dust handling PPE (mask / ventilation) is recommended during pouring and mixing.' }
    ],
    tags: ['PE Moisture Liner', 'Dry Covered Storage', 'Non-Combustible', 'Inert Mineral']
  },
  {
    category: 'Export Procurement',
    categoryIcon: '🚢',
    question: 'How do export buyers initiate an order from Kardej, Bhavnagar?',
    summary: 'Bento Clay Tech manufactures all six attapulgite grades in Kardej, Bhavnagar, Gujarat, and arranges export shipments from Mundra, Pipavav and Nhava Sheva ports on request.',
    points: [
      { title: 'Manufacturing Location', desc: 'Processing and packing at our Kardej, Bhavnagar, Gujarat facility.' },
      { title: 'Export Port Gateways', desc: 'Shipments routed through Mundra, Pipavav and Nhava Sheva ports on request under FOB, CIF or CFR terms.' },
      { title: 'Direct Commercial Desk', desc: `Reach our sales desk via the RFQ form, ${PHONE} or ${EMAIL} with grade, quantity and destination port.` }
    ],
    tags: ['Kardej, Bhavnagar', 'Mundra / Pipavav / Nhava Sheva', 'FOB / CIF / CFR', 'Direct RFQ']
  },
  {
    category: 'Delivery Coverage',
    categoryIcon: '🌍',
    question: 'Can Bento Clay Tech supply attapulgite to all states and cities in India?',
    summary: 'We accept delivery enquiries from destinations across India and export enquiries worldwide. Manufacturing and packing are based at our Kardej, Bhavnagar, Gujarat works; freight, lead time, import requirements and commercial terms are confirmed for each destination.',
    points: [
      { title: 'Pan-India Delivery Quotes', desc: 'Share the destination city, state and PIN code so our team can confirm routing, freight and dispatch timing.' },
      { title: 'Worldwide Export Enquiries', desc: 'Export feasibility, documentation and port routing are reviewed for each country and order.' },
      { title: 'Verified Manufacturing Location', desc: 'Manufacturing and packing take place in Kardej, Bhavnagar, Gujarat; we do not claim branch offices in other cities.' }
    ],
    tags: ['India-Wide Supply', 'All States & Cities', 'Worldwide Export Enquiries', 'Destination-Based Freight']
  }
];
