export type Locale = "vi" | "en";
export type Localized = Record<Locale, string>;
export type ServiceKey = "tours" | "bus-tickets" | "homestays" | "motorbike-rentals" | "easy-riders" | "transfers" | "combos";
export type Ownership = "partner" | "direct";
export type Provider = { id: string; name: Localized; ownership: Ownership; demo: true; description: Localized };
export type ServiceDefinition = { key: ServiceKey; title: Localized; subtitle: Localized; description: Localized; image: string };
export type ProductOption = { id: string; title: Localized; price: number; capacity: number };
export type RouteSchedule = { id: string; from: string; to: string; departure: string; arrival: string; vehicleClass: Localized; demo: true };
export type TravelProduct = {
  id: string; slug: string; service: ServiceKey; title: Localized; summary: Localized;
  location: string; price: number; unit: Localized; duration: Localized;
  category: Localized; providerId: string; image: string; gallery: string[];
  highlights: Localized[]; itinerary: { title: Localized; body: Localized }[];
  inclusions: Localized[]; exclusions: Localized[]; amenities: Localized[];
  options: ProductOption[]; schedules: RouteSchedule[]; capacity: number; demo: true;
};

/** Future server implementation boundary; no connected availability is implied. */
export interface InventoryGateway {
  availability(productId: string, date: string): Promise<{ source: "demo" | "provider"; available: number | null }>;
}
