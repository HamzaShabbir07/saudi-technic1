import { PRODUCT_DESCRIPTIONS } from "./shared-data";

const documentImages = {
  nmfire: [new URL("../assets/products/11_nmfire_firefighting_pumps.webp", import.meta.url).href],
  marley: [
    new URL("../assets/products/10_spx_marley_cooling_towers.webp", import.meta.url).href,
    new URL("../assets/products/marley-1.jpg", import.meta.url).href,
  ],
  trosten: [
    new URL("../assets/products/09_trosten_hvac_solutions.webp", import.meta.url).href,
    new URL("../assets/products/13_trosten_air_conditioning_equipment.webp", import.meta.url).href,
    new URL("../assets/products/trosten-1.jpg", import.meta.url).href,
    new URL("../assets/products/trosten-2.jpg", import.meta.url).href,
  ],
  fri: [
    new URL("../assets/products/08_fri_industrial_valves.webp", import.meta.url).href,
    new URL("../assets/products/fri-1.jpg", import.meta.url).href,
    new URL("../assets/products/fri-2.jpg", import.meta.url).href,
  ],
  cleanova: [
    new URL("../assets/products/07_cleanova_pureair_filtration_solutions.webp", import.meta.url).href,
    new URL("../assets/products/14_dollinger_filtration.webp", import.meta.url).href,
    new URL("../assets/products/19_cleanova_dollinger_7_stack_rental_filtration_skid.webp", import.meta.url).href,
    new URL("../assets/products/20_cleanova_dollinger_19_stack_rental_filtration_skid.webp", import.meta.url).href,
    new URL("../assets/products/cleanova-1.jpg", import.meta.url).href,
  ],
  johnson: [
    new URL("../assets/products/06_spx_johnson_industrial_pumps.webp", import.meta.url).href,
    new URL("../assets/products/johnson-1.jpg", import.meta.url).href,
    new URL("../assets/products/johnson-2.jpg", import.meta.url).href,
  ],
  thi: [
    new URL("../assets/products/05_thi_extruder_parts.webp", import.meta.url).href,
    new URL("../assets/products/thi-1.jpg", import.meta.url).href,
    new URL("../assets/products/thi-2.jpg", import.meta.url).href,
  ],
  bran: [
    new URL("../assets/products/04_spx_bran_luebbe_online_analyzers.webp", import.meta.url).href,
    new URL("../assets/products/bran-1.jpg", import.meta.url).href,
    new URL("../assets/products/bran-2.jpg", import.meta.url).href,
  ],
  pipex: [
    new URL("../assets/products/03_pipex_seamless_stainless_tubes_pipes.webp", import.meta.url).href,
    new URL("../assets/products/pipex-1.jpg", import.meta.url).href,
    new URL("../assets/products/pipex-2.jpg", import.meta.url).href,
  ],
  chemineer: [
    new URL("../assets/products/02_nov_chemineer_mixers.webp", import.meta.url).href,
    new URL("../assets/products/chemineer-1.jpg", import.meta.url).href,
    new URL("../assets/products/chemineer-2.jpg", import.meta.url).href,
  ],
  kflex: [new URL("../assets/products/01_k_flex_insulation_systems.webp", import.meta.url).href],
  pureair: [new URL("../assets/products/12_pureair_gas_phase_filtration.webp", import.meta.url).href],
  liberty: [new URL("../assets/products/18_liberty_wastewater_pumps.webp", import.meta.url).href],
  neptune: [new URL("../assets/products/17_neptune_metering_pumps_feed_systems.webp", import.meta.url).href],
  yildiz: [new URL("../assets/products/21_yildiz_positive_displacement_pumps.webp", import.meta.url).href],
  plenty: [
    new URL("../assets/products/15_plenty_filtration.webp", import.meta.url).href,
    new URL("../assets/products/19_plenty_side_entry_mixers.webp", import.meta.url).href,
  ],
  lightnin: [new URL("../assets/products/16_lightnin_industrial_mixers.webp", import.meta.url).href],
};

const detailsByKey = {
  nmfire: {
    title: "NMFIRE Firefighting Pumps",
    overview: "NMFIRE is a global leader in firefighting pumps and systems, certified by UL and FM, and engineered for reliability, safety, and performance. STI supplies complete fire protection pump solutions for industrial facilities, refineries, power plants, and infrastructure projects in Saudi Arabia.",
    range: [
      "End suction centrifugal pumps: 50–2,500 GPM, 69–206 PSI",
      "Vertical shaft turbine pumps: 100–7,500 GPM, 40–377 PSI",
      "In-line centrifugal pumps: 50–1,500 GPM, 40–201 PSI",
      "Split-case centrifugal pumps: 300–8,000 GPM, 40–616 PSI",
    ],
    applications: ["Industrial plants", "Refineries", "Oil & gas facilities", "Power plants", "High-rise buildings", "Marine & offshore"],
    images: documentImages.nmfire,
  },
  marley: {
    title: "SPX Marley Cooling Towers",
    overview: "SPX Cooling Technologies, under the Marley brand, has led cooling tower technology for more than 100 years. STI delivers evaporative cooling solutions, aftermarket services, and upgrades for oil & gas, power generation, and HVAC infrastructure.",
    range: [
      "Crossflow cooling towers: NC, Everest, AV, Aquatower",
      "Counterflow cooling towers: MD, Everest, CP, MCW, Unilite",
      "Hybrid cooling towers: NCWD, PPWD",
      "Special applications: concrete, fiberglass, and custom towers",
      "Fluid coolers and evaporative condensers",
    ],
    applications: ["Oil & gas refineries", "Power generation", "Petrochemicals", "HVAC & district cooling", "Refrigeration", "Marine"],
    images: documentImages.marley,
  },
  trosten: {
    title: "Trosten HVAC Solutions",
    overview: "Trosten Industries Company specializes in centralized air conditioning and kitchen ventilation systems. Its ISO-certified manufacturing and Eurovent-certified performance support residential, commercial, and industrial projects across the Middle East.",
    range: [
      "Air handling units (AHUs), including hygienic models",
      "Heat recovery units with multiple exchanger types",
      "Hygienic AHUs for cleanrooms and hospitals",
      "Fan coil units (FCUs) with EC motors",
      "Ducted split and rooftop packaged units",
      "Ecology units and kitchen ventilation with electrostatic precipitators",
    ],
    applications: ["Commercial buildings", "Hospitals", "Malls", "Industrial facilities", "Kitchens", "Infrastructure projects"],
    images: documentImages.trosten,
  },
  fri: {
    title: "FRI Industrial Valves",
    overview: "FRI Valves (Italy) designs and produces valves for critical-service applications. Its solutions are engineered for superheated steam, cryogenic services, corrosive and erosive fluids, and high-pressure applications. STI supplies API- and EN-standard valves in Saudi Arabia.",
    range: [
      "On/off valves: API 600, 623, 602, 6D, and 6A",
      "Control valves for pressure, flow, and temperature",
      "Special valves for cryogenic, offshore, subsea, and high-pressure service",
      "Floating, trunnion, and double block & bleed ball valves",
      "Swing, tilting, piston, axial-flow, and dual-plate check valves",
      "Plug valves and changeover valves",
    ],
    applications: ["Oil & gas production", "Transmission pipelines", "Refineries", "Power plants", "Offshore & marine", "Cryogenic storage"],
    images: documentImages.fri,
  },
  cleanova: {
    title: "Cleanova & PureAir Filtration Solutions",
    overview: "STI supplies advanced filtration solutions through Cleanova and PureAir, including replacement filters, gas/liquid filtration housings, oil mist eliminators, and chemical adsorbent media for industrial, power, marine, and HVAC applications.",
    range: [
      "Replacement filter elements (Cleanova Exchange)",
      "Single and duplex basket strainers",
      "Oil mist eliminators (Dollinger, Vokes)",
      "Gas and liquid filtration housings",
      "HEPA, air intake, and pulse jet filters",
      "PureAir gas-phase filtration systems and chemical adsorbent media",
    ],
    applications: ["Oil & gas", "Power plants", "LNG processing", "Refineries", "HVAC", "Marine", "Industrial emission control", "Electronics protection"],
    images: documentImages.cleanova,
  },
  pureair: {
    title: "PureAIR Filtration Solutions",
    overview: "PureAIR provides gas-phase filtration systems and chemical adsorbent media for controlling airborne contaminants in industrial and building environments.",
    range: ["Gas-phase filtration systems", "Chemical adsorbent media", "Air filtration solutions"],
    applications: ["HVAC", "Industrial facilities", "Power plants", "Marine"],
    images: documentImages.pureair,
  },
  johnson: {
    title: "SPX Johnson Industrial Pumps",
    overview: "SPX Johnson Pump offers a broad range of pumping equipment used across oil & gas, water treatment, shipbuilding, and chemical processing. STI supplies centrifugal, positive displacement, and self-priming pumps with documentation and after-sales support.",
    range: [
      "Centrifugal pumps to EN, ISO, and API standards",
      "Multistage and magnetic drive pumps",
      "Self-priming pumps, including FreFlow and ComBiPrime",
      "Positive displacement pumps: rotary lobe, internal gear, flexible impeller, and diaphragm",
      "Hygienic and sanitary pumps with EHEDG, 3A, and FDA-certified options",
      "Hot water, thermal oil, vortex, and vertical pumps",
    ],
    applications: ["Chemical processing", "Oil & gas pipelines", "Food & beverage", "Power generation", "Shipbuilding", "Water & wastewater"],
    images: documentImages.johnson,
  },
  thi: {
    title: "THI Extruder Parts (Tokyo Hardfacing Inc.)",
    overview: "THI (Japan) specializes in metal surface hardening and extrusion technology. Its extruder parts are engineered for wear and corrosion resistance to extend the service life of plastic and polymer extrusion lines. STI supplies and supports THI parts in Saudi Arabia.",
    range: [
      "Twin extruder screw elements and kneading discs",
      "Extruder shafts with high fatigue strength",
      "Twin extruder barrels with replaceable liners",
      "Single extruder screws and cylinders",
      "Dies for single and twin extruders, including underwater dies",
      "Wear-resistant clad pipes and auxiliary components",
    ],
    applications: ["Plastic extrusion", "Compounding", "Pelletizing", "Rubber processing", "High-filled fiber additives", "Fluorine resin processing"],
    images: documentImages.thi,
  },
  bran: {
    title: "SPX Bran+Luebbe Analyzers",
    overview: "Bran+Luebbe (part of SPX Flow) provides online analyzers and process monitoring systems for water treatment, wastewater monitoring, and process control. STI supplies analyzers with installation and support in Saudi Arabia.",
    range: [
      "PowerMon S analyzer: up to 6 streams and 6 parameters",
      "BlueBox integrated sensor control with remote data transfer",
      "PowerMon Titrometer for hardness, chlorine, and acidity",
      "PowerMon Natriometer for ultra-pure water sodium monitoring",
      "PowerMon Silikometer for silica concentration monitoring",
      "In-line filtration systems for automated sample cleaning",
    ],
    applications: ["Power plants", "Wastewater treatment", "Refineries", "Food & beverage", "Chemical processing", "Ultra-pure water systems"],
    images: documentImages.bran,
  },
  pipex: {
    title: "Pipex Italia – Seamless Stainless Steel Tubes & Pipes",
    overview: "Pipex Italia manufactures seamless stainless steel tubes and pipes for hydraulic, instrumentation, and pipeline applications. Its products meet ASTM, EN, and NACE standards for critical industries including oil & gas, petrochemical, power generation, and shipbuilding.",
    range: [
      "Instrumentation and hydraulic tubes to ASTM A269/A213 and EN 10216-5",
      "Tube grades: TP304/304L, TP316/316L, and TP321; OD 5–42 mm",
      "Seamless steel pipes to ASTM A312 / ASME SA312",
      "Pipe grades: TP304/304L and TP316/316L; sizes from 3/8 in to 2 in",
      "NACE MR0175/MR0103 compliant options; PMI and hydro testing",
    ],
    applications: ["Instrumentation and control lines", "Analyzer sampling lines", "Hydraulic and pneumatic systems", "Process impulse lines", "Subsea equipment", "Oil, gas, and chemical pipelines", "Shipbuilding"],
    images: documentImages.pipex,
  },
  chemineer: {
    title: "NOV Chemineer Mixers",
    overview: "NOV Chemineer designs mixing and agitation equipment for chemical, water treatment, power, and industrial processing applications. With more than 75,000 installations worldwide, its mixers are known for reliable, flexible, precision-engineered performance.",
    range: [
      "Top-entry mixers (HT, HTM, Model 20 HT/GT), up to 1,000 HP",
      "Side-entry mixers (HS, MD, PB) for large tanks and limited headroom",
      "Portable and small mixers (XP, DT, QC Tote)",
      "Kenics static and in-line mixers for viscous, low-pressure, and low-viscosity blending",
      "Greerco high-shear mixers, colloid mills, and homogenizers",
    ],
    applications: ["Chemical & petrochemical processing", "Water & wastewater treatment", "Oil & gas storage", "Food & beverage", "Power generation", "Pharmaceutical blending"],
    images: documentImages.chemineer,
  },
  kflex: {
    title: "K-FLEX Insulation Systems",
    overview: "K-FLEX insulation solutions provide thermal, acoustic, and condensation control for HVAC, process, and building-service installations.",
    range: ["Closed-cell elastomeric insulation", "Pipe and equipment insulation", "Thermal and acoustic solutions"],
    applications: ["HVAC", "Oil & gas", "Power", "Industrial facilities"],
    images: documentImages.kflex,
  },
  liberty: {
    title: "Liberty Industrial Pumps",
    overview: "Liberty Pumps supplies reliable pumping equipment for wastewater, drainage, and industrial liquid-handling applications.",
    range: ["Wastewater pumps", "Drainage pumps", "Industrial pumping systems"],
    applications: ["Water & wastewater", "Industrial facilities", "Infrastructure"],
    images: documentImages.liberty,
  },
  neptune: {
    title: "Neptune Metering Pumps & Feed Systems",
    overview: "Neptune provides precision metering pumps and engineered chemical feed systems for controlled dosing applications.",
    range: ["Metering pumps", "Chemical feed systems", "Dosing and control equipment"],
    applications: ["Water treatment", "Chemical processing", "Oil & gas"],
    images: documentImages.neptune,
  },
  yildiz: {
    title: "YILDIZ Positive Displacement Pumps",
    overview: "YILDIZ positive displacement pumps are engineered for accurate transfer of viscous and demanding industrial fluids.",
    range: ["Positive displacement pumps", "Industrial fluid transfer", "Viscous product handling"],
    applications: ["Oil & gas", "Petrochemical", "Industrial manufacturing"],
    images: documentImages.yildiz,
  },
};

const profileKeyByName = {
  NMFIRE: "nmfire",
  "SPX Cooling Technologies": "marley",
  Trosten: "trosten",
  "F.R.I. Srl": "fri",
  Cleanova: "cleanova",
  "PureAIR Filtration": "pureair",
  "SPXFLOW Johnson Pump": "johnson",
  "Tokyo Hardfacing Inc": "thi",
  "SPXFLOW Bran+Luebbe": "bran",
  "Pipex Italia": "pipex",
  NOV: "chemineer",
  "K-FLEX": "kflex",
  "Liberty Pumps": "liberty",
  Neptune: "neptune",
  "YILDIZ PUMPS": "yildiz",
};

const fallbackImages = {
  cleanova: documentImages.cleanova,
  fri: documentImages.fri,
  johnson: documentImages.johnson,
  flex: documentImages.kflex,
  nov: documentImages.chemineer,
  kflex: documentImages.kflex,
  pureair: documentImages.pureair,
  liberty: documentImages.liberty,
  neptune: documentImages.neptune,
  yildiz: documentImages.yildiz,
  liquid: [new URL("../assets/products/08_liquid_process_filter_vessel.webp", import.meta.url).href],
  gasProcess: [new URL("../assets/products/07_gas_process_filter_vessel.webp", import.meta.url).href],
  coalescer: [new URL("../assets/products/09_gas_liquid_coalescer_separator.webp", import.meta.url).href],
  cartridge: [
    new URL("../assets/products/10_filter_cartridges_elements.webp", import.meta.url).href,
    new URL("../assets/products/12_high_flow_cartridge_filter.webp", import.meta.url).href,
  ],
  bag: [new URL("../assets/products/11_bag_filter_housing.webp", import.meta.url).href],
  strainer: [
    new URL("../assets/products/13_single_basket_strainer.webp", import.meta.url).href,
    new URL("../assets/products/14_duplex_basket_strainer.webp", import.meta.url).href,
  ],
  membrane: [new URL("../assets/products/12_high_flow_cartridge_filter.webp", import.meta.url).href],
  desalter: [new URL("../assets/products/18_diesel_fuel_filtration_skid.webp", import.meta.url).href],
  skid: [new URL("../assets/products/17_diesel_fuel_filter_coalescer.webp", import.meta.url).href],
  oilMistUnit: [new URL("../assets/products/05_oil_mist_eliminator_unit.webp", import.meta.url).href],
  oilMistElements: [new URL("../assets/products/06_oil_mist_eliminator_elements.webp", import.meta.url).href],
  airIntake: [
    new URL("../assets/products/01_air_intake_panel_filter.webp", import.meta.url).href,
    new URL("../assets/products/02_single_stage_air_intake_filter.webp", import.meta.url).href,
  ],
  pulseJet: [new URL("../assets/products/04_pulse_jet_air_filter_system.webp", import.meta.url).href],
  selfCleaning: [new URL("../assets/products/15_self_cleaning_backwash_filter.webp", import.meta.url).href],
  tStrainer: [new URL("../assets/products/16_t_type_pipeline_strainer.webp", import.meta.url).href],
  dieselCoalescer: [new URL("../assets/products/17_diesel_fuel_filter_coalescer.webp", import.meta.url).href],
  hascon: [new URL("../assets/products/20_hascon_dust_collection_separation.webp", import.meta.url).href],
};

export function getProductDetails(product) {
  if (product.image) {
    return {
      title: product.name,
      overview: product.spec,
      range: [],
      descriptionBullets: [PRODUCT_DESCRIPTIONS[product.name] ?? product.spec],
      applications: [product.category],
      images: [product.image],
      imageSide: product.imageSide ?? "left",
    };
  }

  const profileKey = profileKeyByName[product.name];
  if (profileKey) return detailsByKey[profileKey];

  const productText = `${product.name} ${product.tag} ${product.spec}`.toLowerCase();
  const fallbackKey = productText.includes("liquid filter")
    ? "liquid"
    : productText.includes("gas process")
      ? "gasProcess"
      : productText.includes("skid")
        ? "skid"
        : productText.includes("coalescer") || productText.includes("separator")
        ? "coalescer"
        : productText.includes("cartridge") || productText.includes("bag filtration")
          ? "cartridge"
          : productText.includes("strainer") || productText.includes("basket")
            ? "strainer"
            : productText.includes("membrane")
              ? "membrane"
              : productText.includes("desalter") || productText.includes("dehydration")
                ? "desalter"
                : productText.includes("valve")
                  ? "fri"
                  : productText.includes("pump")
                    ? "johnson"
                    : productText.includes("filter") || productText.includes("separation")
                      ? "cleanova"
                      : "nov";

  return {
    title: product.name,
    overview: product.spec,
    range: [],
    applications: [product.sector],
    images: fallbackImages[fallbackKey],
  };
}
