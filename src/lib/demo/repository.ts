import type { Locale, TravelProduct } from "../travel/types";

export const DEMO_STORAGE_KEY = "booking-ha-giang-loop.demo.v1";
export const DEMO_CHANGED_EVENT = "booking-demo-changed";
export const travelerPresets = ["solo", "couple", "group"] as const;
export const pickupPresets = [
  "ha-giang-center",
  "hanoi-demo-stop",
  "noi-bai-demo-stop",
  "dong-van-center",
  "du-gia-center",
] as const;
export type DemoStatus =
  "submitted" | "reviewing" | "accepted" | "declined" | "cancelled";
export type DemoItem = {
  productId: string;
  optionId: string;
  quantity: number;
  startDate: string;
  endDate: string;
  tripType: "one-way" | "round-trip";
  routeId: string;
  pickupMode: "office" | "demo-hotel";
  pickupId: (typeof pickupPresets)[number];
  dropoffId: (typeof pickupPresets)[number];
};
export type DemoBooking = {
  version: 1;
  reference: string;
  createdAt: string;
  updatedAt: string;
  status: DemoStatus;
  locale: Locale;
  traveler: (typeof travelerPresets)[number];
  items: DemoItem[];
  total: number;
  currency: "VND";
};
export type DemoInput = Pick<DemoBooking, "locale" | "traveler" | "items">;
export type DemoIssue =
  | "invalid-product"
  | "invalid-option"
  | "invalid-date"
  | "end-date"
  | "capacity"
  | "invalid-preset"
  | "invalid-items"
  | "storage-unavailable"
  | "invalid-transition"
  | "not-found";
export class DemoError extends Error {
  constructor(public readonly code: DemoIssue) {
    super(code);
    this.name = "DemoError";
  }
}
export interface DemoStorage {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}
export interface BookingRepository {
  list(): DemoBooking[];
  find(reference: string): DemoBooking | undefined;
  create(input: DemoInput): DemoBooking;
  transition(reference: string, status: DemoStatus): DemoBooking;
  clear(): void;
}
export const transitions: Record<DemoStatus, readonly DemoStatus[]> = {
  submitted: ["reviewing", "cancelled"],
  reviewing: ["accepted", "declined", "cancelled"],
  accepted: ["cancelled"],
  declined: [],
  cancelled: [],
};
export function today(offset = 0) {
  const date = new Date();
  date.setDate(date.getDate() + offset);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}
function validDate(value: unknown): value is string {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value))
    return false;
  const date = new Date(`${value}T12:00:00Z`);
  return (
    Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value
  );
}
function record(value: unknown): Record<string, unknown> {
  if (!value || typeof value !== "object" || Array.isArray(value))
    throw new DemoError("invalid-items");
  return value as Record<string, unknown>;
}
export function requiresEnd(product: TravelProduct) {
  return ["homestays", "motorbike-rentals"].includes(product.service);
}
export function normalizeItem(
  value: unknown,
  products: readonly TravelProduct[],
  checkFuture = true,
): DemoItem {
  const item = record(value);
  const product = products.find((p) => p.id === item.productId);
  if (!product) throw new DemoError("invalid-product");
  const optionId = typeof item.optionId === "string" ? item.optionId : "";
  const option = product.options.find((o) => o.id === optionId);
  if (product.options.length && !option) throw new DemoError("invalid-option");
  const quantity = Number(item.quantity);
  if (!Number.isInteger(quantity) || quantity < 1 || quantity > 12)
    throw new DemoError("capacity");
  if (
    !["homestays", "motorbike-rentals", "transfers"].includes(
      product.service,
    ) &&
    quantity > product.capacity
  )
    throw new DemoError("capacity");
  if (!validDate(item.startDate) || (checkFuture && item.startDate < today()))
    throw new DemoError("invalid-date");
  if (!["one-way", "round-trip"].includes(String(item.tripType)))
    throw new DemoError("invalid-preset");
  const tripType = item.tripType as DemoItem["tripType"];
  const endDate = typeof item.endDate === "string" ? item.endDate : "";
  const endRequired = requiresEnd(product) || tripType === "round-trip";
  if (endRequired && (!validDate(endDate) || endDate <= item.startDate))
    throw new DemoError("end-date");
  if (
    endRequired &&
    Math.round((Date.parse(endDate) - Date.parse(item.startDate)) / 86400000) >
      30
  )
    throw new DemoError("end-date");
  if (
    !pickupPresets.includes(item.pickupId as DemoItem["pickupId"]) ||
    !pickupPresets.includes(item.dropoffId as DemoItem["dropoffId"])
  )
    throw new DemoError("invalid-preset");
  const routeId = typeof item.routeId === "string" ? item.routeId : "";
  if (!["office", "demo-hotel"].includes(String(item.pickupMode)))
    throw new DemoError("invalid-preset");
  if (
    product.schedules.length &&
    !product.schedules.some((s) => s.id === routeId)
  )
    throw new DemoError("invalid-preset");
  return {
    productId: product.id,
    optionId: option?.id ?? "",
    quantity,
    startDate: item.startDate,
    endDate: endRequired ? endDate : "",
    tripType,
    routeId: product.schedules.length ? routeId : "",
    pickupMode: item.pickupMode as DemoItem["pickupMode"],
    pickupId: item.pickupId as DemoItem["pickupId"],
    dropoffId: item.dropoffId as DemoItem["dropoffId"],
  };
}
export function itemTotal(item: DemoItem, products: readonly TravelProduct[]) {
  const product = products.find((p) => p.id === item.productId);
  if (!product) return 0;
  const unitPrice =
    product.options.find((o) => o.id === item.optionId)?.price ?? product.price;
  const days = requiresEnd(product)
    ? Math.max(
        1,
        Math.round(
          (Date.parse(item.endDate) - Date.parse(item.startDate)) / 86400000,
        ),
      )
    : 1;
  return (
    unitPrice * item.quantity * days * (item.tripType === "round-trip" ? 2 : 1)
  );
}
export function normalizeInput(
  value: unknown,
  products: readonly TravelProduct[],
  checkFuture = true,
): DemoInput {
  const input = record(value);
  if (
    !travelerPresets.includes(input.traveler as DemoInput["traveler"]) ||
    !["vi", "en"].includes(String(input.locale))
  )
    throw new DemoError("invalid-preset");
  if (
    !Array.isArray(input.items) ||
    input.items.length < 1 ||
    input.items.length > 4
  )
    throw new DemoError("invalid-items");
  const items = input.items.map((item) =>
    normalizeItem(item, products, checkFuture),
  );
  if (new Set(items.map((item) => item.productId)).size !== items.length)
    throw new DemoError("invalid-items");
  return {
    locale: input.locale as Locale,
    traveler: input.traveler as DemoInput["traveler"],
    items,
  };
}
function sanitizeBooking(
  value: unknown,
  products: readonly TravelProduct[],
): DemoBooking {
  const stored = record(value);
  if (
    stored.version !== 1 ||
    typeof stored.reference !== "string" ||
    !/^DEMO-[A-F0-9]{12}$/.test(stored.reference) ||
    typeof stored.status !== "string" ||
    !Object.hasOwn(transitions, stored.status)
  )
    throw new DemoError("invalid-items");
  if (
    typeof stored.createdAt !== "string" ||
    typeof stored.updatedAt !== "string" ||
    !Number.isFinite(Date.parse(stored.createdAt)) ||
    !Number.isFinite(Date.parse(stored.updatedAt))
  )
    throw new DemoError("invalid-date");
  const input = normalizeInput(stored, products, false);
  return {
    version: 1,
    reference: stored.reference,
    createdAt: new Date(stored.createdAt).toISOString(),
    updatedAt: new Date(stored.updatedAt).toISOString(),
    status: stored.status as DemoStatus,
    ...input,
    total: input.items.reduce(
      (sum, item) => sum + itemTotal(item, products),
      0,
    ),
    currency: "VND",
  };
}
export type DemoRead = {
  bookings: DemoBooking[];
  warning: "corrupt" | "storage-unavailable" | null;
};
export function readDemo(
  storage: DemoStorage,
  products: readonly TravelProduct[],
): DemoRead {
  let raw: string | null;
  try {
    raw = storage.getItem(DEMO_STORAGE_KEY);
  } catch {
    return { bookings: [], warning: "storage-unavailable" };
  }
  if (!raw) return { bookings: [], warning: null };
  if (raw.length > 2_000_000) return { bookings: [], warning: "corrupt" };
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return { bookings: [], warning: "corrupt" };
    let rejected = 0;
    const bookings: DemoBooking[] = [];
    for (const candidate of parsed.slice(-100)) {
      try {
        const booking = sanitizeBooking(candidate, products);
        if (!bookings.some((b) => b.reference === booking.reference))
          bookings.push(booking);
        else rejected++;
      } catch {
        rejected++;
      }
    }
    return {
      bookings,
      warning: rejected || parsed.length > 100 ? "corrupt" : null,
    };
  } catch {
    return { bookings: [], warning: "corrupt" };
  }
}
export function createDemoRepository(
  storage: DemoStorage,
  products: readonly TravelProduct[],
  random = () =>
    crypto.randomUUID().replaceAll("-", "").slice(0, 12).toUpperCase(),
): BookingRepository {
  const write = (bookings: DemoBooking[]) => {
    try {
      storage.setItem(DEMO_STORAGE_KEY, JSON.stringify(bookings.slice(-100)));
    } catch {
      throw new DemoError("storage-unavailable");
    }
    if (typeof window !== "undefined")
      window.dispatchEvent(new Event(DEMO_CHANGED_EVENT));
  };
  return {
    list: () => {
      const read = readDemo(storage, products);
      if (read.warning === "storage-unavailable")
        throw new DemoError("storage-unavailable");
      return read.bookings;
    },
    find(reference) {
      return this.list().find(
        (b) => b.reference === reference.trim().toUpperCase(),
      );
    },
    create(value) {
      const input = normalizeInput(value, products);
      const existing = this.list();
      let reference = "";
      for (let attempt = 0; attempt < 5; attempt++) {
        reference = `DEMO-${random()}`;
        if (
          /^DEMO-[A-F0-9]{12}$/.test(reference) &&
          !existing.some((b) => b.reference === reference)
        )
          break;
        reference = "";
      }
      if (!reference) throw new DemoError("storage-unavailable");
      const time = new Date().toISOString();
      const booking: DemoBooking = {
        version: 1,
        reference,
        createdAt: time,
        updatedAt: time,
        status: "submitted",
        ...input,
        total: input.items.reduce(
          (sum, item) => sum + itemTotal(item, products),
          0,
        ),
        currency: "VND",
      };
      write([...existing, booking]);
      return booking;
    },
    transition(reference, status) {
      const bookings = this.list();
      const booking = bookings.find((b) => b.reference === reference);
      if (!booking) throw new DemoError("not-found");
      if (!transitions[booking.status].includes(status))
        throw new DemoError("invalid-transition");
      const updated = {
        ...booking,
        status,
        updatedAt: new Date().toISOString(),
      };
      write(bookings.map((b) => (b.reference === reference ? updated : b)));
      return updated;
    },
    clear() {
      try {
        storage.removeItem(DEMO_STORAGE_KEY);
      } catch {
        throw new DemoError("storage-unavailable");
      }
      if (typeof window !== "undefined")
        window.dispatchEvent(new Event(DEMO_CHANGED_EVENT));
    },
  };
}
