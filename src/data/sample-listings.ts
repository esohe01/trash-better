export const listingCategories = [
  "Plastic bottles",
  "Aluminium cans",
  "Paper & cardboard",
  "Glass bottles",
  "Plastic containers",
  "Tin cans",
  "Scrap metal",
] as const;

export type ListingCategory = (typeof listingCategories)[number];
export type ListingUnit = "kg" | "tonne" | "piece" | "bag" | "bundle";
export type SellerType = "Individual" | "Aggregator" | "Recycler";

export const nigerianStates = [
  "Abia", "Adamawa", "Akwa Ibom", "Anambra", "Bauchi", "Bayelsa", "Benue", "Borno", "Cross River", "Delta", "Ebonyi", "Edo", "Ekiti", "Enugu", "Gombe", "Imo", "Jigawa", "Kaduna", "Kano", "Katsina", "Kebbi", "Kogi", "Kwara", "Lagos", "Nasarawa", "Niger", "Ogun", "Ondo", "Osun", "Oyo", "Plateau", "Rivers", "Sokoto", "Taraba", "Yobe", "Zamfara", "Abuja Federal Capital Territory",
] as const;

export type SampleListing = {
  id: string;
  title: string;
  category: ListingCategory;
  quantity: number;
  unit: ListingUnit;
  priceType: "fixed" | "negotiable";
  pricePerUnit?: number;
  state: string;
  city: string;
  description: string;
  sellerName: "Sample seller";
  sellerType: SellerType;
  image?: string;
  createdAt: string;
  isSample: true;
};

function listing(
  index: number,
  title: string,
  category: ListingCategory,
  quantity: number,
  unit: ListingUnit,
  priceType: SampleListing["priceType"],
  pricePerUnit: number | undefined,
  state: string,
  city: string,
  sellerType: SellerType,
  image?: string,
): SampleListing {
  return {
    id: `sample-${String(index).padStart(2, "0")}`,
    title,
    category,
    quantity,
    unit,
    priceType,
    ...(priceType === "fixed" && pricePerUnit !== undefined ? { pricePerUnit } : {}),
    state,
    city,
    description: `Demonstration listing for ${title.toLowerCase()}. Contact the sample seller to discuss the material, quantity and handover details.`,
    sellerName: "Sample seller",
    sellerType,
    ...(image ? { image } : {}),
    createdAt: new Date(Date.UTC(2026, 11, 20 - index)).toISOString(),
    isSample: true,
  };
}

export const sampleListings: SampleListing[] = [
  listing(1, "Clear PET bottles", "Plastic bottles", 250, "kg", "fixed", 250, "Lagos", "Ikeja", "Individual", "/images/sample-3.webp"),
  listing(2, "Pressed aluminium cans", "Aluminium cans", 180, "kg", "negotiable", undefined, "Oyo", "Ibadan", "Aggregator", "/images/sample-1.webp"),
  listing(3, "Sorted cardboard bundles", "Paper & cardboard", 35, "bundle", "fixed", 5000, "Abuja Federal Capital Territory", "Garki", "Individual", "/images/sample-2.webp"),
  listing(4, "Mixed glass bottles", "Glass bottles", 12, "bag", "negotiable", undefined, "Rivers", "Port Harcourt", "Recycler", "/images/sample-4.webp"),
  listing(5, "HDPE containers", "Plastic containers", 90, "kg", "fixed", 300, "Kano", "Kano", "Individual", "/images/sample-3.webp"),
  listing(6, "Sorted tin cans", "Tin cans", 8, "bundle", "negotiable", undefined, "Enugu", "Enugu", "Aggregator", "/images/sample-1.webp"),
  listing(7, "Mixed scrap metal", "Scrap metal", 2, "tonne", "fixed", 180000, "Ogun", "Abeokuta", "Recycler", "/images/sample-2.webp"),
  listing(8, "Washed PET bottle flakes", "Plastic bottles", 500, "kg", "negotiable", undefined, "Kaduna", "Kaduna", "Aggregator", "/images/sample-3.webp"),
  listing(9, "Aluminium drink cans", "Aluminium cans", 75, "kg", "fixed", 900, "Ondo", "Akure", "Individual", "/images/sample-1.webp"),
  listing(10, "Flattened paper cartons", "Paper & cardboard", 1, "tonne", "negotiable", undefined, "Delta", "Asaba", "Recycler", "/images/sample-2.webp"),
  listing(11, "Reusable glass bottles", "Glass bottles", 240, "piece", "fixed", 150, "Plateau", "Jos", "Individual", "/images/sample-4.webp"),
  listing(12, "Clean water jugs", "Plastic containers", 40, "bag", "negotiable", undefined, "Anambra", "Awka", "Aggregator", "/images/sample-3.webp"),
  listing(13, "Mixed steel food tins", "Tin cans", 140, "kg", "fixed", 350, "Osun", "Osogbo", "Individual", "/images/sample-1.webp"),
  listing(14, "Sorted copper offcuts", "Scrap metal", 60, "kg", "negotiable", undefined, "Kwara", "Ilorin", "Recycler", "/images/sample-2.webp"),
  listing(15, "Clear drink bottles", "Plastic bottles", 6, "bundle", "fixed", 6000, "Nasarawa", "Keffi", "Individual", "/images/sample-3.webp"),
  listing(16, "Crushed aluminium cans", "Aluminium cans", 1, "tonne", "negotiable", undefined, "Ekiti", "Ado-Ekiti", "Aggregator", "/images/sample-1.webp"),
  listing(17, "Office paper offcuts", "Paper & cardboard", 320, "kg", "fixed", 180, "Edo", "Benin City", "Recycler", "/images/sample-2.webp"),
  listing(18, "Brown glass jars", "Glass bottles", 16, "bag", "negotiable", undefined, "Imo", "Owerri", "Individual", "/images/sample-4.webp"),
  listing(19, "Sorted detergent bottles", "Plastic containers", 210, "kg", "fixed", 280, "Akwa Ibom", "Uyo", "Aggregator", "/images/sample-3.webp"),
  listing(20, "Steel food cans", "Tin cans", 500, "piece", "negotiable", undefined, "Cross River", "Calabar", "Individual", "/images/sample-1.webp"),
  listing(21, "Clean metal offcuts", "Scrap metal", 5, "bundle", "fixed", 12000, "Abia", "Aba", "Recycler", "/images/sample-2.webp"),
  listing(22, "Collected PET bottles", "Plastic bottles", 18, "bag", "negotiable", undefined, "Borno", "Maiduguri", "Individual", "/images/sample-3.webp"),
  listing(23, "Baled beverage cans", "Aluminium cans", 300, "kg", "fixed", 850, "Benue", "Makurdi", "Aggregator", "/images/sample-1.webp"),
  listing(24, "Cardboard packaging", "Paper & cardboard", 12, "bundle", "negotiable", undefined, "Sokoto", "Sokoto", "Individual", "/images/sample-2.webp"),
  listing(25, "Clear glass containers", "Glass bottles", 85, "kg", "fixed", 220, "Zamfara", "Gusau", "Recycler", "/images/sample-4.webp"),
  listing(26, "Sorted plastic tubs", "Plastic containers", 120, "piece", "negotiable", undefined, "Taraba", "Jalingo", "Individual", "/images/sample-3.webp"),
  listing(27, "Clean tin containers", "Tin cans", 45, "kg", "fixed", 320, "Yobe", "Damaturu", "Aggregator", "/images/sample-1.webp"),
  listing(28, "Mixed recyclable metal", "Scrap metal", 750, "kg", "negotiable", undefined, "Niger", "Minna", "Recycler", "/images/sample-2.webp"),
];
