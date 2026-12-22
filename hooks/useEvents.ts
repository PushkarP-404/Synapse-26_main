import { localCategories, localEvents } from "@/lib/localEvents";
import {
  EventWithRelations,
  FormattedFee,
  generateSlug,
} from "@/types/events";

export function useEventCategories() {
  return { categories: localCategories, loading: false, error: null };
}

export function useEvents() {
  return { events: localEvents, loading: false, error: null };
}

export function useEventsByCategorySlug(categorySlug: string | null) {
  const category =
    localCategories.find(
      (item) => generateSlug(item.category_name) === categorySlug
    ) ?? null;
  const events = category
    ? localEvents.filter((event) => event.category_id === category.category_id)
    : [];

  return {
    events,
    category,
    loading: false,
    error: categorySlug && !category ? "Category not found" : null,
  };
}

export function useEventBySlug(
  categorySlug: string | null,
  eventSlug: string | null
) {
  const event =
    localEvents.find(
      (item) =>
        generateSlug(item.event_category?.category_name ?? "") === categorySlug &&
        generateSlug(item.event_name) === eventSlug
    ) ?? null;
  const fees: FormattedFee[] =
    event?.event_fee.map(({ fee }) => ({
      fee_id: fee.fee_id,
      type: fee.participation_type,
      price: fee.price,
      min_members: fee.min_members,
      max_members: fee.max_members,
      qr_code: fee.qr_code,
      event_id: event.event_id,
    })) ?? [];

  return {
    event,
    fees,
    loading: false,
    error: categorySlug && eventSlug && !event ? "Event not found" : null,
  };
}

export function useEventById(eventId: number | null) {
  const event =
    eventId === null
      ? null
      : localEvents.find((item: EventWithRelations) => item.event_id === eventId) ??
        null;
  const fees: FormattedFee[] =
    event?.event_fee.map(({ fee }) => ({
      fee_id: fee.fee_id,
      type: fee.participation_type,
      price: fee.price,
      min_members: fee.min_members,
      max_members: fee.max_members,
      qr_code: fee.qr_code,
      event_id: event.event_id,
    })) ?? [];

  return {
    event,
    fees,
    loading: false,
    error: eventId !== null && !event ? "Event not found" : null,
  };
}
