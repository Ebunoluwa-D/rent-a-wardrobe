import {
  NotificationSettings,
  Outfit,
  Rental,
  SavedAddress,
  SizePreferences,
  UserProfile,
} from '../types';

export const OUTFITS: Outfit[] = [
  {
    id: 'charcoal-suit',
    name: 'Charcoal two-piece suit',
    gender: 'Men',
    category: 'Suits',
    pricePerDay: 9500,
    deposit: 14500,
    condition: 'Excellent · worn 6 times',
    conditionShort: 'Excellent condition',
    availabilityLabel: 'Next free Tue 17 Nov',
    sizes: ['38', '40', '42', '44'],
    defaultSize: '40',
    description:
      'Wool-blend single-breasted jacket with straight trousers. Notch lapel, two buttons, half-lined. Professionally pressed before every rental.',
    visual: 'suit-charcoal',
    bookedNovDays: [10, 11, 12, 13, 14, 15, 16, 23, 24, 25],
    featured: true,
  },
  {
    id: 'navy-corporate-suit',
    name: 'Navy corporate suit',
    gender: 'Men',
    category: 'Suits',
    pricePerDay: 10500,
    deposit: 15750,
    condition: 'Excellent · worn 4 times',
    conditionShort: 'Excellent condition',
    availabilityLabel: 'Next free Sat 14 Nov',
    sizes: ['38', '40', '42', '44', '46'],
    defaultSize: '42',
    description:
      'Structured deep navy two-piece suit tailored for panel interviews and corporate pitches. Breathable lining for warm Lagos days.',
    visual: 'suit-navy',
    bookedNovDays: [11, 12, 13],
    featured: true,
  },
  {
    id: 'white-formal-shirt',
    name: 'White formal shirt',
    gender: 'Men',
    category: 'Shirts',
    pricePerDay: 2000,
    deposit: 3000,
    condition: 'Like new · worn 2 times',
    conditionShort: 'Like new condition',
    availabilityLabel: 'Available from tomorrow',
    sizes: ['S', 'M', 'L', 'XL'],
    defaultSize: 'M',
    description:
      'Crisp 100% cotton poplin formal shirt with spread collar and French placket. Steamed and bagged for immediate wear.',
    visual: 'shirt-white',
    bookedNovDays: [],
    featured: true,
    presentationPick: true,
  },
  {
    id: 'black-corporate-blazer',
    name: 'Black corporate blazer',
    gender: 'Women',
    category: 'Blazers',
    pricePerDay: 6000,
    deposit: 9000,
    condition: 'Excellent · worn 5 times',
    conditionShort: 'Excellent condition',
    availabilityLabel: 'Available from tomorrow',
    sizes: ['UK 8', 'UK 10', 'UK 12', 'UK 14'],
    defaultSize: 'UK 10',
    description:
      'Sharp single-button tailored blazer in matte black crepe. Pairs effortlessly with trousers or skirts for thesis defences and case competitions.',
    visual: 'blazer-black',
    bookedNovDays: [18, 19],
  },
  {
    id: 'tailored-trouser-set',
    name: 'Tailored trouser set',
    gender: 'Women',
    category: 'Suits',
    pricePerDay: 8000,
    deposit: 12000,
    condition: 'Excellent · worn 3 times',
    conditionShort: 'Excellent condition',
    availabilityLabel: 'Available from tomorrow',
    sizes: ['UK 8', 'UK 10', 'UK 12', 'UK 14'],
    defaultSize: 'UK 10',
    description:
      'Sand-toned relaxed blazer and high-waisted straight trousers. Lightweight woven fabric designed for full-day campus events.',
    visual: 'suit-sand',
    bookedNovDays: [],
  },
  {
    id: 'prof-midi-dress',
    name: 'Professional midi dress',
    gender: 'Women',
    category: 'Dresses',
    pricePerDay: 7000,
    deposit: 10500,
    condition: 'Excellent · worn 4 times',
    conditionShort: 'Excellent condition',
    availabilityLabel: 'Available from tomorrow',
    sizes: ['UK 8', 'UK 10', 'UK 12', 'UK 14'],
    defaultSize: 'UK 10',
    description:
      'Olive-sage A-line structured midi dress with tailored waistline and clean V-neckline. Polished, modest, and comfortable all day.',
    visual: 'dress-olive',
    bookedNovDays: [20, 21],
    presentationPick: true,
  },
  {
    id: 'smart-casual-chino-set',
    name: 'Smart casual chino set',
    gender: 'Men',
    category: 'Sets',
    pricePerDay: 4500,
    deposit: 6750,
    condition: 'Good · worn 7 times',
    conditionShort: 'Good condition',
    availabilityLabel: 'Available from tomorrow',
    sizes: ['S', 'M', 'L', 'XL'],
    defaultSize: 'M',
    description:
      'Khaki structured overshirt and matching tapered chinos. Ideal for tech career fairs, startup mixers, and seminar presentations.',
    visual: 'set-chino',
    bookedNovDays: [],
    recentlyAdded: true,
    presentationPick: true,
  },
  {
    id: 'presentation-blouse-skirt',
    name: 'Presentation blouse and skirt',
    gender: 'Women',
    category: 'Sets',
    pricePerDay: 5000,
    deposit: 7500,
    condition: 'Like new · worn 2 times',
    conditionShort: 'Like new condition',
    availabilityLabel: 'Available from tomorrow',
    sizes: ['UK 8', 'UK 10', 'UK 12', 'UK 14'],
    defaultSize: 'UK 10',
    description:
      'Ivory silk-touch sleeveless blouse paired with a pleated stone midi skirt. Breathable and wrinkle-resistant.',
    visual: 'set-blouse-skirt',
    bookedNovDays: [],
    recentlyAdded: true,
  },
  {
    id: 'slate-grey-suit',
    name: 'Slate grey slim suit',
    gender: 'Men',
    category: 'Suits',
    pricePerDay: 12000,
    deposit: 18000,
    condition: 'Like new · worn 2 times',
    conditionShort: 'Like new condition',
    availabilityLabel: 'Available from tomorrow',
    sizes: ['38', '40', '42', '44'],
    defaultSize: '40',
    description:
      'Contemporary slate grey slim-fit suit with fine twill texture. Tailored silhouette with structured shoulders and tapered trousers.',
    visual: 'suit-slate',
    bookedNovDays: [14, 15],
    recentlyAdded: true,
  },
  {
    id: 'wine-wrap-midi-dress',
    name: 'Wine wrap midi dress',
    gender: 'Women',
    category: 'Dresses',
    pricePerDay: 7500,
    deposit: 11250,
    condition: 'Excellent · worn 3 times',
    conditionShort: 'Excellent condition',
    availabilityLabel: 'Available from tomorrow',
    sizes: ['UK 8', 'UK 10', 'UK 12', 'UK 14'],
    defaultSize: 'UK 10',
    description:
      'Rich burgundy wrap-style midi dress with subtle waist tie and fluid drape. Suits formal dinners, awards nights, and interviews.',
    visual: 'dress-wine',
    bookedNovDays: [],
    recentlyAdded: true,
  },
];

export const INITIAL_RENTALS: Rental[] = [
  {
    id: 'rental-4102',
    reference: 'RW-4102',
    outfitId: 'charcoal-suit',
    outfitName: 'Charcoal two-piece suit',
    visual: 'suit-charcoal',
    size: '40',
    days: 4,
    dateRangeLabel: 'Tue 10 Nov to Fri 13 Nov',
    collectDateLabel: 'Tue 10 Nov',
    returnByLabel: 'Fri 13 Nov, 4:00 pm',
    daysLeftLabel: '2 days left',
    whereLabel: 'Student Union Building',
    rentalFee: 38000,
    deposit: 14250,
    deliveryFee: 0,
    totalPaid: 52250,
    status: 'Active',
    conditionNote: 'Condition record: photographed before collection, confirmed by you at collection.',
  },
  {
    id: 'rental-4821',
    reference: 'RW-4821',
    outfitId: 'navy-corporate-suit',
    outfitName: 'Navy corporate suit',
    visual: 'suit-navy',
    size: '42',
    days: 3,
    dateRangeLabel: 'Mon 16 Nov to Wed 18 Nov',
    collectDateLabel: 'Mon 16 Nov',
    returnByLabel: 'Wed 18 Nov, 4:00 pm',
    whereLabel: 'Hostel',
    rentalFee: 31500,
    deposit: 15750,
    deliveryFee: 1500,
    totalPaid: 48750,
    status: 'Upcoming',
    conditionNote: 'Condition record: photographed before collection.',
  },
  {
    id: 'rental-3984',
    reference: 'RW-3984',
    outfitId: 'black-corporate-blazer',
    outfitName: 'Black corporate blazer',
    visual: 'blazer-black',
    size: 'UK 10',
    days: 3,
    dateRangeLabel: 'Thu 22 Oct to Sat 24 Oct',
    collectDateLabel: 'Thu 22 Oct',
    returnByLabel: 'Sat 24 Oct, 4:00 pm',
    whereLabel: 'Student Union Building',
    rentalFee: 18000,
    deposit: 9000,
    deliveryFee: 0,
    totalPaid: 27000,
    status: 'Completed',
    conditionNote: 'Clean return confirmed. Refundable deposit returned.',
  },
  {
    id: 'rental-4019',
    reference: 'RW-4019',
    outfitId: 'prof-midi-dress',
    outfitName: 'Professional midi dress',
    visual: 'dress-olive',
    size: 'UK 10',
    days: 3,
    dateRangeLabel: 'Tue 3 Nov to Thu 5 Nov',
    collectDateLabel: 'Tue 3 Nov',
    returnByLabel: 'Thu 5 Nov, 4:00 pm',
    whereLabel: 'Hostel',
    rentalFee: 21000,
    deposit: 10500,
    deliveryFee: 1500,
    totalPaid: 31500,
    status: 'Cancelled',
    conditionNote: 'Booking cancelled before collection.',
  },
];

export const INITIAL_USER: UserProfile = {
  fullName: 'Ada Obi',
  email: 'ada.obi@trinity.edu.ng',
  phone: '0803 123 4567',
};

export const INITIAL_ADDRESSES: SavedAddress[] = [
  {
    id: 'addr-hostel',
    label: 'Hostel',
    street: 'Block C, Akoka, Lagos',
  },
  {
    id: 'addr-family',
    label: 'Family home',
    street: '14 Adeola Odeku St, Surulere',
  },
];

export const INITIAL_SAVED_IDS: string[] = [
  'charcoal-suit',
  'prof-midi-dress',
  'slate-grey-suit',
];

export const INITIAL_SIZE_PREFERENCES: SizePreferences = {
  jacketSuitMen: '40',
  shirtMen: 'M',
  dressBlazerWomen: 'UK 10',
};

export const INITIAL_NOTIFICATIONS: NotificationSettings = {
  bookingConfirmation: true,
  collectionReminders: true,
  returnDeadline: true,
  returnConfirmation: true,
};

export interface SizeMeasurementRow {
  size: string;
  chest: string;
  waist: string;
  hip: string;
}

export const SIZE_GUIDE_MEN_SUIT: SizeMeasurementRow[] = [
  { size: '38', chest: '96', waist: '82', hip: '100' },
  { size: '40', chest: '101', waist: '87', hip: '104' },
  { size: '42', chest: '106', waist: '92', hip: '108' },
  { size: '44', chest: '111', waist: '97', hip: '112' },
  { size: '46', chest: '116', waist: '102', hip: '116' },
];

export const SIZE_GUIDE_MEN_SHIRT: SizeMeasurementRow[] = [
  { size: 'S', chest: '94', waist: '80', hip: '96' },
  { size: 'M', chest: '100', waist: '86', hip: '102' },
  { size: 'L', chest: '106', waist: '92', hip: '108' },
  { size: 'XL', chest: '112', waist: '98', hip: '114' },
];

export const SIZE_GUIDE_WOMEN: SizeMeasurementRow[] = [
  { size: 'UK 8', chest: '84', waist: '66', hip: '92' },
  { size: 'UK 10', chest: '89', waist: '71', hip: '97' },
  { size: 'UK 12', chest: '94', waist: '76', hip: '102' },
  { size: 'UK 14', chest: '99', waist: '81', hip: '107' },
];

export const HELP_FAQS = [
  {
    q: 'How is the deposit refunded?',
    a: 'Once you return the outfit, our campus team inspects it within 48 hours. After a clean check, your refundable deposit returns to your original payment method within 3 to 5 working days.',
  },
  {
    q: 'What if I return late?',
    a: 'Returns are due by 4:00 pm on your return date. Late returns incur a ₦1,000 per day fee, deducted from your security deposit. Message us ahead of time if you need an extension.',
  },
  {
    q: 'Can I change my dates?',
    a: 'You can cancel an upcoming booking before collection for free and rebook new dates, provided the outfit is free on those days.',
  },
  {
    q: "What if the size doesn't fit?",
    a: 'Check your measurements in the Size guide before booking. If you collect on campus and need a quick size swap on the spot, our Student Union desk will swap it if another size is available.',
  },
];

export function formatNaira(amount: number): string {
  return `₦${amount.toLocaleString('en-NG')}`;
}
