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
  { name: "High-Efficiency Liquid Filter Housings", sector: "Oil & Gas", tag: "Filtration", spec: "Flow up to 2,400 m³/h · 316L stainless construction" },
  { name: "Coalescer & Separator Vessels", sector: "Petrochemical", tag: "Separation", spec: "ASME BPVC certified · 99.98% liquid coalescence" },
  { name: "Cartridge & Bag Filtration Systems", sector: "Water", tag: "Filtration", spec: "Modular multi-round housings · 1–100 micron range" },
  { name: "Gas/Liquid Separation Skids", sector: "Gas", tag: "Separation", spec: "Skid-mounted · ATEX zone rated" },
  { name: "Strainers & Basket Filters", sector: "Power", tag: "Filtration", spec: "Duplex switching design · minimal downtime" },
  { name: "Membrane Separation Units", sector: "Water", tag: "Separation", spec: "RO/UF membrane trains · desalination ready" },
  { name: "Desalter & Dehydration Packages", sector: "Oil & Gas", tag: "Separation", spec: "Electrostatic coalescing · crude conditioning" },
  { name: "Instrumentation & Control Valves", sector: "Petrochemical", tag: "Trading", spec: "Sourced from certified international OEMs" },
];

export const AGENCIES = [
  { name: "Nordfilt Technologies", origin: "Germany", cat: "Process Filtration Equipment" },
  { name: "Cascadia Separation Co.", origin: "USA", cat: "Gas/Liquid Separators" },
  { name: "Meridian Valve Group", origin: "Italy", cat: "Control & Isolation Valves" },
  { name: "Nippon Membrane Works", origin: "Japan", cat: "Membrane & RO Systems" },
  { name: "Baltic Strainer Ltd.", origin: "Netherlands", cat: "Strainers & Basket Filters" },
  { name: "Alpine Instrumentation", origin: "Switzerland", cat: "Process Instrumentation" },
];

export const CLIENTS = [
  { name: "Aramco", sector: "Oil & Gas", quote: "STI's filtration packages have run reliably across three of our facilities for over a decade." },
  { name: "SABIC", sector: "Petrochemical", quote: "Responsive technical support and genuine engineering depth set STI apart from other suppliers." },
  { name: "SWCC", sector: "Water", quote: "Their separation systems were commissioned ahead of schedule with zero rework." },
  { name: "ACWA Power", sector: "Power", quote: "A dependable partner for critical filtration across our generation assets." },
];

export const JOBS = [
  { title: "Sales Engineer – Oil & Gas", loc: "Dammam, KSA", type: "Full-time", desc: "Own client relationships across upstream and downstream accounts, translating filtration needs into engineered proposals." },
  { title: "Filtration Specialist", loc: "Jubail, KSA", type: "Full-time", desc: "Size, specify and troubleshoot filtration and separation equipment on active client sites." },
  { title: "Technical Services Lead", loc: "Riyadh, KSA", type: "Full-time", desc: "Lead commissioning and after-sales service delivery across the Central and Eastern provinces." },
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
