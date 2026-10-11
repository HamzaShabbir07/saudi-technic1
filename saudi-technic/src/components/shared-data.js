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


// Companies with a testimonial quote — shown as cards on the Clients page
export const AGENCIES = [
  { name: "Cleanova", logo: new URL("../assets/Agencies/Cleanova.png", import.meta.url).href },
  { name: "F.R.I. Srl", logo: new URL("../assets/Agencies/FRI_SRL.png", import.meta.url).href },
  { name: "K-FLEX", logo: new URL("../assets/Agencies/K_Flex.png", import.meta.url).href },
  { name: "NOV", logo: new URL("../assets/Agencies/NOV.png", import.meta.url).href },
  { name: "PIPEX Italia", logo: new URL("../assets/Agencies/PipeX_Italia.png", import.meta.url).href },
  { name: "PureAIR Filtration", logo: new URL("../assets/Agencies/PureAIR.png", import.meta.url).href },
  { name: "SPX Cooling Technologies", logo: new URL("../assets/Agencies/SPX_Cooling_Technologies.png", import.meta.url).href },
  { name: "SPXFLOW Bran+Luebbe", logo: new URL("../assets/Agencies/SPXFLOW_Bran_Luebbe.png", import.meta.url).href },
  { name: "SPXFLOW Johnson Pump", logo: new URL("../assets/Agencies/SPXFLOW_Johnson_Pump.png", import.meta.url).href },
  { name: "Tokyo Hardfacing Inc", logo: new URL("../assets/Agencies/Tokyo_Hardfacing.png", import.meta.url).href },
  { name: "Trosten", logo: new URL("../assets/Agencies/Trosten.png", import.meta.url).href },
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
