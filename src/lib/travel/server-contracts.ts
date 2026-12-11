/** Design-only production ports. No server adapter, credentials or live inventory
 * is configured. These types must never be mistaken for implemented endpoints.
 * The browser demo deliberately uses a different, non-personal data model. */
import type { Locale, Ownership } from "./types";

export type StaffRole = "request-agent" | "inventory-manager" | "administrator";
export type StaffPrincipal = { id: string; roles: StaffRole[] };
export type VehicleClassRecord = {
  id: string;
  name: string;
  passengerCapacity: number;
  accommodation: "seat" | "cabin" | "private-vehicle";
};
export type LocationRecord = {
  id: string;
  name: string;
  timezone: "Asia/Ho_Chi_Minh";
};
export type RouteRecord = {
  id: string;
  originId: string;
  destinationId: string;
  stopIds: string[];
};
export type ScheduleRecord = {
  id: string;
  routeId: string;
  providerId: string;
  vehicleClassId: string;
  departureAt: string;
  arrivalAt: string;
  approved: boolean;
};
export type InventoryRecord = {
  id: string;
  productId: string;
  providerId: string;
  scheduleId?: string;
  date: string;
  capacity: number;
  committed: number;
  revision: number;
  source: "manual" | "provider-adapter";
};
export type ProductSourceRecord = {
  productId: string;
  supplierId: string;
  operatorId: string;
  ownership: Ownership;
  supplierProductReference?: string;
};
export type RequestStatus =
  | "requested"
  | "availability-review"
  | "awaiting-traveler"
  | "manually-confirmed"
  | "declined"
  | "cancelled";
export type BookingItemRecord = {
  productId: string;
  providerId: string;
  optionId: string;
  scheduleId?: string;
  startDate: string;
  endDate?: string;
  quantity: number;
  quotedUnitPrice: number;
  currency: "VND";
};
export type BookingRequestRecord = {
  id: string;
  reference: string;
  locale: Locale;
  status: RequestStatus;
  items: BookingItemRecord[];
  protectedContactRecordId: string;
  createdAt: string;
  updatedAt: string;
  revision: number;
};
export type ManualConfirmationRecord = {
  requestId: string;
  staffId: string;
  supplierAcknowledgementId: string;
  confirmedItems: BookingItemRecord[];
  confirmedAt: string;
  policyVersion: string;
};

/** Requires a reviewed authenticated server implementation with authorization,
 * validated input, durable transactions and protected contact-data handling. */
export interface ProductionBookingPort {
  request(
    input: Omit<
      BookingRequestRecord,
      "id" | "reference" | "status" | "createdAt" | "updatedAt" | "revision"
    >,
  ): Promise<{ reference: string; status: "requested" }>;
  review(
    id: string,
    expectedRevision: number,
    staff: StaffPrincipal,
  ): Promise<BookingRequestRecord>;
  confirm(
    input: ManualConfirmationRecord,
    expectedRevision: number,
    staff: StaffPrincipal,
  ): Promise<BookingRequestRecord>;
  cancel(
    id: string,
    expectedRevision: number,
    staff: StaffPrincipal,
  ): Promise<BookingRequestRecord>;
}
export interface SupplierInventoryPort {
  availability(
    productId: string,
    startDate: string,
    endDate?: string,
  ): Promise<InventoryRecord[]>;
  refresh(
    providerId: string,
    staff: StaffPrincipal,
  ): Promise<{ source: "manual" | "provider-adapter"; updated: number }>;
}
