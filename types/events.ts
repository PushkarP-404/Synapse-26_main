export type ParticipationType = "solo" | "duet" | "group";

export interface EventCategoryRow {
  category_id: number;
  category_name: string;
  category_image: string | null;
  description: string | null;
}

export interface FeeDetails {
  fee_id: number;
  participation_type: ParticipationType;
  price: number;
  min_members: number;
  max_members: number;
  qr_code: string | null;
}

export interface EventFeeWithDetails {
  event_id: number;
  fee_id: number;
  fee: FeeDetails;
}

export type EventCategoryInfo = EventCategoryRow;

export interface EventWithRelations {
  event_id: number;
  event_name: string;
  description: string | null;
  event_date: string;
  event_picture: string | null;
  rulebook: string | null;
  is_dau_free: boolean | null;
  is_registration_open: boolean | null;
  category_id: number | null;
  coordinator_email: string | null;
  event_category: EventCategoryInfo | null;
  event_fee: EventFeeWithDetails[];
}

export interface EventsApiResponse {
  events?: EventWithRelations[];
  event?: EventWithRelations;
  error?: string;
}

export interface CategoriesApiResponse {
  categories?: EventCategoryRow[];
  error?: string;
}

export function generateSlug(name: string): string {
  return name.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "");
}

export interface FormattedFee {
  fee_id: number;
  type: ParticipationType;
  price: number;
  min_members: number;
  max_members: number;
  qr_code: string | null;
  event_id: number;
}

export function extractFees(event: EventWithRelations): FormattedFee[] {
  return event.event_fee
    .filter(({ fee }) => Boolean(fee))
    .map(({ fee }) => ({
      fee_id: fee.fee_id,
      type: fee.participation_type,
      price: fee.price,
      min_members: fee.min_members,
      max_members: fee.max_members,
      qr_code: fee.qr_code,
      event_id: event.event_id,
    }));
}
