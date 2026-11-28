import { useState, useEffect, useRef } from "react";
import { Droplets, Flame, Fuel, Zap, Waves, Filter, Globe2, Wrench } from "lucide-react";

export const RED = "#E8384F";
export const RED_DARK = "#B92338";
export const RED_LIGHT = "#FF6B7A";
export const YELLOW = "#FFC53D";
export const YELLOW_DARK = "#E8A317";
export const INK = "#181A20";
export const PAPER = "#FFFBF5";
export const SLATE = "#6B7280";

export const NAV = ["Home", "About Us", "Products", "Agencies", "Clients", "Careers", "Contact Us"];

export const SECTORS = [
  { name: "Oil", icon: Fuel },
  { name: "Gas", icon: Flame },
  { name: "Petrochemical", icon: Droplets },
  { name: "Power", icon: Zap },
  { name: "Water", icon: Waves },
];

export const EXPERTISE = [
  { icon: Filter, title: "Filtration & Separation", text: "Engineered filtration and separation systems built to keep process fluids clean, compliant and running." },
  { icon: Globe2, title: "Trading Services", text: "Sourcing and supply of specialised industrial equipment from trusted global manufacturers into the Kingdom." },
  { icon: Wrench, title: "Technical Engineering", text: "On-site technical support, commissioning and lifecycle service backed by four decades of plant experience." },
];

export const PRODUCTS = [
  // --- existing equipment entries (unchanged) ---
  { name: "High-Efficiency Liquid Filter Housings", sector: "Oil & Gas", tag: "Filtration", spec: "Flow up to 2,400 m³/h · 316L stainless construction" },
  { name: "Coalescer & Separator Vessels", sector: "Petrochemical & Refinery", tag: "Separation", spec: "ASME BPVC certified · 99.98% liquid coalescence" },
  { name: "Cartridge & Bag Filtration Systems", sector: "Water & Wastewater", tag: "Filtration", spec: "Modular multi-round housings · 1–100 micron range" },
  { name: "Gas/Liquid Separation Skids", sector: "Oil & Gas", tag: "Separation", spec: "Skid-mounted · ATEX zone rated" },
  { name: "Strainers & Basket Filters", sector: "Power & Energy", tag: "Filtration", spec: "Duplex switching design · minimal downtime" },
  { name: "Membrane Separation Units", sector: "Water & Wastewater", tag: "Separation", spec: "RO/UF membrane trains · desalination ready" },
  { name: "Desalter & Dehydration Packages", sector: "Oil & Gas", tag: "Separation", spec: "Electrostatic coalescing · crude conditioning" },
  { name: "Instrumentation & Control Valves", sector: "Petrochemical & Refinery", tag: "Trading", spec: "Sourced from certified international OEMs" },
  { name: "Pipex Italia", sector: "Oil & Gas", tag: "Trading", spec: "Seamless stainless instrumentation tubes and pipes · ASTM, EN & NACE standards" },

  // --- Oil & Gas ---
  { name: "F.R.I. Srl", sector: "Oil & Gas", tag: "Trading", spec: "Partner brand · valves" },
  { name: "SPXFLOW Johnson Pump", sector: "Oil & Gas", tag: "Trading", spec: "Partner brand · pumps" },
  { name: "Cleanova", sector: "Oil & Gas", tag: "Trading", spec: "Partner brand · filtration" },
  { name: "PureAIR Filtration", sector: "Oil & Gas", tag: "Trading", spec: "Partner brand · air filtration" },
  { name: "SPX Cooling Technologies", sector: "Oil & Gas", tag: "Trading", spec: "Partner brand · cooling systems" },
  { name: "NMFIRE", sector: "Oil & Gas", tag: "Trading", spec: "Partner brand · fire safety" },
  { name: "K-FLEX", sector: "Oil & Gas", tag: "Trading", spec: "Partner brand · insulation" },
  { name: "NOV", sector: "Oil & Gas", tag: "Trading", spec: "Partner brand · oilfield equipment" },
  { name: "Liberty Pumps", sector: "Oil & Gas", tag: "Trading", spec: "Partner brand · pumps" },
  { name: "Neptune", sector: "Oil & Gas", tag: "Trading", spec: "Partner brand · metering pumps" },
  { name: "YILDIZ PUMPS", sector: "Oil & Gas", tag: "Trading", spec: "Partner brand · pumps" },

  // --- Power & Energy ---
  { name: "SPX Cooling Technologies", sector: "Power & Energy", tag: "Trading", spec: "Partner brand · cooling systems" },
  { name: "SPXFLOW Johnson Pump", sector: "Power & Energy", tag: "Trading", spec: "Partner brand · pumps" },
  { name: "SPXFLOW Bran+Luebbe", sector: "Power & Energy", tag: "Trading", spec: "Partner brand · metering pumps" },
  { name: "F.R.I. Srl", sector: "Power & Energy", tag: "Trading", spec: "Partner brand · valves" },
  { name: "Cleanova", sector: "Power & Energy", tag: "Trading", spec: "Partner brand · filtration" },
  { name: "K-FLEX", sector: "Power & Energy", tag: "Trading", spec: "Partner brand · insulation" },
  { name: "NOV", sector: "Power & Energy", tag: "Trading", spec: "Partner brand · equipment" },

  // --- Petrochemical & Refinery ---
  { name: "F.R.I. Srl", sector: "Petrochemical & Refinery", tag: "Trading", spec: "Partner brand · valves" },
  { name: "SPXFLOW Johnson Pump", sector: "Petrochemical & Refinery", tag: "Trading", spec: "Partner brand · pumps" },
  { name: "Cleanova", sector: "Petrochemical & Refinery", tag: "Trading", spec: "Partner brand · filtration" },
  { name: "SPX Cooling Technologies", sector: "Petrochemical & Refinery", tag: "Trading", spec: "Partner brand · cooling systems" },
  { name: "NMFIRE", sector: "Petrochemical & Refinery", tag: "Trading", spec: "Partner brand · fire safety" },
  { name: "Tokyo Hardfacing Inc", sector: "Petrochemical & Refinery", tag: "Trading", spec: "Partner brand · hardfacing" },
  { name: "NOV", sector: "Petrochemical & Refinery", tag: "Trading", spec: "Partner brand · equipment" },

  // --- Water & Wastewater ---
  { name: "SPXFLOW Johnson Pump", sector: "Water & Wastewater", tag: "Trading", spec: "Partner brand · pumps" },
  { name: "Cleanova", sector: "Water & Wastewater", tag: "Trading", spec: "Partner brand · filtration" },
  { name: "SPXFLOW Bran+Luebbe", sector: "Water & Wastewater", tag: "Trading", spec: "Partner brand · metering pumps" },
  { name: "PureAIR Filtration", sector: "Water & Wastewater", tag: "Trading", spec: "Partner brand · air filtration" },
  { name: "Trosten", sector: "Water & Wastewater", tag: "Trading", spec: "Partner brand · industrial systems" },
  { name: "NOV", sector: "Water & Wastewater", tag: "Trading", spec: "Partner brand · equipment" },

  // --- Industrial Manufacturing ---
  { name: "SPXFLOW Johnson Pump", sector: "Industrial Manufacturing", tag: "Trading", spec: "Partner brand · pumps" },
  { name: "Cleanova", sector: "Industrial Manufacturing", tag: "Trading", spec: "Partner brand · filtration" },
  { name: "F.R.I. Srl", sector: "Industrial Manufacturing", tag: "Trading", spec: "Partner brand · valves" },
  { name: "Tokyo Hardfacing Inc", sector: "Industrial Manufacturing", tag: "Trading", spec: "Partner brand · hardfacing" },
  { name: "NOV", sector: "Industrial Manufacturing", tag: "Trading", spec: "Partner brand · equipment" },

  // --- HVAC & Building Services ---
  { name: "Trosten", sector: "HVAC & Building Services", tag: "Trading", spec: "Partner brand · HVAC solutions" },
  { name: "SPX Cooling Technologies", sector: "HVAC & Building Services", tag: "Trading", spec: "Partner brand · cooling systems" },
  { name: "SPXFLOW Johnson Pump", sector: "HVAC & Building Services", tag: "Trading", spec: "Partner brand · pumps" },
  { name: "PureAIR Filtration", sector: "HVAC & Building Services", tag: "Trading", spec: "Partner brand · air filtration" },
  { name: "F.R.I. Srl", sector: "HVAC & Building Services", tag: "Trading", spec: "Partner brand · valves" },
  { name: "K-FLEX", sector: "HVAC & Building Services", tag: "Trading", spec: "Partner brand · insulation" },

  // --- Cooling Tower & Thermal Management ---
  { name: "SPX Cooling Technologies", sector: "Cooling Tower & Thermal Management", tag: "Trading", spec: "Partner brand · cooling systems" },
  { name: "Cleanova", sector: "Cooling Tower & Thermal Management", tag: "Trading", spec: "Partner brand · filtration" },
  { name: "SPXFLOW Johnson Pump", sector: "Cooling Tower & Thermal Management", tag: "Trading", spec: "Partner brand · pumps" },
  { name: "F.R.I. Srl", sector: "Cooling Tower & Thermal Management", tag: "Trading", spec: "Partner brand · valves" },
  { name: "K-FLEX", sector: "Cooling Tower & Thermal Management", tag: "Trading", spec: "Partner brand · insulation" },

  // --- Marine & Offshore ---
  { name: "SPXFLOW Johnson Pump", sector: "Marine & Offshore", tag: "Trading", spec: "Partner brand · pumps" },
  { name: "F.R.I. Srl", sector: "Marine & Offshore", tag: "Trading", spec: "Partner brand · valves" },
  { name: "Cleanova", sector: "Marine & Offshore", tag: "Trading", spec: "Partner brand · filtration" },
  { name: "PureAIR Filtration", sector: "Marine & Offshore", tag: "Trading", spec: "Partner brand · air filtration" },
  { name: "SPX Cooling Technologies", sector: "Marine & Offshore", tag: "Trading", spec: "Partner brand · cooling systems" },
  { name: "NOV", sector: "Marine & Offshore", tag: "Trading", spec: "Partner brand · equipment" },

  // --- Food & Beverage ---
  { name: "SPXFLOW Johnson Pump", sector: "Food & Beverage", tag: "Trading", spec: "Partner brand · pumps" },
  { name: "Cleanova", sector: "Food & Beverage", tag: "Trading", spec: "Partner brand · filtration" },
  { name: "SPXFLOW Bran+Luebbe", sector: "Food & Beverage", tag: "Trading", spec: "Partner brand · metering pumps" },
  { name: "Trosten", sector: "Food & Beverage", tag: "Trading", spec: "Partner brand · industrial systems" },
  { name: "NOV", sector: "Food & Beverage", tag: "Trading", spec: "Partner brand · equipment" },

  // --- Renewable & Hydrogen ---
  { name: "F.R.I. Srl", sector: "Renewable & Hydrogen", tag: "Trading", spec: "Partner brand · valves" },
  { name: "Cleanova", sector: "Renewable & Hydrogen", tag: "Trading", spec: "Partner brand · filtration" },
  { name: "SPXFLOW Johnson Pump", sector: "Renewable & Hydrogen", tag: "Trading", spec: "Partner brand · pumps" },
  { name: "SPXFLOW Bran+Luebbe", sector: "Renewable & Hydrogen", tag: "Trading", spec: "Partner brand · metering pumps" },
  { name: "NOV", sector: "Renewable & Hydrogen", tag: "Trading", spec: "Partner brand · equipment" },

  // --- Pharmaceutical & Biotech ---
  { name: "SPXFLOW Johnson Pump", sector: "Pharmaceutical & Biotech", tag: "Trading", spec: "Partner brand · pumps" },
  { name: "Cleanova", sector: "Pharmaceutical & Biotech", tag: "Trading", spec: "Partner brand · filtration" },
  { name: "SPXFLOW Bran+Luebbe", sector: "Pharmaceutical & Biotech", tag: "Trading", spec: "Partner brand · metering pumps" },
  { name: "Trosten", sector: "Pharmaceutical & Biotech", tag: "Trading", spec: "Partner brand · industrial systems" },

  // --- Mining & Minerals ---
  { name: "SPXFLOW Johnson Pump", sector: "Mining & Minerals", tag: "Trading", spec: "Partner brand · pumps" },
  { name: "F.R.I. Srl", sector: "Mining & Minerals", tag: "Trading", spec: "Partner brand · valves" },
  { name: "Cleanova", sector: "Mining & Minerals", tag: "Trading", spec: "Partner brand · filtration" },
];

export const CATEGORY_PRODUCTS = [
  { name: "Air Intake Panel Filter", category: "FILTRATION", tag: "Filtration", spec: "Panel filter for HVAC and turbine air intake", sector: "FILTRATION", image: new URL("../assets/products/01_air_intake_panel_filter.webp", import.meta.url).href },
  { name: "Single-Stage Air Intake Filter", category: "FILTRATION", tag: "Filtration", spec: "Single-stage air intake filtration system", sector: "FILTRATION", image: new URL("../assets/products/02_single_stage_air_intake_filter.webp", import.meta.url).href },
  { name: "Multi-Stage Air Intake Filter", category: "FILTRATION", tag: "Filtration", spec: "Multi-stage air intake filtration system", sector: "FILTRATION", image: new URL("../assets/products/03_multi_stage_air_intake_filter.webp", import.meta.url).href },
  { name: "Pulse Jet Air Filter System", category: "FILTRATION", tag: "Filtration", spec: "Self-cleaning pulse jet dust collection system", sector: "FILTRATION", image: new URL("../assets/products/04_pulse_jet_air_filter_system.webp", import.meta.url).href },
  { name: "Oil Mist Eliminator Unit", category: "FILTRATION", tag: "Filtration", spec: "Industrial oil mist separation unit", sector: "FILTRATION", image: new URL("../assets/products/05_oil_mist_eliminator_unit.webp", import.meta.url).href },
  { name: "Oil Mist Eliminator Elements", category: "FILTRATION", tag: "Filtration", spec: "Replacement coalescing and mist eliminator elements", sector: "FILTRATION", image: new URL("../assets/products/06_oil_mist_eliminator_elements.webp", import.meta.url).href },
  { name: "Cleanova & PureAir Filtration Solutions", category: "FILTRATION", tag: "Filtration", spec: "Integrated industrial filtration and gas-phase solutions", sector: "FILTRATION", image: new URL("../assets/products/07_cleanova_pureair_filtration_solutions.webp", import.meta.url).href },
  { name: "Gas Process Filter Vessel", category: "FILTRATION", tag: "Filtration", spec: "Engineered vessel for gas process filtration", sector: "FILTRATION", image: new URL("../assets/products/07_gas_process_filter_vessel.webp", import.meta.url).href },
  { name: "Liquid Process Filter Vessel", category: "FILTRATION", tag: "Filtration", spec: "High-performance liquid process filter vessel", sector: "FILTRATION", image: new URL("../assets/products/08_liquid_process_filter_vessel.webp", import.meta.url).href },
  { name: "Gas-Liquid Coalescer Separator", category: "FILTRATION", tag: "Filtration", spec: "Gas and liquid coalescing separation vessel", sector: "FILTRATION", image: new URL("../assets/products/09_gas_liquid_coalescer_separator.webp", import.meta.url).href },
  { name: "Filter Cartridges & Elements", category: "FILTRATION", tag: "Filtration", spec: "Replacement filter cartridges and process elements", sector: "FILTRATION", image: new URL("../assets/products/10_filter_cartridges_elements.webp", import.meta.url).href },
  { name: "Industrial Bag Filter Housing", category: "FILTRATION", tag: "Filtration", spec: "Bag filter housing for industrial liquid filtration", sector: "FILTRATION", image: new URL("../assets/products/11_bag_filter_housing.webp", import.meta.url).href },
  { name: "High-Flow Cartridge Filter", category: "FILTRATION", tag: "Filtration", spec: "Large-flow cartridge filtration system", sector: "FILTRATION", image: new URL("../assets/products/12_high_flow_cartridge_filter.webp", import.meta.url).href },
  { name: "PureAIR Gas-Phase Filtration", category: "FILTRATION", tag: "Filtration", spec: "Chemical and gas-phase contaminant filtration", sector: "FILTRATION", image: new URL("../assets/products/12_pureair_gas_phase_filtration.webp", import.meta.url).href },
  { name: "Single Basket Strainer", category: "FILTRATION", tag: "Filtration", spec: "Simplex pipeline basket strainer", sector: "FILTRATION", image: new URL("../assets/products/13_single_basket_strainer.webp", import.meta.url).href },
  { name: "Duplex Basket Strainer", category: "FILTRATION", tag: "Filtration", spec: "Duplex switching basket strainer", sector: "FILTRATION", image: new URL("../assets/products/14_duplex_basket_strainer.webp", import.meta.url).href },
  { name: "Dollinger Filtration", category: "FILTRATION", tag: "Filtration", spec: "Industrial replacement filtration solutions", sector: "FILTRATION", image: new URL("../assets/products/14_dollinger_filtration.webp", import.meta.url).href },
  { name: "Self-Cleaning Backwash Filter", category: "FILTRATION", tag: "Filtration", spec: "Automatic backwashing filtration system", sector: "FILTRATION", image: new URL("../assets/products/15_self_cleaning_backwash_filter.webp", import.meta.url).href },
  { name: "Plenty Filtration", category: "FILTRATION", tag: "Filtration", spec: "Specialized filtration equipment", sector: "FILTRATION", image: new URL("../assets/products/15_plenty_filtration.webp", import.meta.url).href },
  { name: "T-Type Pipeline Strainer", category: "FILTRATION", tag: "Filtration", spec: "Inline T-type pipeline strainer", sector: "FILTRATION", image: new URL("../assets/products/16_t_type_pipeline_strainer.webp", import.meta.url).href },
  { name: "Diesel Fuel Filter Coalescer", category: "FILTRATION", tag: "Filtration", spec: "Diesel fuel coalescing and filtration package", sector: "FILTRATION", image: new URL("../assets/products/17_diesel_fuel_filter_coalescer.webp", import.meta.url).href },
  { name: "Diesel Fuel Filtration Skid", category: "FILTRATION", tag: "Filtration", spec: "Skid-mounted diesel fuel filtration system", sector: "FILTRATION", image: new URL("../assets/products/18_diesel_fuel_filtration_skid.webp", import.meta.url).href },
  { name: "Hascon Dust Collection & Separation", category: "FILTRATION", tag: "Filtration", spec: "Dust collection and process separation system", sector: "FILTRATION", image: new URL("../assets/products/20_hascon_dust_collection_separation.webp", import.meta.url).href },

  { name: "K-FLEX Insulation Systems", category: "INSOLATION", tag: "Insulation", spec: "Closed-cell thermal, acoustic and condensation insulation", sector: "INSOLATION", image: new URL("../assets/products/01_k_flex_insulation_systems.webp", import.meta.url).href },

  { name: "Trosten HVAC Solutions", category: "HVAC & BUILDING SERVICES", tag: "HVAC", spec: "Centralized HVAC and air-conditioning solutions", sector: "HVAC & BUILDING SERVICES", image: new URL("../assets/products/09_trosten_hvac_solutions.webp", import.meta.url).href },
  { name: "Trosten Air-Conditioning Equipment", category: "HVAC & BUILDING SERVICES", tag: "HVAC", spec: "Building air-conditioning and ventilation equipment", sector: "HVAC & BUILDING SERVICES", image: new URL("../assets/products/13_trosten_air_conditioning_equipment.webp", import.meta.url).href },

  { name: "SPX Johnson Industrial Pumps", category: "PUMPS", tag: "Pumps", spec: "Process and industrial pumping equipment", sector: "PUMPS", image: new URL("../assets/products/06_spx_johnson_industrial_pumps.webp", import.meta.url).href },
  { name: "NMFIRE Firefighting Pumps", category: "PUMPS", tag: "Pumps", spec: "UL/FM-certified fire protection pumps", sector: "PUMPS", image: new URL("../assets/products/11_nmfire_firefighting_pumps.webp", import.meta.url).href },
  { name: "Neptune Metering Pumps & Feed Systems", category: "PUMPS", tag: "Pumps", spec: "Precision chemical dosing and feed systems", sector: "PUMPS", image: new URL("../assets/products/17_neptune_metering_pumps_feed_systems.webp", import.meta.url).href },
  { name: "Liberty Wastewater Pumps", category: "PUMPS", tag: "Pumps", spec: "Wastewater, drainage and industrial pumps", sector: "PUMPS", image: new URL("../assets/products/18_liberty_wastewater_pumps.webp", import.meta.url).href },
  { name: "YILDIZ Positive Displacement Pumps", category: "PUMPS", tag: "Pumps", spec: "Positive displacement pumps for viscous fluids", sector: "PUMPS", image: new URL("../assets/products/21_yildiz_positive_displacement_pumps.webp", import.meta.url).href },

  { name: "SPX Marley Cooling Towers", category: "COOLING TOWERS", tag: "Cooling Towers", spec: "Crossflow and counterflow cooling tower solutions", sector: "COOLING TOWERS", image: new URL("../assets/products/10_spx_marley_cooling_towers.webp", import.meta.url).href },

  { name: "Cleanova 7-Stack Rental Filtration Skid", category: "RENTAL SKIDS", tag: "Rental Skids", spec: "Mobile seven-stack rental filtration package", sector: "RENTAL SKIDS", image: new URL("../assets/products/19_cleanova_dollinger_7_stack_rental_filtration_skid.webp", import.meta.url).href },
  { name: "Cleanova 19-Stack Rental Filtration Skid", category: "RENTAL SKIDS", tag: "Rental Skids", spec: "Large mobile nineteen-stack rental filtration package", sector: "RENTAL SKIDS", image: new URL("../assets/products/20_cleanova_dollinger_19_stack_rental_filtration_skid.webp", import.meta.url).href },

  { name: "FRI Industrial Valves", category: "VALVES", tag: "Valves", spec: "API and EN-standard industrial valves", sector: "VALVES", image: new URL("../assets/products/08_fri_industrial_valves.webp", import.meta.url).href },
  { name: "PipeX Seamless Stainless Tubes & Pipes", category: "VALVES", tag: "Valves & Piping", spec: "Seamless stainless tubes and piping systems", sector: "VALVES", image: new URL("../assets/products/03_pipex_seamless_stainless_tubes_pipes.webp", import.meta.url).href },

  { name: "SPX Bran+Luebbe Online Analyzers", category: "PUMPS", tag: "Metering & Analysis", spec: "Online analyzers and precision metering systems", sector: "PUMPS", image: new URL("../assets/products/04_spx_bran_luebbe_online_analyzers.webp", import.meta.url).href },
  { name: "Tokyo Hardfacing Extruder Parts", category: "PUMPS", tag: "Industrial Components", spec: "Wear-resistant hardfacing and extruder components", sector: "PUMPS", image: new URL("../assets/products/05_thi_extruder_parts.webp", import.meta.url).href },
  { name: "NOV Chemineer Mixers", category: "PUMPS", tag: "Mixing", spec: "Industrial mixers and agitators", sector: "PUMPS", image: new URL("../assets/products/02_nov_chemineer_mixers.webp", import.meta.url).href },
  { name: "Lightnin Industrial Mixers", category: "PUMPS", tag: "Mixing", spec: "Heavy-duty industrial mixing systems", sector: "PUMPS", image: new URL("../assets/products/16_lightnin_industrial_mixers.webp", import.meta.url).href },
  { name: "Plenty Side-Entry Mixers", category: "PUMPS", tag: "Mixing", spec: "Side-entry tank and vessel mixing systems", sector: "PUMPS", image: new URL("../assets/products/19_plenty_side_entry_mixers.webp", import.meta.url).href },
];

export const PRODUCT_DESCRIPTIONS = {
  "Air Intake Panel Filter": "Captures airborne dust and particles before they enter HVAC or turbine equipment, helping protect downstream components.",
  "Single-Stage Air Intake Filter": "A straightforward air-cleaning stage for removing incoming particulate matter in industrial air-intake applications.",
  "Multi-Stage Air Intake Filter": "Combines filtration stages to handle varying airborne particle sizes and support cleaner equipment intake.",
  "Pulse Jet Air Filter System": "Collects dust from process air and uses pulse-jet cleaning to help maintain airflow during operation.",
  "Oil Mist Eliminator Unit": "Separates oil mist from exhaust or process air to support cleaner work areas and reduced oil carryover.",
  "Oil Mist Eliminator Elements": "Replacement elements capture fine oil droplets and help restore the performance of mist-elimination equipment.",
  "Cleanova & PureAir Filtration Solutions": "A range of industrial filtration options for air and process applications, including contaminant removal and separation.",
  "Gas Process Filter Vessel": "A process vessel designed to remove contaminants from gas streams and protect downstream equipment.",
  "Liquid Process Filter Vessel": "Filters process liquids to help control solids and protect pumps, instruments, and production equipment.",
  "Gas-Liquid Coalescer Separator": "Promotes the separation of entrained liquid droplets from gas streams in process applications.",
  "Filter Cartridges & Elements": "Replacement cartridges and elements support routine filtration maintenance across industrial process systems.",
  "Industrial Bag Filter Housing": "Holds filter bags for liquid filtration, allowing captured solids to be removed during scheduled element changes.",
  "High-Flow Cartridge Filter": "Designed for higher-throughput liquid filtration where a compact cartridge-based arrangement is preferred.",
  "PureAIR Gas-Phase Filtration": "Helps reduce gaseous contaminants and odors using gas-phase filtration media in industrial environments.",
  "Single Basket Strainer": "Provides coarse pipeline protection by collecting debris in an accessible basket for cleaning.",
  "Duplex Basket Strainer": "Allows basket cleaning while maintaining flow by switching between two strainer chambers.",
  "Dollinger Filtration": "Industrial filtration equipment and replacement solutions for process and rotating-equipment protection.",
  "Self-Cleaning Backwash Filter": "Removes accumulated solids through an automatic backwash cycle, reducing the need for manual cleaning.",
  "Plenty Filtration": "Process filtration equipment intended to help manage contaminants and protect downstream plant systems.",
  "T-Type Pipeline Strainer": "An inline strainer configuration that traps pipeline debris and provides access for periodic cleaning.",
  "Diesel Fuel Filter Coalescer": "Combines filtration and coalescing to help remove particulates and water from diesel fuel.",
  "Diesel Fuel Filtration Skid": "A packaged, skid-mounted unit for filtering diesel fuel as part of storage or transfer operations.",
  "Hascon Dust Collection & Separation": "Collects airborne dust and separates particulates from process air in industrial applications.",
  "K-FLEX Insulation Systems": "Closed-cell insulation options help limit heat transfer, condensation, and sound in piping and building services.",
  "Trosten HVAC Solutions": "HVAC equipment for air conditioning and ventilation needs in commercial and industrial facilities.",
  "Trosten Air-Conditioning Equipment": "Air-conditioning and ventilation equipment designed to support indoor climate control in buildings.",
  "SPX Johnson Industrial Pumps": "Industrial pump solutions for transferring process liquids across a range of plant duties.",
  "NMFIRE Firefighting Pumps": "Fire-protection pumping equipment designed for dependable water supply in firefighting systems.",
  "Neptune Metering Pumps & Feed Systems": "Supports controlled chemical dosing with metering pumps and associated feed equipment.",
  "Liberty Wastewater Pumps": "Pumping equipment for wastewater, drainage, and liquid-handling duties in facilities and infrastructure.",
  "YILDIZ Positive Displacement Pumps": "Positive-displacement pumping for moving viscous or demanding fluids at a controlled rate.",
  "SPX Marley Cooling Towers": "Evaporative cooling equipment transfers heat from circulating water for industrial and building applications.",
  "Cleanova 7-Stack Rental Filtration Skid": "A mobile rental filtration package arranged with seven filter stacks for temporary or project-based service.",
  "Cleanova 19-Stack Rental Filtration Skid": "A larger mobile rental package with nineteen filter stacks for temporary high-capacity filtration needs.",
  "FRI Industrial Valves": "Industrial valves for controlling or isolating flow across demanding process and utility services.",
  "PipeX Seamless Stainless Tubes & Pipes": "Seamless stainless tubes and piping for conveying fluids in industrial process installations.",
  "SPX Bran+Luebbe Online Analyzers": "Online process analysis equipment helps monitor operating conditions and support process control.",
  "Tokyo Hardfacing Extruder Parts": "Wear-resistant components intended to help protect extruder parts exposed to abrasive service.",
  "NOV Chemineer Mixers": "Industrial mixing equipment for blending, dispersing, and maintaining process consistency.",
  "Lightnin Industrial Mixers": "Heavy-duty mixing systems for blending and agitation in industrial tanks and process vessels.",
  "Plenty Side-Entry Mixers": "Side-entry mixers provide tank agitation for process applications where this installation arrangement is suitable.",
};


// Companies with a testimonial quote — shown as cards on the Clients page
export const AGENCIES = [
  { name: "Cleanova", logo: new URL("../assets/Agencies/Cleanova.png", import.meta.url).href, website: "https://www.cleanova.com/" },
  { name: "F.R.I. Srl", logo: new URL("../assets/Agencies/FRI_SRL.png", import.meta.url).href, website: "https://www.frisrl.com/" },
  { name: "Goulds Pumps", logo: new URL("../assets/Agencies/Goulds_Pumps.png", import.meta.url).href, website: "https://www.gouldspumps.com/" },
  { name: "K-FLEX", logo: new URL("../assets/Agencies/K_Flex.png", import.meta.url).href, website: "https://kflex.com/" },
  { name: "NMFIRE", logo: new URL("../assets/Agencies/NMFIRE.png", import.meta.url).href, website: "https://www.nmfirepumps.com/" },
  { name: "NOV", logo: new URL("../assets/Agencies/NOV.png", import.meta.url).href, website: "https://www.nov.com/" },
  { name: "PIPEX Italia", logo: new URL("../assets/Agencies/PipeX_Italia.png", import.meta.url).href, website: "https://www.pipex.it/" },
  { name: "PureAIR Filtration", logo: new URL("../assets/Agencies/PureAIR.png", import.meta.url).href, website: "https://www.pureairfiltration.com/" },
  { name: "SPX Cooling Technologies", logo: new URL("../assets/Agencies/SPX_Cooling_Technologies.png", import.meta.url).href, website: "https://spxcooling.com/" },
  { name: "SPXFLOW Bran+Luebbe", logo: new URL("../assets/Agencies/SPXFLOW_Bran_Luebbe.png", import.meta.url).href, website: "https://www.spxflow.com/" },
  { name: "SPXFLOW Johnson Pump", logo: new URL("../assets/Agencies/SPXFLOW_Johnson_Pump.png", import.meta.url).href, website: "https://www.ittflowtechnologies.com/johnson-pump/" },
  { name: "Tokyo Hardfacing Inc", logo: new URL("../assets/Agencies/Tokyo_Hardfacing.png", import.meta.url).href, website: "" },
  { name: "Trosten", logo: new URL("../assets/Agencies/Trosten.png", import.meta.url).href, website: "" },
];

// Full partner/agency roster — logo-only, used in marquees and logo grids across pages
export const CLIENTS = [
  { name: "Saudi Aramco", logo: new URL("../assets/Client/01_Saudi_Aramco.png", import.meta.url).href },
  { name: "Ma'aden", logo: new URL("../assets/Client/02_Maaden.png", import.meta.url).href },
  { name: "Saudi Electricity Company", logo: new URL("../assets/Client/03_Saudi_Electricity_Company.png", import.meta.url).href },
  { name: "SABIC", logo: new URL("../assets/Client/04_SABIC.png", import.meta.url).href },
  { name: "Sadara", logo: new URL("../assets/Client/05_Sadara.png", import.meta.url).href },
  { name: "S-Chem", logo: new URL("../assets/Client/06_S_Chem.png", import.meta.url).href },
  { name: "Tasnee", logo: new URL("../assets/Client/07_Tasnee.png", import.meta.url).href },
  { name: "Sipchem", logo: new URL("../assets/Client/08_Sipchem.png", import.meta.url).href },
  { name: "Marafiq", logo: new URL("../assets/Client/09_Marafiq.png", import.meta.url).href },
  { name: "Petro Rabigh", logo: new URL("../assets/Client/10_Petro_Rabigh.png", import.meta.url).href },
  { name: "JIGPC", logo: new URL("../assets/Client/11_JIGPC.png", import.meta.url).href },
  { name: "Saline Water Conversion Corporation", logo: new URL("../assets/Client/12_Saline_Water_Conversion_Corporation.png", import.meta.url).href },
  { name: "SATORP", logo: new URL("../assets/Client/13_SATORP.png", import.meta.url).href },
  { name: "Yasref", logo: new URL("../assets/Client/14_Yasref.png", import.meta.url).href },
  { name: "Luberef", logo: new URL("../assets/Client/15_Luberef.png", import.meta.url).href },
  { name: "Red Sea Global", logo: new URL("../assets/Client/16_Red_Sea_Global.png", import.meta.url).href },
  { name: "AMAALA", logo: new URL("../assets/Client/17_AMAALA.png", import.meta.url).href },
  { name: "Qiddiya", logo: new URL("../assets/Client/18_Qiddiya.png", import.meta.url).href },
];

export const JOBS = [
  { title: "Sales Engineer – Oil & Gas", loc: "Dammam, KSA", type: "Full-time", desc: "Own client relationships across upstream and downstream accounts, translating filtration needs into engineered proposals." },
  { title: "Filtration Specialist", loc: "Jubail, KSA", type: "Full-time", desc: "Size, specify and troubleshoot filtration and separation equipment on active client sites." },
  { title: "Technical Services Lead", loc: "Riyadh, KSA", type: "Full-time", desc: "Lead commissioning and after-sales service delivery across the Central and Eastern provinces." },
];

export const OFFICES = [
  {
    city: "Khobar Head Office",
    image: new URL("../assets/AlKhobar.jpg", import.meta.url).href,
    address: "6524, 20B St. Ar Rakah Al Janubiyah Dist. Postal Code 34226 Al Khobar",
    tel: "+966 13 814 0326",
    fax: "+966 13 858 0202",
  },
  {
    city: "Riyadh Office",
    image: new URL("../assets/riyadh.jpg", import.meta.url).href,
    address: "P.O.Box 58588, Riyadh 11515 Ksa",
    tel: "+966 11 214 4545 EXT.107",
    fax: "+966 11 227 8226 EXT.102",
  },
  {
    city: "Jeddah Office",
    image: new URL("../assets/jeddah.jpg", import.meta.url).href,
    address: "",
    tel: "+966 12 616 9981 EXT.113",
    fax: "+966 12 691 2761",
  },
];

export function useReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.unobserve(el);
        }
      },
      { threshold: 0.15 }
    );

    io.observe(el);
    return () => io.disconnect();
  }, []);

  return [ref, visible];
}
