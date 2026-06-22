import {
  BadgeCheck,
  Boxes,
  BriefcaseBusiness,
  Building2,
  Factory,
  LucideIcon,
  PackageCheck,
  Ribbon,
  ShieldCheck,
  Store,
  Truck,
  Utensils,
} from "lucide-react";

export const navItems = [
  { label: "Business & Wholesale", href: "/business-wholesale" },
  { label: "Products", href: "/products" },
  { label: "Quality & Production", href: "/quality-production" },
  { label: "Our Strengths", href: "/our-strengths" },
  { label: "Company", href: "/company" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
];

export const stats = [
  ["250M", "sheets processed and sold annually"],
  ["500", "business partners"],
  ["120", "group employees"],
  ["1970", "founded"],
];

export const segments: Array<{ icon: LucideIcon; title: string; text: string }> = [
  {
    icon: Truck,
    title: "Food Distributors",
    text: "Stable supply, seasonal proposals, gift products, and retail-ready nori for trading partners.",
  },
  {
    icon: Store,
    title: "Supermarkets & Retailers",
    text: "Products planned around shelf strategy, price points, package sizes, and regional appeal.",
  },
  {
    icon: Utensils,
    title: "Sushi & Foodservice",
    text: "Business-use nori for sushi rolls, onigiri, prepared foods, and commercial kitchens.",
  },
  {
    icon: PackageCheck,
    title: "Private Label / OEM",
    text: "Flexible discussions around formats, labels, concepts, volumes, and sales channels.",
  },
  {
    icon: Ribbon,
    title: "Corporate Gifts",
    text: "We support seasonal gifts, year-end gifts, mid-year gifts, and corporate gift assortments.",
  },
];

export const strengths = [
  {
    title: "Expertise in Nori Selection",
    text: "We select nori based on intended use, quality, price range, and sales channel.",
  },
  {
    title: "Integrated Processing and Manufacturing",
    text: "From raw material handling to roasting, seasoning, packaging, inspection, and shipping, we support consistent production quality.",
  },
  {
    title: "Business-Use and Retail Capability",
    text: "We understand both B2B requirements and consumer-facing products through wholesale, retail store, and EC operations.",
  },
  {
    title: "Product Proposal Capability",
    text: "We help customers think through product size, quantity, price range, packaging, retail presentation, and seasonal opportunities.",
  },
  {
    title: "Long-Standing Trust",
    text: "Sekiguchi Nori has built its business through direct relationships, reliable service, and sincere customer partnerships.",
  },
];

export const products = [
  ["Roasted Nori", "For household use, sushi restaurants, foodservice, retail shelves, and gifts.", "/images/nori-01.jpg"],
  ["Seasoned Nori", "For daily meals, tabletop use, supermarkets, and gift products.", "/images/nori-02.jpg"],
  ["Foodservice Nori", "For sushi, onigiri, prepared foods, and business-use kitchens.", "/images/factory-02.jpg"],
  ["Cut Nori / Onigiri Nori", "For prepared foods, lunch products, and business-use applications.", "/images/nori-03.jpg"],
  ["Gift Products", "For corporate gifts, seasonal gifts, ceremonial gifts, and retail assortments.", "/images/gift-01.jpg"],
  ["Tea & Related Products", "For retail store customers, gift sets, and related product proposals.", "/images/premium-bg.jpg"],
];

export const qualitySteps = [
  "Raw material selection",
  "Roasting process",
  "Seasoning process",
  "Packaging",
  "Foreign-object inspection",
  "Metal detection",
  "Storage management",
  "Shipping control",
];

export const inquiryTypes = [
  "Wholesale partnership",
  "Food distributor / trading partner inquiry",
  "Supermarket / retail inquiry",
  "Foodservice inquiry",
  "Private label / OEM inquiry",
  "Gift product inquiry",
  "Careers inquiry",
  "General inquiry",
];

export const pageHighlights: Array<{ icon: LucideIcon; title: string; text: string }> = [
  {
    icon: BriefcaseBusiness,
    title: "Business-use expertise",
    text: "Product planning around usage, grade, price range, sales channel, and supply needs.",
  },
  {
    icon: Factory,
    title: "Processing capability",
    text: "Integrated roasting, seasoning, packaging, inspection, storage, and shipping operations.",
  },
  {
    icon: BadgeCheck,
    title: "Long-standing trust",
    text: "Relationships built through reliable service, direct communication, and consistent quality.",
  },
  {
    icon: Boxes,
    title: "Retail and EC insight",
    text: "A practical understanding of consumer products through retail store and online operations.",
  },
  {
    icon: ShieldCheck,
    title: "Quality control",
    text: "Careful management from raw material selection through finished product shipment.",
  },
  {
    icon: Building2,
    title: "Stable workplace",
    text: "A food company with roles across sales, production, packing, shipping, retail, admin, and EC.",
  },
];
