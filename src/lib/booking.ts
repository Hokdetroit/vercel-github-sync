/**
 * Calendar booking helpers for the Studio Escrow demo form.
 * Connects to the connected calendar integration to fetch real availability
 * and submit bookings.
 */

const BOOKING_API_URL = "https://backend.leadconnectorhq.com";
const VIBE_API_URL = "https://backend.leadconnectorhq.com/vibe-ai";

export const DEMO_CALENDAR_ID = "jycIgEtmRBJUOHUviuqr";
export const DEMO_LOCATION_ID = "JAXPlqCHZQhSX12yfVWI";

/** Custom field IDs registered for the demo form. */
export const DEMO_CUSTOM_FIELDS = {
  businessType: "dBo1h2uHf4Ahi6eSxbAY",
  interests: "SY4tr4QEUTPONJsTGZnJ",
} as const;

export type CustomFieldValue = { id: string; field_value: string };

export type BookingPayload = {
  locationId: string;
  calendarId: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  selectedSlot: string;
  selectedTimezone?: string;
  sessionId?: string;
  notes?: string;
  customFields?: CustomFieldValue[];
};

export const getBrowserTimezone = () =>
  Intl.DateTimeFormat().resolvedOptions().timeZone;

const clampAvailabilityRange = (startMs: number, endMs: number) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const startDate = Math.max(startMs, today.getTime());
  const maxEndDate = startDate + 31 * 24 * 60 * 60 * 1000;
  const endDate = Math.min(Math.max(endMs, startDate), maxEndDate);

  return { startDate, endDate };
};

export type FreeSlotsResponse = Record<
  string,
  { slots: string[] }
>;

export async function fetchCalendarFreeSlots(
  calendarId: string,
  startMs: number,
  endMs: number,
): Promise<FreeSlotsResponse> {
  const { startDate, endDate } = clampAvailabilityRange(startMs, endMs);
  const params = new URLSearchParams({
    startDate: String(startDate),
    endDate: String(endDate),
    timezone: getBrowserTimezone(),
  });

  const response = await fetch(
    `${BOOKING_API_URL}/calendars/${calendarId}/free-slots?${params}`,
  );
  if (!response.ok) throw new Error("Failed to fetch calendar availability");
  return response.json() as Promise<FreeSlotsResponse>;
}

export async function submitCalendarBooking(
  payload: BookingPayload,
): Promise<unknown> {
  const response = await fetch(`${VIBE_API_URL}/booking/submit`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      ...payload,
      selectedTimezone: payload.selectedTimezone ?? getBrowserTimezone(),
      sessionId: payload.sessionId ?? crypto.randomUUID(),
      customFields: payload.customFields ?? [],
    }),
  });

  if (!response.ok) throw new Error("Booking submission failed");
  return response.json();
}
