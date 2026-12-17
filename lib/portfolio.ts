/**
 * PORTFOLIO – add or replace projects here.
 * To swap an image, replace the file in /public/images/portfolio/
 * (keep the same file name) or point `image` at a new file.
 * `width`/`height` = the image's pixel size.
 */
export type FilterKey = "cafes" | "salons" | "coaching" | "college" | "local";

export const filters: { key: "all" | FilterKey; label: string }[] = [
  { key: "all", label: "All Work" },
  { key: "cafes", label: "Cafes & Bakers" },
  { key: "salons", label: "Salons & Boutiques" },
  { key: "coaching", label: "Coaching & Classes" },
  { key: "college", label: "College Events" },
  { key: "local", label: "Local Businesses" },
];

export type Project = {
  id: string;
  category: string;
  title: string;
  brand: string;
  description: string;
  image: string;
  width: number;
  height: number;
  fit: "contain" | "cover";
  filters: FilterKey[];
};

export const projects: Project[] = [
  { id: "cafe", category: "Cafes & Restaurants", title: "Promotional Food Poster", brand: "Cafe Liceria", description: "A bold, colour-blocked poster that makes one signature dish impossible to ignore.", image: "/images/portfolio/cafe-poster.png", width: 361, height: 480, fit: "contain", filters: ["cafes", "local"] },
  { id: "salon", category: "Beauty Salons & Spas", title: "Services Price List", brand: "Salon Aura", description: "A calm, elegant price list designed for tablets, counters and print.", image: "/images/portfolio/salon-poster.png", width: 266, height: 287, fit: "cover", filters: ["salons", "local"] },
  { id: "college", category: "College Festivals", title: "Technical Fest Poster", brand: "Verge Technical Fest", description: "A high-energy event poster with a clear schedule and a scannable QR code.", image: "/images/portfolio/college-fest.png", width: 284, height: 419, fit: "contain", filters: ["college"] },
  { id: "bakery", category: "Home Bakers & Bakeries", title: "Menu & Product Catalogue", brand: "Sweet Baked Bliss", description: "A photo-led catalogue that shows every product with its price at a glance.", image: "/images/portfolio/bakery-catalogue.png", width: 290, height: 416, fit: "contain", filters: ["cafes", "local"] },
  { id: "boutique", category: "Boutiques & Clothing", title: "New Collection Promotion", brand: "Boutique Collection", description: "A warm, editorial layout that launches a new collection with a clear call to action.", image: "/images/portfolio/boutique-promo.png", width: 188, height: 253, fit: "contain", filters: ["salons", "local"] },
  { id: "coaching", category: "Coaching Classes & Tutors", title: "Admissions Flyer", brand: "Learning Academy", description: "A friendly, bright flyer that tells parents what's offered and how to enrol.", image: "/images/portfolio/coaching-flyer.png", width: 189, height: 253, fit: "contain", filters: ["coaching"] },
];
