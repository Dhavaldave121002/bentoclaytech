// Single product catalog data aligned with Section 4, 5, 6, 7 & 9 owner facts
export const products = [
  {
    id: 'salt-gel',
    slug: 'salt-gel-attapulgite-powder',
    h1: 'Salt Gel Attapulgite Powder for Saltwater Drilling Fluids',
    name: 'Attapulgite Salt Gel Grade Powder',
    shortName: 'Salt Gel',
    eyebrow: 'Salt Gel Attapulgite Powder (Salt Water Clay)',
    code: 'SG',
    type: 'Drilling Grade',
    form: 'Powder',
    categories: ['drilling', 'industrial'],
    image: '/assets/product-images/Attapulgite Salt Gel Grade Powder.webp',
    desc: 'High-viscosity salt water clay engineered to build and hold suspension in brine and seawater drilling fluids.',
    tagline: 'High-viscosity salt gel attapulgite powder (also specified as salt water clay) delivering minimum 35 cps viscosity at 600 rpm in saline drilling fluids.',
    specChips: [
      { label: 'Viscosity @ 600 rpm', value: 'Min 35 cps' },
      { label: 'Residue > 75 μm', value: 'Max 4.0%' },
      { label: 'Moisture', value: 'Max 8.0%' }
    ],
    inShort: 'Salt gel attapulgite powder builds viscosity in saltwater, seawater and saturated brine drilling fluids through physical fibre entanglement where swelling sodium bentonite flocculates. Data-sheet limits: min 35 cps at 600 rpm, max 4.0% residue > 75 μm, max 8.0% moisture and min 14 ml free swell.',
    overview: [
      'Salt gel attapulgite is a hydrous magnesium aluminium silicate with needle-like crystals that form a random mechanical suspension network in fresh water, seawater and heavy brines. Unlike sodium bentonite (covered under API 13A Section 9), attapulgite does not rely on osmotic platelet swelling and maintains carrying capacity in high-electrolyte mud systems.',
      'Compared against standard API 13A Section 12 attapulgite, Salt Gel is processed to tighter screen-residue (max 4.0% above 75 μm) and higher dial reading (min 35 cps at 600 rpm) requirements for offshore, coastal and deep salt-formation drilling.'
    ],
    technicalSections: [
      {
        id: 'salt-gel-api-13a-comparison',
        heading: 'Comparing Salt Gel and API 13A Section 12 drilling grades',
        paragraphs: [
          [
            'Both Salt Gel and our ',
            { label: 'API 13A Section 12 attapulgite powder', to: '/products/api-13a-section-12-attapulgite-powder' },
            ' thicken freshwater, seawater and saturated brine muds through needle-crystal mechanical suspension where swelling bentonite flocculates. Specify Salt Gel when well programmes require a higher 35 cps minimum dial reading at 600 rpm and finer 4.0% maximum screen residue above 75 μm; select API 13A Section 12 when tender specifications call for standard 30 cps / 8.0% API RP 13B-1 tolerances. Orders are packed in 25 kg HDPE bags or 1 metric ton (MT) jumbo bags and quoted via our ',
            { label: 'commercial RFQ desk', to: '/contact#rfq' },
            '.'
          ]
        ]
      }
    ],
    specs: [
      { parameter: 'Suspension properties — 600 rpm reading', requirement: 'Min 35 cps', result: null },
      { parameter: 'Wet screen residue > 75 μm (200 mesh)', requirement: 'Max 4.0%', result: null },
      { parameter: 'Moisture', requirement: 'Max 8.0%', result: null },
      { parameter: 'Free swell', requirement: 'Min 14 ml', result: null }
    ],
    specNote: 'Values match the published Bento Clay Tech Salt Gel technical specification. Tested on composite production samples; lot-wise Certificate of Analysis (COA) issued on order.',
    apps: [
      'Saltwater, seawater and saturated brine oil well drilling muds',
      'Coastal and offshore workover and completion fluids',
      'Water well and civil diaphragm-wall slurry drilling in brackish water',
      'Geothermal and high-temperature well drilling',
      'High-viscosity petrochemical and construction chemical suspensions',
      'Binder for powder granulation and industrial detergents'
    ],
    industries: [
      'Oil & Gas Drilling',
      'Water Well Drilling',
      'Offshore & Brine Workover',
      'Petrochemical',
      'Construction Chemicals'
    ],
    packing: '25 kg HDPE bags with inner PE liner; 1 metric ton (MT) jumbo bags and ISPM-15 export pallets on request.',
    packagingDetails: {
      packing: '25 kg HDPE bags with inner PE moisture liner; 1 metric ton (MT) jumbo bags on request; ISPM-15 palletization available for container loads.',
      moq: 'Confirmed per destination and bag format during quotation (both export containers and domestic full-truckload enquiries accepted).',
      leadTime: 'Confirmed upon order scheduling from Kardej, Bhavnagar plant.',
      ports: 'Mundra, Pipavav and Nhava Sheva ports on request for export dispatches.',
      incoterms: 'EXW Bhavnagar, FOB, CIF and CFR terms agreed per order.'
    },
    supplyAreas: 'Supplied directly from our Kardej, Bhavnagar processing works in Gujarat for onshore and coastal drilling programmes across India by road transport. For export buyers seeking salt gel (sea water drilling clay), container shipments via Mundra, Pipavav and Nhava Sheva ports are arranged on request upon order confirmation.',
    pdsName: 'PDS-Attapulgite-Salt-Gel-Grade-Bentoclay-Claytech.pdf',
    blogSlug: 'salt-gel-grade-drilling-clay-spotlight',
    defaultRfqApplication: 'Drilling fluid',
    highlights: [
      { label: 'Viscosity at 600 rpm', value: 'Min 35 cps' },
      { label: 'Residue > 75 μm', value: 'Max 4.0%' },
      { label: 'Moisture', value: 'Max 8.0%' },
      { label: 'Free Swell', value: 'Min 14 ml' }
    ],
    tags: [
      '600 rpm reading: min 35 cps',
      'Residue > 75 μm: max 4.0%',
      'Free swell: min 14 ml'
    ],
    faqs: [
      {
        q: 'What is salt gel?',
        a: 'Salt gel is a high-viscosity attapulgite drilling clay grade formulated for saltwater, seawater and saturated brine drilling fluids.'
      },
      {
        q: 'How does it differ from API 13A grade?',
        a: 'Salt Gel specifies tighter physical limits: minimum 35 cps at 600 rpm, maximum 4.0% residue above 75 μm, maximum 8.0% moisture and minimum 14 ml free swell.'
      },
      {
        q: 'Where is it used?',
        a: 'Offshore drilling muds, coastal water wells, salt-dome drilling and saturated brine workover fluids where standard bentonite loses viscosity.'
      },
      {
        q: 'How is Salt Gel attapulgite packed?',
        a: 'Standard supply is 25 kg HDPE bags with an inner moisture liner, with 1 MT jumbo bags or palletized loads arranged on request.'
      }
    ],
    related: ['api-13a-section-12-attapulgite-powder', 'attapulgite-natural-powder']
  },
  {
    id: 'api-13a',
    slug: 'api-13a-section-12-attapulgite-powder',
    h1: 'API 13A Section 12 Attapulgite Powder',
    specsHeading: 'API Specification 13A Section 12 Physical Specifications',
    name: 'Attapulgite Powder API-13A Section 12 Grade',
    shortName: 'API-13A Sec 12',
    eyebrow: 'API 13 Sec-12 / API 13A Section 12 Drilling Clay',
    code: 'A13',
    type: 'Drilling Grade',
    form: 'Powder',
    categories: ['drilling'],
    image: '/assets/product-images/Attapulgite Powder API-13A Section 12 Grade.webp',
    desc: 'Attapulgite API 13A drilling grade manufactured to meet API Specification 13A Section 12 physical requirements for saline drilling muds.',
    tagline: 'Drilling-grade API 13A Section 12 attapulgite (also referenced as API 13 A or API Specification 13A Section 12) manufactured to meet physical viscosity and residue limits for saline mud systems.',
    specChips: [
      { label: 'Fann 35 @ 600 rpm', value: 'Min 30 cps' },
      { label: 'Residue > 75 μm', value: 'Max 8.0%' },
      { label: 'Test Method', value: 'API RP 13B-1' }
    ],
    inShort: 'API 13A Section 12 attapulgite is drilling-grade attapulgite clay manufactured to meet API Specification 13A Section 12 physical requirements for saltwater-based drilling fluids: minimum 30 cps viscometer reading at 600 rpm (Fann 35) and maximum 8.0% wet screen residue > 75 μm, tested per API RP 13B-1 on composite daily production samples.',
    overview: [
      'API 13A Section 12 covers drilling-grade attapulgite for saltwater-based muds, whereas Section 9 covers sodium bentonite. Attapulgite builds suspension viscosity by needle-like fibre entanglement and is not collapsed by dissolved salt the way swelling bentonite is.',
      'Each production lot is controlled on Fann 35 rheology and wet screen residue on a composite sample representing no more than one day of production. Associated accessory minerals naturally include quartz, feldspar and calcite. Describing this product as manufactured to meet API 13A Section 12 physical requirements does not imply an API Monogram license.'
    ],
    technicalSections: [
      {
        id: 'attapulgite-vs-bentonite-api13a',
        heading: 'Attapulgite vs bentonite in salt-contaminated drilling fluids (API 13A)',
        paragraphs: [
          [
            'Comparing attapulgite vs bentonite clarifies why mud engineers specify API 13A Section 12 attapulgite (commonly queried as API 13 A or API Specification 13A Section 12) whenever boreholes penetrate saltwater aquifers, coastal strata or evaporite zones. Sodium bentonite covered under Section 9 relies on electrostatic platelet swelling and flocculates when electrolytes enter the fluid. In attapulgite salt-contaminated drilling programmes, an attapulgite clay drilling mud maintains carrying viscosity because rigid palygorskite needles disperse mechanically into a brush-heap lattice unaffected by dissolved salts. To match the API 13A specification for drilling materials, production batches target min 30 cps at 600 rpm (Fann 35) and max 8.0% wet residue > 75 μm per API RP 13B-1. For tighter 35 cps viscosity, see our ',
            { label: 'Salt Gel attapulgite powder', to: '/products/salt-gel-attapulgite-powder' },
            ', submit tonnage in metric tons (MT) in the ',
            { label: 'Specification form below', to: '#customizer-section' },
            ', or ',
            { label: 'contact our export desk', to: '/contact#rfq' },
            '.'
          ]
        ]
      }
    ],
    specs: [
      { parameter: 'Viscometer reading at 600 rpm (Fann 35)', requirement: 'Min 30 cps', result: null },
      { parameter: 'Wet screen residue > 75 μm (200 mesh)', requirement: 'Max 8.0%', result: null },
      { parameter: 'Moisture', requirement: 'Confirmed per batch COA', result: null }
    ],
    specNote: 'Manufactured to meet API Specification 13A, Section 12 physical requirements and tested per API RP 13B-1 on daily composite production samples. Moisture limit (10% vs 16% specification window) is confirmed with lot COA during quotation.',
    apps: [
      'Saltwater-based oil and gas well drilling muds',
      'Water well and directional drilling in saline strata',
      'Brine workover fluids and cementing spacer slurries',
      'High-viscosity civil foundation and piling slurries'
    ],
    industries: [
      'Oil & Gas Drilling',
      'Water Well Drilling',
      'Petrochemical',
      'Geothermal Drilling'
    ],
    packing: '25 kg HDPE bags with inner liner; 1 metric ton (MT) jumbo bags on request; ISPM-15 pallets where required.',
    packagingDetails: {
      packing: '25 kg HDPE bags with inner liner; 1 metric ton (MT) jumbo bags on request; ISPM-15 heat-treated pallets for containerized export.',
      moq: 'Confirmed per grade, packing and destination via RFQ (containerized FCL and domestic full-truckload enquiries accepted).',
      leadTime: 'Confirmed on order scheduling at Kardej, Bhavnagar plant.',
      ports: 'Export shipments from Mundra, Pipavav and Nhava Sheva ports on request.',
      incoterms: 'EXW Bhavnagar, FOB, CIF and CFR commercial terms quoted on request.'
    },
    supplyAreas: 'Dispatched from our processing works in Kardej, Bhavnagar, Gujarat to drilling mud suppliers and oilfield contractors across India by truckload. Containerized export orders for API 13A Section 12 attapulgite powder are arranged on request through Mundra, Pipavav and Nhava Sheva ports with lot COA documentation.',
    pdsName: 'PDS-Attapulgite-API-13A-Section-12-Bentoclay-Claytech.pdf',
    blogSlug: 'api-spec-13a-section-12-attapulgite-standards',
    defaultRfqApplication: 'Drilling fluid',
    highlights: [
      { label: 'Viscosity at 600 rpm', value: 'Min 30 cps' },
      { label: 'Residue > 75 μm', value: 'Max 8.0%' },
      { label: 'Test Standard', value: 'API RP 13B-1' },
      { label: 'Packing', value: '25 kg HDPE / 1 MT bag' }
    ],
    tags: [
      'Viscometer @ 600 rpm: min 30 cps',
      'Residue > 75 μm: max 8.0%',
      'Meets API Spec 13A Sec 12'
    ],
    faqs: [
      {
        q: 'What is API 13A Section 12 attapulgite?',
        a: 'Drilling-grade attapulgite clay manufactured to meet the physical requirements of API Specification 13A Section 12 for saltwater-based drilling fluids.'
      },
      {
        q: 'What is the difference between API 13A Section 9 and Section 12?',
        a: 'Section 9 covers sodium bentonite, which loses viscosity in salt water. Section 12 covers attapulgite, which builds viscosity in salt water through fibre entanglement.'
      },
      {
        q: 'What are the test limits?',
        a: 'Minimum 30 cps viscometer reading at 600 rpm (Fann 35) and maximum 8.0% wet screen residue above 75 μm. Lot moisture limits are confirmed on batch COA during quotation.'
      },
      {
        q: 'What packing and MOQ do you offer?',
        a: '25 kg HDPE bags with inner liner and 1 MT jumbo bags on request; MOQ and pallet configuration are confirmed per destination during quotation.'
      },
      {
        q: 'Do you provide a COA?',
        a: 'Lot-wise Certificate of Analysis (COA) testing is prepared on daily production composite samples — request sample COA documentation with your enquiry.'
      }
    ],
    related: ['salt-gel-attapulgite-powder', 'attapulgite-natural-powder']
  },
  {
    id: 'natural-powder',
    slug: 'attapulgite-natural-powder',
    h1: 'Natural Attapulgite Powder 200 Mesh',
    name: 'Attapulgite Natural Powder',
    shortName: 'Natural Powder',
    eyebrow: 'Natural 200 Mesh Attapulgite Powder',
    code: 'NP',
    type: 'Natural Grade',
    form: 'Powder',
    categories: ['natural', 'industrial'],
    image: '/assets/product-images/Attapulgite Natural Powder.webp',
    desc: 'Natural 200 mesh attapulgite powder for agrochemical carriers, fertilizer anti-caking and feed binders.',
    tagline: 'Unmodified 200 mesh (75 μm) natural attapulgite powder offering high sorptive porosity, neutral pH and non-swelling flowability.',
    specChips: [
      { label: 'Fineness (200 Mesh)', value: 'Min 95% pass 75 μm' },
      { label: 'Moisture (PDS)', value: '8–12% (10.4%)' },
      { label: 'pH / Sp. Gravity', value: 'pH 7.6 / 2.39' }
    ],
    inShort: 'Natural attapulgite powder 200 mesh is a non-swelling, unmodified hydrated magnesium aluminium silicate powder (min 95% passing 75 μm) engineered for agrochemical wettable powders, fertilizer anti-caking and animal feed binding.',
    overview: [
      'Produced by controlled drying and classification to 200 mesh (75 μm), Natural Attapulgite Powder retains natural internal micro-channels and needle-like particle morphology without synthetic surface modifiers.',
      'Its chemical compatibility and non-swelling behaviour support dry formulation flow, liquid active absorption, pellet binding and anti-caking barriers across agricultural and chemical processing.'
    ],
    technicalSections: [
      {
        id: 'fertilizer-anticaking-binding',
        heading: 'Attapulgite as fertilizer anti-caking and binding agent',
        paragraphs: [
          [
            'Fertilizer plants and agrochemical blenders use an inorganic attapulgite binding agent for fertilizer conditioning and granulation when hygroscopic NPK prills, urea-phosphate blends or micronutrient mixes lump in humid storage. Recording a near-neutral reported pH of 7.6 (6.5–8.5 spec) and fine 200 mesh classification (minimum 95% passing 75 μm), Natural Attapulgite Powder coats fertilizer grains evenly without triggering acid-base reactions or premature nitrogen volatilization. Its non-swelling, microporous palygorskite needles simultaneously absorb trace surface moisture and excess liquid phases while improving hopper flowability across prilling drums and bagging lines. Feed formulators also apply this grade as a mineral pellet binder. Compare screened ',
            { label: '1–5 mm Natural Attapulgite Granules', to: '/products/attapulgite-natural-granules-1-5mm' },
            ' or ',
            { label: 'request bulk tonnage pricing', to: '/contact#rfq' },
            '.'
          ]
        ]
      }
    ],
    specs: [
      { parameter: 'Particle fineness — 200 mesh (75 μm)', requirement: 'Min 95% passing', result: null },
      { parameter: 'Moisture', requirement: '8–12%', result: '10.4%' },
      { parameter: 'Form', requirement: 'Powder', result: 'Powder' },
      { parameter: 'Colour', requirement: 'Off white', result: 'Off white' },
      { parameter: 'pH', requirement: '6.5–8.5', result: '7.6' },
      { parameter: 'Specific gravity', requirement: '2.3–2.4', result: '2.39' },
      { parameter: 'Al2O3', requirement: '5–10%', result: '6.2%' },
      { parameter: 'Fe2O3', requirement: '4–5%', result: '4.6%' },
      { parameter: 'SiO2', requirement: '36–42%', result: '40.2%' },
      { parameter: 'CaO', requirement: '4–5%', result: '4.8%' },
      { parameter: 'MgO', requirement: '8–12%', result: '8.42%' },
      { parameter: 'LOI', requirement: '20–25%', result: '24.2%' }
    ],
    specNote: 'Requirements and reported chemical/physical values reproduce the published Natural Attapulgite Powder PDS alongside the 200 mesh (75 μm) fineness specification.',
    apps: [
      'Agrochemical wettable powder (WP) carriers',
      'Fertilizer anti-caking and granule conditioning',
      'Animal feed pellet binders and mineral carriers',
      'Industrial floor absorbents and sweeping compounds',
      'Drilling and civil slurry base formulations'
    ],
    industries: [
      'Agriculture & Agrochemicals',
      'Animal Feed Binders',
      'Fertilizers',
      'Industrial Absorbents'
    ],
    packing: '25 kg HDPE bags with inner PE liner; 1 metric ton (MT) jumbo bulk bags on request.',
    packagingDetails: {
      packing: '25 kg HDPE bags with inner liner; 1 metric ton (MT) bulk bags arranged on commercial request.',
      moq: 'Confirmed per grade, packing and destination via RFQ (export container and domestic truckload enquiries accepted).',
      leadTime: 'Confirmed on order confirmation at Kardej, Bhavnagar facility.',
      ports: 'Export shipments from Mundra, Pipavav and Nhava Sheva ports on request.',
      incoterms: 'EXW Bhavnagar, FOB, CIF and CFR commercial terms quoted on enquiry.'
    },
    supplyAreas: 'Agrochemical formulators, fertilizer blenders and livestock feed producers procure 200 mesh natural attapulgite powder directly from our Kardej, Bhavnagar plant by domestic truck transport. Containerized export dispatches from Mundra, Pipavav and Nhava Sheva ports are quoted on request.',
    pdsName: 'PDS-Natural-Attapulgite-Powder-Bentoclay-Claytech.pdf',
    blogSlug: 'natural-powder-agricultural-carriers',
    defaultRfqApplication: 'Agro / feed',
    highlights: [
      { label: '200 Mesh Fineness', value: 'Min 95% pass 75 μm' },
      { label: 'pH (reported)', value: '7.6 (6.5–8.5 spec)' },
      { label: 'Specific Gravity', value: '2.39 (2.3–2.4 spec)' },
      { label: 'Packing', value: '25 kg HDPE with liner' }
    ],
    tags: [
      'Fineness: 95% passing 200 mesh',
      'pH: 7.6 (6.5–8.5)',
      'Specific gravity: 2.39'
    ],
    faqs: [
      {
        q: 'What does 200 mesh mean?',
        a: 'Particle sizing where at least 95% passes through a standard 200 mesh (75 μm) test sieve.'
      },
      {
        q: 'What are the primary uses?',
        a: 'Carrier for agrochemical wettable powders, fertilizer anti-caking coatings, animal feed pellet binders and industrial absorbents.'
      },
      {
        q: 'Does natural attapulgite swell in water?',
        a: 'No. Attapulgite is a non-swelling, fibrous clay mineral that maintains free flow and high liquid-holding pore volume.'
      },
      {
        q: 'What are the published chemical and pH specifications?',
        a: 'Reported values on the PDS include pH 7.6, moisture 10.4%, specific gravity 2.39, SiO2 40.2% and MgO 8.42%.'
      }
    ],
    related: ['attapulgite-natural-granules-1-5mm', 'premium-325-attapulgite-powder']
  },
  {
    id: 'flux-fine',
    slug: 'flux-fine-200-attapulgite-powder',
    h1: 'Flux Fine-200 Attapulgite for Foundry Core Wash',
    name: 'Attapulgite Flux Fine-200 (Foundry Flux) Powder',
    shortName: 'Flux Fine-200',
    eyebrow: 'Flux Fine-200 Foundry Attapulgite Binder',
    code: 'F200',
    type: 'Foundry Grade',
    form: 'Powder',
    categories: ['industrial'],
    image: '/assets/product-images/Attapulgite Flux Fine-200 (Foundry Flux) Powder.webp',
    desc: 'Attapulgite binder and suspension additive for foundry core wash, refractory slurries and high-temperature casting.',
    tagline: 'Foundry-grade attapulgite binder specified for min 95 ml swelling index (1 hr), 200 mesh fineness and thermal stability above 1400°C.',
    specChips: [
      { label: 'Swelling Index (1 hr)', value: 'Min 95 ml' },
      { label: 'Thermal Stability', value: 'Above 1400°C' },
      { label: 'FSV / 200 Mesh', value: '12–14 ml / 98% max' }
    ],
    inShort: 'Flux Fine-200 is a foundry attapulgite binder developed to suspend dense refractory fillers (zircon, graphite, olivine, silica) in water- and alcohol-based mould and core washes while resisting temperatures above 1400°C.',
    overview: [
      'In foundry mould and core washes, heavy refractory flours settle rapidly unless supported by an inorganic thixotropic binder. Flux Fine-200 builds a shear-thinning suspension grid with minimum 95 ml swelling index at 1 hour and 85 ml minimum at 24 hours.',
      'Stable above 1400°C per product technical guidance, the mineral forms a uniform refractory coating film on sand cores without sagging or teardrop defects during dipping, brushing or spraying.'
    ],
    specs: [
      { parameter: 'Swelling index 1 hr', requirement: 'Min 95 ml', result: null },
      { parameter: 'Swelling index 24 hrs', requirement: 'Min 85 ml', result: null },
      { parameter: 'Particle size 200 mesh (wet)', requirement: 'Max 98% (PDS)', result: null },
      { parameter: 'Free Swell Volume (FSV)', requirement: '12–14 ml', result: null },
      { parameter: 'Thermal stability', requirement: 'Above 1400°C', result: null },
      { parameter: 'Moisture', requirement: '8–12%', result: null },
      { parameter: 'pH', requirement: '6.5–8.5', result: null },
      { parameter: 'Colour / Form', requirement: 'Off white powder', result: null },
      { parameter: 'Al2O3', requirement: '5–10%', result: null },
      { parameter: 'Fe2O3', requirement: '4–5%', result: null },
      { parameter: 'SiO2', requirement: '36–42%', result: null },
      { parameter: 'CaO', requirement: '4–5%', result: null },
      { parameter: 'MgO', requirement: '8–12%', result: null },
      { parameter: 'LOI', requirement: '20–25%', result: null }
    ],
    specNote: 'Physical/chemical values from the published Flux Fine-200 Product Data Sheet and Section 5 owner specifications.',
    apps: [
      'Foundry mould and core wash slurry suspension',
      'Continuous casting flux and refractory wash blends',
      'Sand casting inorganic binder systems',
      'Abrasive slurry and metal-drawing lubricant suspension',
      'Construction chemicals and fertilizer formulations'
    ],
    industries: [
      'Foundry & Metal Casting',
      'Ceramics & Refractories',
      'Abrasives & Polishes',
      'Construction Chemicals'
    ],
    packing: '25 kg HDPE bags with inner PE liner; 1 metric ton (MT) jumbo bags on request.',
    packagingDetails: {
      packing: '25 kg HDPE bags with inner liner; 1 metric ton (MT) bulk bags arranged on request.',
      moq: 'Confirmed per foundry requirement and delivery location during quotation.',
      leadTime: 'Confirmed upon scheduling from Kardej, Bhavnagar plant.',
      ports: 'Export shipments from Mundra, Pipavav and Nhava Sheva ports on request.',
      incoterms: 'EXW Bhavnagar, FOB, CIF and CFR commercial terms agreed per order.'
    },
    supplyAreas: 'Indian iron and steel foundries, refractory wash blenders and metallurgical casting plants receive Flux Fine-200 by truck dispatch directly from Kardej, Bhavnagar, Gujarat. International foundry supply can be containerized through Mundra, Pipavav and Nhava Sheva ports on request.',
    pdsName: 'PDS-Flux-Fine-200-Attapulgite-Bentoclay-Claytech.pdf',
    blogSlug: 'flux-fine-200-foundry-core-wash',
    defaultRfqApplication: 'Foundry',
    highlights: [
      { label: 'Swelling Index (1 hr)', value: 'Min 95 ml' },
      { label: 'Thermal Stability', value: 'Above 1400°C' },
      { label: 'Free Swell Volume', value: '12–14 ml' },
      { label: 'Packing', value: '25 kg HDPE with liner' }
    ],
    tags: [
      'Swelling index 1 hr: min 95 ml',
      'Thermal stability: > 1400°C',
      'FSV: 12–14 ml'
    ],
    faqs: [
      {
        q: 'What is Flux Fine-200 used for?',
        a: 'As an attapulgite binder suspending refractory fillers such as zircon, graphite, olivine and silica in foundry mould and core washes.'
      },
      {
        q: 'What is its heat resistance?',
        a: 'Flux Fine-200 remains thermally stable above 1400°C per technical product guidance.'
      },
      {
        q: 'What swelling index and FSV values are specified?',
        a: 'Swelling index is minimum 95 ml at 1 hour and minimum 85 ml at 24 hours, with Free Swell Volume (FSV) at 12–14 ml.'
      },
      {
        q: 'What particle sizing does it carry?',
        a: 'Particle size at 200 mesh (wet) is specified on the data sheet at 98% maximum.'
      }
    ],
    related: ['premium-325-attapulgite-powder', 'attapulgite-natural-powder']
  },
  {
    id: 'premium-325',
    slug: 'premium-325-attapulgite-powder',
    h1: 'Premium 325 Mesh Attapulgite Powder for Paints and Coatings',
    name: 'Attapulgite Premium 325 Powder',
    shortName: 'Premium 325',
    eyebrow: 'Micronised / Micronized 325 Mesh Attapulgite',
    code: 'P325',
    type: 'Premium Grade',
    form: 'Powder',
    categories: ['industrial'],
    image: '/assets/product-images/Attapulgite Premium 325 Powder.webp',
    desc: 'Superfine 325 mesh (44 μm) micronised / micronized attapulgite thixotrope for paints, coatings, adhesives and sealants.',
    tagline: 'Superfine 325 mesh (below 44 μm) micronised / micronized attapulgite thixotrope controlled for 1200–1600 cP Brookfield viscosity and anti-sag suspension.',
    specChips: [
      { label: '325 Mesh (Wet)', value: 'Below 44 μm (98.5%)' },
      { label: 'Brookfield Viscosity', value: '1200–1600 cP' },
      { label: 'BET Surface Area', value: '210 m²/g ±10%' }
    ],
    inShort: 'Premium 325 is a superfine micronised / micronized attapulgite powder (below 44 μm; 325 mesh wet 98.5% max) delivering inorganic thixotropy, pigment anti-settling and syneresis control in paints, coatings, adhesives and sealants.',
    overview: [
      'Fine needle-like attapulgite particles disperse into an inorganic gel network that resists pigment settling in can storage while shearing smoothly under brush, roller or spray application and recovering viscosity immediately afterward.',
      'Unlike organic cellulosic thickeners, inorganic attapulgite is not degraded by enzymatic or microbial attack, supporting consistent shelf stability across emulsion paints, textured coatings, tape joint compounds and sealants.'
    ],
    technicalSections: [
      {
        id: 'adhesives-sealants-coatings-thickener',
        heading: 'Attapulgite as a thickener in adhesives, sealants and coating systems',
        paragraphs: [
          [
            'Coatings chemists and mastic producers incorporate attapulgite based adhesives, industrial sealants and architectural coating systems when organic cellulosic thickeners experience syneresis, sagging or microbial enzyme thinning. Controlled below 44 μm (325 mesh wet 98.5% max) with 1200–1600 cP Brookfield viscosity (7% in water at 50 rpm) and 210 m²/g ±10% BET surface area per the published data sheet, Premium 325 establishes a shear-thinning needle-crystal network that thins under trowel, brush or spray shear and recovers yield stress rapidly at rest. Formulators developing elastomeric mastics and attapulgite waterproofing coating bases also evaluate its inorganic thixotropy for pigment and filler suspension (application-specific waterproofing formulation performance should be confirmed via lab trials). Compare our ',
            { label: 'Flux Fine-200 foundry binder', to: '/products/flux-fine-200-attapulgite-powder' },
            ' or ',
            { label: 'request evaluation samples', to: '/contact#rfq' },
            '.'
          ]
        ]
      }
    ],
    specs: [
      { parameter: 'Particle size — 325 mesh (wet, < 44 μm)', requirement: '98.5% max', result: null },
      { parameter: 'Brookfield viscosity (7% water & 50 rpm)', requirement: '1200–1600 cP', result: null },
      { parameter: 'Surface area (BET) m2/g', requirement: '210 ± 10%', result: null },
      { parameter: 'Moisture', requirement: '6–8%', result: null },
      { parameter: 'Oil absorption (ml/100 g)', requirement: '100', result: null },
      { parameter: 'Bulk density', requirement: '0.3–0.4 gm/ml', result: null },
      { parameter: 'pH (2% in water)', requirement: '7–9', result: null },
      { parameter: 'Specific gravity', requirement: '2.3–2.4', result: null },
      { parameter: 'Colour / Form', requirement: 'Off white powder', result: null },
      { parameter: 'Al2O3', requirement: '5–10%', result: null },
      { parameter: 'Fe2O3', requirement: '4–5%', result: null },
      { parameter: 'SiO2', requirement: '36–42%', result: null },
      { parameter: 'CaO', requirement: '4–5%', result: null },
      { parameter: 'MgO', requirement: '8–12%', result: null },
      { parameter: 'LOI', requirement: '20–25%', result: null }
    ],
    specNote: 'Requirements are reproduced directly from the published Premium 325 Product Data Sheet.',
    apps: [
      'Architectural emulsion and industrial protective paints',
      'Anti-sag textured coatings and elastomeric roof mastics',
      'Structural adhesives and joint sealants',
      'Drywall tape joint compounds and liquid suspensions',
      'Ceramics, construction chemicals and detergent formulations'
    ],
    industries: [
      'Paints & Coatings',
      'Adhesives & Sealants',
      'Construction Chemicals',
      'Ceramics & Refractories'
    ],
    packing: '25 kg HDPE bags with inner PE liner; 1 metric ton (MT) jumbo bags on request.',
    packagingDetails: {
      packing: '25 kg HDPE bags with inner moisture liner; 1 metric ton (MT) jumbo bags and export pallets available on request.',
      moq: 'Confirmed per formulation order and destination port or city via RFQ.',
      leadTime: 'Confirmed on order scheduling from Kardej, Bhavnagar plant.',
      ports: 'Export dispatches via Mundra, Pipavav and Nhava Sheva ports on request.',
      incoterms: 'EXW Bhavnagar, FOB, CIF and CFR commercial terms quoted on request.'
    },
    supplyAreas: 'Paint, industrial coatings, sealant and adhesive manufacturers across India procure 25 kg HDPE bags of micronised 325 mesh attapulgite directly from our Kardej, Bhavnagar works. Export containers from Mundra, Pipavav and Nhava Sheva ports are arranged on request.',
    pdsName: 'PDS-Premium-325-Attapulgite-Bentoclay-Claytech.pdf',
    blogSlug: 'premium-325-mesh-paint-thixotrope-guide',
    defaultRfqApplication: 'Paint and coatings',
    highlights: [
      { label: '325 Mesh Fineness', value: '< 44 μm (98.5% wet)' },
      { label: 'Brookfield Viscosity', value: '1200–1600 cP' },
      { label: 'Surface Area (BET)', value: '210 m²/g ±10%' },
      { label: 'Packing', value: '25 kg HDPE with liner' }
    ],
    tags: [
      '325 mesh (< 44 μm): 98.5% max',
      'Brookfield: 1200–1600 cP',
      'BET surface area: 210 ±10% m²/g'
    ],
    faqs: [
      {
        q: 'What does 325 mesh mean?',
        a: 'Particle size below 44 μm (micronised / micronized to 98.5% maximum on 325 mesh wet sieve per the published data sheet).'
      },
      {
        q: 'What is it used for?',
        a: 'Anti-settling, syneresis control, viscosity building and vertical anti-sag thixotropy in paints, coatings, adhesives and sealants.'
      },
      {
        q: 'What viscosity and oil absorption does the data sheet list?',
        a: 'Brookfield viscosity of 1200–1600 cP (7% in water at 50 rpm) and oil absorption of 100 ml/100 g.'
      },
      {
        q: 'What packing options are offered?',
        a: 'Standard 25 kg HDPE bags with inner PE liner, with bulk bags and export pallets quoted on enquiry.'
      }
    ],
    related: ['flux-fine-200-attapulgite-powder', 'attapulgite-natural-powder']
  },
  {
    id: 'granules',
    slug: 'attapulgite-natural-granules-1-5mm',
    h1: 'Natural Attapulgite Granules 1-5 mm',
    name: 'Attapulgite Natural Granules 1 to 5 mm',
    shortName: 'Granules 1–5 mm',
    eyebrow: 'Absorbent Attapulgite Ball Granules (1–5 mm)',
    code: 'NG',
    type: 'Natural Grade',
    form: 'Granules',
    categories: ['natural'],
    image: '/assets/product-images/Attapulgite Natural Granules 1 to 5 mm.webp',
    desc: 'Screened 1 to 5 mm non-swelling attapulgite granules for spill absorbents, cat litter and soil conditioning.',
    tagline: 'Low-dust, non-swelling 1.0–5.0 mm porous attapulgite granules engineered for spill absorbents, cat litter and granular agro carriers.',
    specChips: [
      { label: 'Granule Size', value: '1.0 – 5.0 mm' },
      { label: 'Moisture (PDS)', value: '5–10% (5.6%)' },
      { label: 'Under / Oversize', value: '5% max (2.6%)' }
    ],
    inShort: 'Natural attapulgite granules 1–5 mm are screened, non-swelling porous ball granules with low dust and rapid capillary uptake for oil and chemical spill absorbents, pet litter and soil conditioning.',
    overview: [
      'Screened to a uniform 1.0 to 5.0 mm granular spectrum with tight control on fines and oversize (reported 2.6% against a 5% specification), attapulgite granules retain mechanical firmness even after absorbing liquids.',
      'Unlike swelling clays that collapse into slippery mud when wet, non-swelling magnesium aluminium silicate granules stay rigid on industrial workshop floors, in spill kits and in pet care trays.'
    ],
    technicalSections: [
      {
        id: 'granules-spill-pet-care-performance',
        heading: 'Screened 1–5 mm attapulgite granules for industrial spill control and pet care',
        paragraphs: [
          [
            'Unlike swelling sodium bentonite that softens into slippery mud once saturated, screened 1.0–5.0 mm attapulgite ball granules preserve structural hardness across factory maintenance bays, containment floors and pet litter trays. Laboratory PDS results record low free moisture (5.6% against a 5–10% specification), low under/oversize fines (2.6% vs 5% max) and neutral 7.6 pH. Because absorption acts through internal capillary micro-channels within rigid, fibrous magnesium aluminium silicate grains, industrial lubricants, coolants, fuels and aqueous spills wick directly inside the granule core without breaking down under forklift wheels or foot traffic. Agricultural formulators also deploy 1–5 mm fractions as granular pesticide and slow-release turf carriers. Compare our ',
            { label: '200 mesh Natural Attapulgite Powder', to: '/products/attapulgite-natural-powder' },
            ' or ',
            { label: 'request bulk bag pricing', to: '/contact#rfq' },
            '.'
          ]
        ]
      }
    ],
    specs: [
      { parameter: 'Granule size range', requirement: '1.0–5.0 mm', result: 'Balls granules 1–5 mm' },
      { parameter: 'Under / oversize', requirement: '5% max', result: '2.6%' },
      { parameter: 'Moisture', requirement: '5–10%', result: '5.6%' },
      { parameter: 'Colour / Form', requirement: 'Off white granules', result: 'Off white granules' },
      { parameter: 'pH', requirement: '6.5–8.5', result: '7.6' },
      { parameter: 'Specific gravity', requirement: '2.3–2.4', result: '2.46*' },
      { parameter: 'Al2O3', requirement: '5–10%', result: '6.2%' },
      { parameter: 'Fe2O3', requirement: '4–5%', result: '4.6%' },
      { parameter: 'SiO2', requirement: '36–42%', result: '40.2%' },
      { parameter: 'CaO', requirement: '4–5%', result: '4.8%' },
      { parameter: 'MgO', requirement: '8–12%', result: '8.42%' },
      { parameter: 'LOI', requirement: '20–25%', result: '24.2%' }
    ],
    specNote: 'Requirements and reported test results are reproduced from the published Attapulgite Natural Granules 1–5 mm PDS (*reported specific gravity 2.46 appears as printed on the data sheet).',
    apps: [
      'Industrial oil, fuel and chemical spill absorbents',
      'Non-clumping, low-dust pet care and cat litter granules',
      'Granular carriers for pesticides and slow-release fertilizers',
      'Horticultural soil aeration and moisture conditioning'
    ],
    industries: [
      'Pet Care & Litter',
      'Industrial Absorbents',
      'Agriculture & Agrochemicals',
      'Chemicals & Catalysts'
    ],
    packing: '25 kg HDPE bags with inner liner (20 kg bags or 1000 kg bulk bags on request).',
    packagingDetails: {
      packing: 'Standard 25 kg HDPE bags with inner liner; 20 kg bags or 1000 kg bulk bags confirmed on enquiry.',
      moq: 'Confirmed per destination and bag specification via RFQ (container and full-truckload enquiries accepted).',
      leadTime: 'Confirmed on production scheduling from Kardej, Bhavnagar works.',
      ports: 'Export shipments from Mundra, Pipavav and Nhava Sheva ports on request.',
      incoterms: 'EXW Bhavnagar, FOB, CIF and CFR commercial terms agreed per order.'
    },
    supplyAreas: 'Pet-care brands, industrial spill-control distributors and agro-carrier formulators receive screened 1–5 mm attapulgite granules dispatched from Kardej, Bhavnagar, Gujarat by domestic truckload. Bulk container orders via Mundra, Pipavav and Nhava Sheva ports are arranged on request.',
    pdsName: 'PDS-Natural-Attapulgite-Granules-Bentoclay-Claytech.pdf',
    blogSlug: 'natural-granules-absorbent-pet-care',
    defaultRfqApplication: 'Absorbent / pet care',
    highlights: [
      { label: 'Granule Size', value: '1.0 – 5.0 mm' },
      { label: 'Moisture', value: '5.6% (5–10%)' },
      { label: 'Under / Oversize', value: '2.6% (5% max)' },
      { label: 'Packing', value: '25 kg HDPE / bulk bag' }
    ],
    tags: [
      'Granule size: 1.0–5.0 mm',
      'Moisture: 5.6% (5–10%)',
      'Non-swelling porous granules'
    ],
    faqs: [
      {
        q: 'What size are the granules?',
        a: '1.0 to 5.0 mm screened ball granules, with under/oversize reported at 2.6% against a 5% specification limit.'
      },
      {
        q: 'What are attapulgite granules used for?',
        a: 'Industrial oil and chemical spill absorbents, low-dust cat litter, granular agrochemical carriers and soil conditioning.'
      },
      {
        q: 'Do the granules turn muddy when wet?',
        a: 'No. Attapulgite is non-swelling, so the granules remain structurally intact after liquid uptake.'
      },
      {
        q: 'What packaging options are available?',
        a: 'Standard 25 kg HDPE bags with inner PE liner, with 20 kg packs or 1000 kg bulk bags confirmable via RFQ.'
      }
    ],
    related: ['attapulgite-natural-powder', 'flux-fine-200-attapulgite-powder']
  }
];
