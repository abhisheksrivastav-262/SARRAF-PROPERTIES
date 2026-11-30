export const BUILDING_AMENITIES = [
  "Lift",
  "Security",
  "24 hours water supply",
  "Parking",
  "Gym",
  "Swimming pool",
  "Kids play area",
  "Garden",
] as const;

export const FURNISHING_ITEMS = [
  "Bed",
  "Wardrobe",
  "Dining table",
  "Kitchen cabinet",
  "Piped gas",
  "TV",
  "Fridge",
  "Washing machine",
  "AC",
  "Geyser",
  "Oven",
] as const;

const FURNISHING_STATUS_PREFIX = "__sarraf_furnishing_status__:";
const FURNISHING_ITEM_PREFIX = "__sarraf_furnishing_item__:";
const COMMERCIAL_CATEGORY_PREFIX = "__sarraf_commercial_category__:";
const LISTING_PURPOSE_PREFIX = "__sarraf_listing_purpose__:";
const RENTAL_DEPOSIT_PREFIX = "__sarraf_rental_deposit__:";

export type FurnishingStatus = "" | "Furnished" | "Semi-furnished" | "Unfurnished";
export const COMMERCIAL_PROPERTY_CATEGORIES = ["Shop", "Godown", "Office", "Shed"] as const;
export type CommercialPropertyCategory = (typeof COMMERCIAL_PROPERTY_CATEGORIES)[number] | "";
export type PropertyListingPurpose = "rent" | "sale" | "";

export function parsePropertyAmenities(values: string[] | null | undefined) {
  const amenities: string[] = [];
  let furnishingStatus: FurnishingStatus = "";
  const furnishingItems: string[] = [];
  let commercialCategory: CommercialPropertyCategory = "";
  let listingPurpose: PropertyListingPurpose = "";
  let rentalDeposit: number | null = null;

  for (const value of values || []) {
    if (value.startsWith(FURNISHING_STATUS_PREFIX)) {
      const status = value.slice(FURNISHING_STATUS_PREFIX.length);
      if (["Furnished", "Semi-furnished", "Unfurnished"].includes(status)) {
        furnishingStatus = status as FurnishingStatus;
      }
    } else if (value.startsWith(FURNISHING_ITEM_PREFIX)) {
      furnishingItems.push(value.slice(FURNISHING_ITEM_PREFIX.length));
    } else if (value.startsWith(COMMERCIAL_CATEGORY_PREFIX)) {
      const category = value.slice(COMMERCIAL_CATEGORY_PREFIX.length);
      if (COMMERCIAL_PROPERTY_CATEGORIES.includes(category as (typeof COMMERCIAL_PROPERTY_CATEGORIES)[number])) {
        commercialCategory = category as CommercialPropertyCategory;
      }
    } else if (value.startsWith(LISTING_PURPOSE_PREFIX)) {
      const purpose = value.slice(LISTING_PURPOSE_PREFIX.length);
      if (purpose === "rent" || purpose === "sale") listingPurpose = purpose;
    } else if (value.startsWith(RENTAL_DEPOSIT_PREFIX)) {
      const deposit = Number(value.slice(RENTAL_DEPOSIT_PREFIX.length));
      if (Number.isFinite(deposit) && deposit >= 0) rentalDeposit = deposit;
    } else if (value.trim()) {
      amenities.push(value.trim());
    }
  }

  return {
    amenities,
    furnishingStatus,
    furnishingItems,
    commercialCategory,
    listingPurpose,
    rentalDeposit,
  };
}

export function serializePropertyAmenities(
  amenities: string[],
  furnishingStatus: FurnishingStatus,
  furnishingItems: string[],
  commercialCategory: CommercialPropertyCategory = "",
  listingPurpose: PropertyListingPurpose = "",
  rentalDeposit: number | null = null,
) {
  return [
    ...amenities.map((value) => value.trim()).filter(Boolean),
    ...(furnishingStatus ? [`${FURNISHING_STATUS_PREFIX}${furnishingStatus}`] : []),
    ...furnishingItems.map((value) => `${FURNISHING_ITEM_PREFIX}${value}`),
    ...(commercialCategory ? [`${COMMERCIAL_CATEGORY_PREFIX}${commercialCategory}`] : []),
    ...(listingPurpose ? [`${LISTING_PURPOSE_PREFIX}${listingPurpose}`] : []),
    ...(listingPurpose === "rent" && rentalDeposit !== null && rentalDeposit >= 0
      ? [`${RENTAL_DEPOSIT_PREFIX}${rentalDeposit}`]
      : []),
  ];
}

export function propertyConfiguration(
  propertyType: "residential" | "commercial",
  bedrooms: number | null,
) {
  if (bedrooms === null) return "";
  if (propertyType === "commercial") return `${bedrooms} rooms`;
  if (bedrooms === 0) return "Studio / 1 RK";
  if (bedrooms >= 11) return "11+ BHK";
  return `${bedrooms} BHK`;
}

export function formatPropertyPrice(price: number, currency = "INR") {
  try {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: currency || "INR",
      maximumFractionDigits: 0,
    }).format(price);
  } catch {
    return `₹${Number(price).toLocaleString("en-IN")}`;
  }
}

const smallNumberWords = [
  "zero",
  "one",
  "two",
  "three",
  "four",
  "five",
  "six",
  "seven",
  "eight",
  "nine",
  "ten",
  "eleven",
  "twelve",
  "thirteen",
  "fourteen",
  "fifteen",
  "sixteen",
  "seventeen",
  "eighteen",
  "nineteen",
];
const tensWords = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"];

function numberToWords(value: number): string {
  if (value < 20) return smallNumberWords[value] || "";
  if (value < 100) {
    const remainder = value % 10;
    return `${tensWords[Math.floor(value / 10)]}${remainder ? `-${smallNumberWords[remainder]}` : ""}`;
  }
  const units: [number, string][] = [
    [1_00_00_00_00_000, "kharab"],
    [1_00_00_00_000, "arab"],
    [1_00_00_000, "crore"],
    [1_00_000, "lakh"],
    [1_000, "thousand"],
    [100, "hundred"],
  ];
  for (const [size, label] of units) {
    if (value >= size) {
      const count = Math.floor(value / size);
      const remainder = value % size;
      return `${numberToWords(count)} ${label}${remainder ? ` ${numberToWords(remainder)}` : ""}`;
    }
  }
  return "";
}

export function formatPropertyPriceInWords(price: number, currency = "INR") {
  if (!Number.isFinite(price) || price < 0) return "";
  const roundedPrice = Math.round(price);
  const words = numberToWords(roundedPrice);
  const currencyName = currency.toUpperCase() === "INR" ? "rupees" : currency.toUpperCase();
  return `${words ? words[0]!.toUpperCase() + words.slice(1) : words} ${currencyName} only`;
}
