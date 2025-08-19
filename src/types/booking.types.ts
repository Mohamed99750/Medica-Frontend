export type BookingStatus = "confirmed" | "completed" | "cancelled";

export interface Booking {
  id: number;
  slotId: number;
  serviceId: number;
  status: BookingStatus;
}
