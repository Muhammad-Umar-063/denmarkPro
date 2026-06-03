/** Shared types for the localStorage-backed Zustand stores (Phase 4, demo). */

export interface NotificationPrefs {
  email: boolean;
  sms: boolean;
  deals: boolean;
}

/** Public user shape (no password). */
export interface AuthUser {
  id: string;
  fullName: string;
  email: string;
  phone?: string;
  nationality?: string;
  avatar?: string;
  passportNumber?: string;
  loyaltyPoints: number;
  isAdmin: boolean;
  suspended?: boolean;
  twoFactor?: boolean;
  notifications?: NotificationPrefs;
  createdAt: string;
}

/** Stored user includes the (demo, plaintext) password. */
export interface StoredUser extends AuthUser {
  password: string;
}

export type BookingType = "tour" | "hotel" | "flight";
export type BookingStatus =
  | "confirmed"
  | "cancelled"
  | "completed"
  | "pending";

export interface BookingAddon {
  name: string;
  priceDkk: number;
}

export interface TravelerDetails {
  fullName: string;
  email: string;
  phone?: string;
  nationality?: string;
  passport?: string;
}

export interface Booking {
  id: string;
  ref: string;
  type: BookingType;
  itemSlug: string;
  title: string;
  image?: string;
  startDate?: string;
  endDate?: string;
  travelers: { adults: number; children: number };
  addons: BookingAddon[];
  basePriceDkk: number;
  addonsTotalDkk: number;
  vatDkk: number;
  totalDkk: number;
  deposit?: boolean;
  depositDueDkk?: number;
  paymentMethod: string;
  guide?: string;
  specialRequests?: string;
  travelerDetails: TravelerDetails;
  status: BookingStatus;
  createdAt: string;
  userId?: string;
}

export type WishlistKind = "tour" | "hotel" | "destination";

export interface WishlistItem {
  id: string; // `${kind}:${slug}`
  kind: WishlistKind;
  slug: string;
  title: string;
  image: string;
  subtitle?: string;
  addedAt: string;
}

export type ReviewStatus = "pending" | "approved";

export interface UserReview {
  id: string;
  kind: "tour" | "hotel";
  itemSlug: string;
  itemTitle: string;
  rating: number;
  title: string;
  body: string;
  status: ReviewStatus;
  createdAt: string;
}

/* ----------------------------- Admin content ----------------------------- */

export type ContentEntity =
  | "packages"
  | "destinations"
  | "offers"
  | "blogPosts";

export type ContentStatus = "published" | "draft" | "archived";

/** An admin-managed override/addition layered over the seed data. */
export interface ContentRecord {
  /** `${entity}:${id}` */
  key: string;
  entity: ContentEntity;
  id: string;
  title: string;
  /** Short summary / excerpt / description depending on entity. */
  summary?: string;
  /** Long body (markdown ok) for blog posts / package detail. */
  body?: string;
  status: ContentStatus;
  seoTitle?: string;
  seoDescription?: string;
  /** True if created in the admin (not present in the seed). */
  isNew: boolean;
  updatedAt: string;
}
