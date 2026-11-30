export type OutfitGender = 'Men' | 'Women';

export type OutfitCategory = 'Suits' | 'Blazers' | 'Dresses' | 'Shirts' | 'Sets';

export type GarmentVisualKind =
  | 'suit-charcoal'
  | 'suit-navy'
  | 'shirt-white'
  | 'blazer-black'
  | 'suit-sand'
  | 'dress-olive'
  | 'set-chino'
  | 'set-blouse-skirt'
  | 'suit-slate'
  | 'dress-wine';

export interface Outfit {
  id: string;
  name: string;
  gender: OutfitGender;
  category: OutfitCategory;
  pricePerDay: number;
  deposit: number;
  condition: string;
  conditionShort: string;
  availabilityLabel: string;
  sizes: string[];
  defaultSize: string;
  description: string;
  visual: GarmentVisualKind;
  bookedNovDays: number[];
  featured?: boolean;
  recentlyAdded?: boolean;
  presentationPick?: boolean;
}

export type RentalStatus = 'Upcoming' | 'Active' | 'Completed' | 'Cancelled';

export interface Rental {
  id: string;
  reference: string;
  outfitId: string;
  outfitName: string;
  visual: GarmentVisualKind;
  size: string;
  days: number;
  dateRangeLabel: string;
  collectDateLabel: string;
  returnByLabel: string;
  daysLeftLabel?: string;
  whereLabel: string;
  rentalFee: number;
  deposit: number;
  deliveryFee: number;
  totalPaid: number;
  status: RentalStatus;
  conditionNote: string;
}

export interface SavedAddress {
  id: string;
  label: string;
  street: string;
}

export interface SizePreferences {
  jacketSuitMen: string;
  shirtMen: string;
  dressBlazerWomen: string;
}

export interface NotificationSettings {
  bookingConfirmation: boolean;
  collectionReminders: boolean;
  returnDeadline: boolean;
  returnConfirmation: boolean;
}

export interface UserProfile {
  fullName: string;
  email: string;
  phone: string;
}

export type SortOption = 'Recommended' | 'Price: low to high' | 'Price: high to low';

export interface ExploreFilters {
  gender: 'All' | OutfitGender;
  size: string | null;
  maxPrice: number;
  sortBy: SortOption;
}

export type ScreenName =
  | 'splash'
  | 'welcome'
  | 'sign-in'
  | 'create-account'
  | 'forgot-password'
  | 'reset-sent'
  | 'home'
  | 'explore'
  | 'product-details'
  | 'rental-dates'
  | 'collection-delivery'
  | 'checkout'
  | 'booking-confirmation'
  | 'rentals'
  | 'rental-detail'
  | 'return-process'
  | 'return-confirmation'
  | 'saved'
  | 'profile'
  | 'personal-info'
  | 'saved-addresses'
  | 'size-preferences'
  | 'notification-settings'
  | 'help-support';
