import { EVENT_PAGES } from "@/app/events/[slug]/eventcontent";
import type {
  EventCategoryRow,
  EventWithRelations,
  FormattedFee,
} from "@/types/events";

const categoryImages: Record<string, string> = {
  dance: "/images_events/dance.png",
  fashion: "/images_events/fashionshow.png",
  gaming: "/images_events/gaming.png",
  music: "/images_events/music.png",
  theatre: "/images_events/theatre.png",
};

export const localCategories: EventCategoryRow[] = Object.keys(EVENT_PAGES).map(
  (slug, index) => ({
    category_id: index + 1,
    category_name: slug.replace(/-/g, " ").replace(/\b\w/g, (letter) => letter.toUpperCase()),
    category_image: categoryImages[slug] ?? "/images_events/card.png",
    description: null,
  })
);

function toIsoDate(date?: string): string {
  if (!date) return "2026-02-26T00:00:00.000Z";
  const normalized = date.replace(/(\d+)(st|nd|rd|th)/i, "$1");
  const parsed = new Date(normalized);
  return Number.isNaN(parsed.getTime()) ? "2026-02-26T00:00:00.000Z" : parsed.toISOString();
}

export const localEvents: EventWithRelations[] = Object.entries(EVENT_PAGES).flatMap(
  ([, page], categoryIndex) => {
    const category = localCategories[categoryIndex];

    return page.cards.map((card, eventIndex) => {
      const eventId = categoryIndex * 100 + eventIndex + 1;
      const fees: FormattedFee[] = card.fees.map((fee, feeIndex) => ({
        fee_id: eventId * 10 + feeIndex + 1,
        type: fee.type,
        price: fee.price,
        min_members: fee.min_members,
        max_members: fee.max_members,
        qr_code: null,
        event_id: eventId,
      }));

      return {
        event_id: eventId,
        event_name: card.name,
        description: card.description.join("\n"),
        event_date: toIsoDate(card.fees[0]?.date ?? card.date),
        event_picture: card.image,
        rulebook: card.rulebook,
        is_dau_free: null,
        is_registration_open: false,
        category_id: category.category_id,
        coordinator_email: null,
        event_category: {
          ...category,
        },
        event_fee: fees.map((fee) => ({
          event_id: eventId,
          fee_id: fee.fee_id,
          fee: {
            fee_id: fee.fee_id,
            participation_type: fee.type,
            price: fee.price,
            min_members: fee.min_members,
            max_members: fee.max_members,
            qr_code: null,
          },
        })),
      };
    });
  }
);
