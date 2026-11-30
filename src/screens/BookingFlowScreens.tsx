import React, { useMemo, useState } from 'react';
import { Check } from 'lucide-react';
import { Outfit, SavedAddress } from '../types';
import { formatNaira } from '../data/mockData';
import { TopSubBar } from '../components/AppShell';
import { GarmentIllustration } from '../components/GarmentIllustration';

export interface SelectedDateRange {
  startMonth: 'Nov' | 'Dec';
  startDay: number;
  endMonth: 'Nov' | 'Dec';
  endDay: number;
  days: number;
  collectLabel: string;
  returnLabel: string;
  rangeLabel: string;
}

const WEEKDAYS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
const DAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

function toDayIndex(month: 'Nov' | 'Dec', day: number): number {
  return month === 'Nov' ? day : 30 + day;
}

function fromDayIndex(idx: number): { month: 'Nov' | 'Dec'; day: number } {
  return idx <= 30 ? { month: 'Nov', day: idx } : { month: 'Dec', day: idx - 30 };
}

function formatCalDate(month: 'Nov' | 'Dec', day: number): string {
  const jsMonth = month === 'Nov' ? 10 : 11;
  const date = new Date(2026, jsMonth, day);
  return `${DAY_NAMES[date.getDay()]} ${day} ${month}`;
}

/* Screen 15: Rental Dates */
export const RentalDatesScreen: React.FC<{
  outfit: Outfit;
  selectedSize: string;
  onBack: () => void;
  onContinue: (range: SelectedDateRange) => void;
}> = ({ outfit, selectedSize, onBack, onContinue }) => {
  const [startIdx, setStartIdx] = useState<number>(26); // Thu 26 Nov
  const [endIdx, setEndIdx] = useState<number | null>(28); // Sat 28 Nov

  // Past days in Nov 2026 (1..9) + outfit's booked days
  const disabledIndices = useMemo(() => {
    const set = new Set<number>();
    for (let d = 1; d <= 9; d++) set.add(d);
    outfit.bookedNovDays.forEach((d) => set.add(d));
    return set;
  }, [outfit.bookedNovDays]);

  const handleTapDay = (idx: number) => {
    if (disabledIndices.has(idx)) return;

    if (endIdx !== null || idx < startIdx) {
      setStartIdx(idx);
      setEndIdx(null);
      return;
    }

    // Check if any disabled day lies between startIdx and idx
    for (let i = startIdx; i <= idx; i++) {
      if (disabledIndices.has(i)) {
        setStartIdx(idx);
        setEndIdx(null);
        return;
      }
    }
    setEndIdx(idx);
  };

  const resolvedEnd = endIdx ?? startIdx;
  const daysCount = resolvedEnd - startIdx + 1;
  const startDate = fromDayIndex(startIdx);
  const endDate = fromDayIndex(resolvedEnd);
  const collectLabel = formatCalDate(startDate.month, startDate.day);
  const returnDateLabel = formatCalDate(endDate.month, endDate.day);
  const rentalFee = daysCount * outfit.pricePerDay;

  const renderMonth = (
    title: string,
    month: 'Nov' | 'Dec',
    daysInMonth: number,
    mondayOffset: number
  ) => {
    const cells: (number | null)[] = Array(mondayOffset).fill(null);
    for (let d = 1; d <= daysInMonth; d++) cells.push(d);

    return (
      <div className="space-y-3">
        <h2 className="font-editorial text-lg text-[#222222]">{title}</h2>
        <div className="grid grid-cols-7 gap-1 text-center text-xs text-[#6E6A63]">
          {WEEKDAYS.map((w, i) => (
            <div key={i} className="py-1 font-medium">
              {w}
            </div>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-1">
          {cells.map((day, idx) => {
            if (day === null) return <div key={`empty-${idx}`} className="h-10" />;
            const globalIdx = toDayIndex(month, day);
            const isPast = month === 'Nov' && day <= 9;
            const isBooked = month === 'Nov' && outfit.bookedNovDays.includes(day);
            const isDisabled = isPast || isBooked;
            const isEdge = globalIdx === startIdx || globalIdx === resolvedEnd;
            const isBetween = globalIdx > startIdx && globalIdx < resolvedEnd;

            return (
              <button
                key={`${month}-${day}`}
                type="button"
                disabled={isDisabled}
                onClick={() => handleTapDay(globalIdx)}
                className={`h-10 w-full flex items-center justify-center text-sm tabular-nums rounded-sm transition-colors ${
                  isBooked
                    ? 'striped-booked text-[#A5A098] line-through cursor-not-allowed'
                    : isPast
                    ? 'text-[#C4BFB6] cursor-not-allowed'
                    : isEdge
                    ? 'bg-[#222222] text-white font-semibold cursor-pointer'
                    : isBetween
                    ? 'bg-[#EAE6DC] text-[#222222] font-medium cursor-pointer'
                    : 'text-[#222222] hover:bg-[#EAE6DC]/70 cursor-pointer'
                }`}
              >
                {day}
              </button>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-[#F7F5F0] flex flex-col">
      <TopSubBar title="Rental dates" onBack={onBack} />

      <main className="flex-1 max-w-2xl mx-auto w-full px-5 py-6 pb-36 space-y-6">
        <div className="space-y-1.5">
          <h1 className="font-editorial text-2xl text-[#222222]">{outfit.name}</h1>
          <p className="text-xs sm:text-sm text-[#6E6A63] leading-relaxed">
            Size {selectedSize}. Tap a collection date, then a return date. Striped days are already
            booked.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Nov 1 2026 is Sunday -> Monday-based offset is 6 */}
          {renderMonth('November 2026', 'Nov', 30, 6)}
          {/* Dec 1 2026 is Tuesday -> Monday-based offset is 1 */}
          {renderMonth('December 2026', 'Dec', 31, 1)}
        </div>
      </main>

      {/* Bottom Summary & Continue */}
      <div className="fixed bottom-0 left-0 right-0 z-30 bg-[#F7F5F0]/95 backdrop-blur-md border-t border-[#DDD9D0]">
        <div className="max-w-2xl mx-auto px-5 py-4 space-y-3">
          <div className="text-xs sm:text-sm space-y-0.5 tabular-nums">
            <p className="text-[#222222]">
              <span className="font-semibold">
                {daysCount} {daysCount === 1 ? 'day' : 'days'}
              </span>{' '}
              · collect {collectLabel} · return {returnDateLabel} by 4:00 pm
            </p>
            <p className="text-[#6E6A63]">
              Rental fee {formatNaira(rentalFee)} + refundable deposit {formatNaira(outfit.deposit)}
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              onContinue({
                startMonth: startDate.month,
                startDay: startDate.day,
                endMonth: endDate.month,
                endDay: endDate.day,
                days: daysCount,
                collectLabel,
                returnLabel: `${returnDateLabel}, 4:00 pm`,
                rangeLabel: `${collectLabel} to ${returnDateLabel}`,
              })
            }
            className="w-full min-h-[48px] bg-[#222222] text-white text-sm font-medium rounded-sm hover:bg-[#333333] cursor-pointer"
          >
            Continue
          </button>
        </div>
      </div>
    </div>
  );
};

/* Screen 16: Collection or Delivery */
export const CollectionOrDeliveryScreen: React.FC<{
  addresses: SavedAddress[];
  onBack: () => void;
  onAddAddressLink: () => void;
  onContinueToCheckout: (method: 'campus' | 'delivery', address: SavedAddress | null) => void;
}> = ({ addresses, onBack, onAddAddressLink, onContinueToCheckout }) => {
  const [method, setMethod] = useState<'campus' | 'delivery'>('delivery');
  const [selectedAddressId, setSelectedAddressId] = useState<string>(addresses[0]?.id ?? '');

  const chosenAddress =
    addresses.find((a) => a.id === selectedAddressId) ?? addresses[0] ?? null;

  return (
    <div className="min-h-screen bg-[#F7F5F0] flex flex-col">
      <TopSubBar title="Collection or delivery" onBack={onBack} />

      <main className="flex-1 max-w-xl mx-auto w-full px-5 py-6 pb-28 space-y-5">
        <div className="space-y-3">
          <button
            type="button"
            onClick={() => setMethod('campus')}
            className={`w-full text-left p-4 bg-white rounded-sm border transition-colors cursor-pointer ${
              method === 'campus' ? 'border-[#222222] ring-1 ring-[#222222]' : 'border-[#DDD9D0]'
            }`}
          >
            <p className="text-sm text-[#222222]">
              <span className="font-semibold">Campus collection</span> · Free
            </p>
            <p className="text-xs text-[#6E6A63] mt-1">
              Trinity University, Yaba. Student Union Building, 10:00 am to 4:00 pm.
            </p>
          </button>

          <button
            type="button"
            onClick={() => setMethod('delivery')}
            className={`w-full text-left p-4 bg-white rounded-sm border transition-colors cursor-pointer ${
              method === 'delivery' ? 'border-[#222222] ring-1 ring-[#222222]' : 'border-[#DDD9D0]'
            }`}
          >
            <p className="text-sm text-[#222222] tabular-nums">
              <span className="font-semibold">Delivery</span> · ₦1,500
            </p>
            <p className="text-xs text-[#6E6A63] mt-1">
              Approved areas: Yaba, Surulere, Akoka, Gbagada, Ikeja.
            </p>
          </button>
        </div>

        {method === 'delivery' && (
          <div className="space-y-3 pt-1">
            <h2 className="font-sans text-sm font-semibold text-[#222222]">Deliver to</h2>
            <div className="space-y-2.5">
              {addresses.map((addr) => {
                const active = addr.id === chosenAddress?.id;
                return (
                  <button
                    key={addr.id}
                    type="button"
                    onClick={() => setSelectedAddressId(addr.id)}
                    className={`w-full text-left p-4 bg-white rounded-sm border transition-colors cursor-pointer ${
                      active ? 'border-[#222222] ring-1 ring-[#222222]' : 'border-[#DDD9D0]'
                    }`}
                  >
                    <p className="text-sm font-semibold text-[#222222]">{addr.label}</p>
                    <p className="text-xs text-[#6E6A63] mt-0.5">{addr.street}</p>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={onAddAddressLink}
              className="text-xs text-[#222222] underline underline-offset-4 hover:text-[#6E6A63] cursor-pointer"
            >
              Add an address
            </button>
          </div>
        )}

        <div className="bg-[#EAE6DC] p-4 rounded-sm">
          <p className="text-xs text-[#57534C] leading-relaxed">
            Before you leave with the outfit, we record its condition with you. You&apos;ll confirm
            it again when you return it.
          </p>
        </div>

        <button
          type="button"
          onClick={() =>
            onContinueToCheckout(method, method === 'delivery' ? chosenAddress : null)
          }
          className="w-full min-h-[50px] bg-[#222222] text-white text-sm font-medium rounded-sm hover:bg-[#333333] cursor-pointer"
        >
          Continue to checkout
        </button>
      </main>
    </div>
  );
};

/* Screen 17: Checkout */
export const CheckoutScreen: React.FC<{
  outfit: Outfit;
  selectedSize: string;
  dateRange: SelectedDateRange;
  deliveryMethod: 'campus' | 'delivery';
  deliveryAddress: SavedAddress | null;
  defaultName: string;
  onBack: () => void;
  onCompletePayment: () => void;
}> = ({
  outfit,
  selectedSize,
  dateRange,
  deliveryMethod,
  deliveryAddress,
  defaultName,
  onBack,
  onCompletePayment,
}) => {
  const [payMethod, setPayMethod] = useState<'card' | 'transfer'>('card');
  const [nameOnCard, setNameOnCard] = useState(defaultName || 'Ada Obi');
  const [cardNumber, setCardNumber] = useState('4242 4242 4242 4242');
  const [expiry, setExpiry] = useState('08/28');
  const [cvv, setCvv] = useState('123');

  const rentalFee = dateRange.days * outfit.pricePerDay;
  const deliveryFee = deliveryMethod === 'delivery' ? 1500 : 0;
  const totalToday = rentalFee + outfit.deposit + deliveryFee;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onCompletePayment();
  };

  return (
    <div className="min-h-screen bg-[#F7F5F0] flex flex-col">
      <TopSubBar title="Checkout" onBack={onBack} />

      <main className="flex-1 max-w-xl mx-auto w-full px-5 py-6 pb-16 space-y-6">
        {/* Outfit summary */}
        <div className="flex items-center gap-3.5 pb-4 border-b border-[#DDD9D0]">
          <div className="w-14 h-16 bg-[#EAE6DC] rounded-sm p-1.5 shrink-0 flex items-center justify-center">
            <GarmentIllustration visual={outfit.visual} className="w-full h-full" />
          </div>
          <div>
            <p className="text-sm font-semibold text-[#222222]">{outfit.name}</p>
            <p className="text-xs text-[#6E6A63]">
              Size {selectedSize} · {dateRange.rangeLabel}
            </p>
            <p className="text-xs text-[#6E6A63]">
              {deliveryMethod === 'campus'
                ? 'Campus collection · Student Union Building'
                : `Delivery · ${deliveryAddress?.label ?? 'Hostel'}`}
            </p>
          </div>
        </div>

        {/* Fee Breakdown */}
        <div className="space-y-3 text-sm tabular-nums">
          <div className="flex items-center justify-between">
            <span className="text-[#6E6A63]">
              Rental fee ({dateRange.days} × {formatNaira(outfit.pricePerDay)})
            </span>
            <span className="text-[#222222]">{formatNaira(rentalFee)}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[#6E6A63]">Security deposit, refundable</span>
            <span className="text-[#222222]">{formatNaira(outfit.deposit)}</span>
          </div>
          {deliveryFee > 0 && (
            <div className="flex items-center justify-between">
              <span className="text-[#6E6A63]">Delivery</span>
              <span className="text-[#222222]">{formatNaira(deliveryFee)}</span>
            </div>
          )}
          <div className="pt-3 border-t border-[#DDD9D0] flex items-center justify-between font-bold text-[#222222]">
            <span>Total today</span>
            <span>{formatNaira(totalToday)}</span>
          </div>
          <p className="text-xs text-[#6E6A63]">
            The deposit returns to you within 3 to 5 days of a clean return.
          </p>
        </div>

        {/* Payment Method Toggle */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setPayMethod('card')}
            className={`min-h-[38px] px-4 rounded-full text-xs font-medium cursor-pointer ${
              payMethod === 'card'
                ? 'bg-[#222222] text-white'
                : 'bg-white border border-[#DDD9D0] text-[#222222]'
            }`}
          >
            Card
          </button>
          <button
            type="button"
            onClick={() => setPayMethod('transfer')}
            className={`min-h-[38px] px-4 rounded-full text-xs font-medium cursor-pointer ${
              payMethod === 'transfer'
                ? 'bg-[#222222] text-white'
                : 'bg-white border border-[#DDD9D0] text-[#222222]'
            }`}
          >
            Bank transfer
          </button>
        </div>

        <div className="bg-[#EAE6DC] p-3.5 rounded-sm">
          <p className="text-xs text-[#57534C] leading-relaxed">
            Demonstration only. No real payment is taken and no card details are stored.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {payMethod === 'card' ? (
            <>
              <div>
                <label htmlFor="chk-name" className="block text-xs text-[#6E6A63] mb-1">
                  Name on card
                </label>
                <input
                  id="chk-name"
                  type="text"
                  value={nameOnCard}
                  onChange={(e) => setNameOnCard(e.target.value)}
                  className="w-full min-h-[46px] px-3.5 bg-white border border-[#DDD9D0] rounded-sm text-sm text-[#222222]"
                />
              </div>
              <div>
                <label htmlFor="chk-card" className="block text-xs text-[#6E6A63] mb-1">
                  Card number
                </label>
                <input
                  id="chk-card"
                  type="text"
                  value={cardNumber}
                  onChange={(e) => setCardNumber(e.target.value)}
                  className="w-full min-h-[46px] px-3.5 bg-white border border-[#DDD9D0] rounded-sm text-sm text-[#222222] tabular-nums"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="chk-exp" className="block text-xs text-[#6E6A63] mb-1">
                    Expiry
                  </label>
                  <input
                    id="chk-exp"
                    type="text"
                    value={expiry}
                    onChange={(e) => setExpiry(e.target.value)}
                    className="w-full min-h-[46px] px-3.5 bg-white border border-[#DDD9D0] rounded-sm text-sm text-[#222222] tabular-nums"
                  />
                </div>
                <div>
                  <label htmlFor="chk-cvv" className="block text-xs text-[#6E6A63] mb-1">
                    Security code
                  </label>
                  <input
                    id="chk-cvv"
                    type="text"
                    value={cvv}
                    onChange={(e) => setCvv(e.target.value)}
                    className="w-full min-h-[46px] px-3.5 bg-white border border-[#DDD9D0] rounded-sm text-sm text-[#222222] tabular-nums"
                  />
                </div>
              </div>
            </>
          ) : (
            <div className="bg-white border border-[#DDD9D0] rounded-sm p-4 space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-[#6E6A63]">Bank</span>
                <span className="font-medium text-[#222222]">Wema Campus Escrow (Demo)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#6E6A63]">Account number</span>
                <span className="font-medium text-[#222222] tabular-nums">0123 456 789</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#6E6A63]">Amount</span>
                <span className="font-medium text-[#222222] tabular-nums">
                  {formatNaira(totalToday)}
                </span>
              </div>
            </div>
          )}

          <button
            type="submit"
            className="w-full min-h-[50px] bg-[#222222] text-white text-sm font-medium rounded-sm hover:bg-[#333333] active:scale-[0.99] transition-all cursor-pointer tabular-nums"
          >
            Pay {formatNaira(totalToday)}
          </button>
        </form>
      </main>
    </div>
  );
};

/* Screen 18: Booking Confirmation */
export const BookingConfirmationScreen: React.FC<{
  reference: string;
  outfitName: string;
  size: string;
  collectDate: string;
  returnBy: string;
  where: string;
  onViewRental: () => void;
  onKeepBrowsing: () => void;
}> = ({
  reference,
  outfitName,
  size,
  collectDate,
  returnBy,
  where,
  onViewRental,
  onKeepBrowsing,
}) => {
  return (
    <div className="min-h-screen bg-[#F7F5F0] flex flex-col items-center justify-center px-6 py-12">
      <div className="w-full max-w-md space-y-7 text-center">
        <div className="w-14 h-14 rounded-full bg-[#6A7059] text-white flex items-center justify-center mx-auto">
          <Check className="w-7 h-7 stroke-[2]" />
        </div>

        <div className="space-y-1.5">
          <h1 className="font-editorial text-3xl text-[#222222]">Booking confirmed</h1>
          <p className="text-sm text-[#6E6A63]">Reference {reference}</p>
        </div>

        <div className="border-y border-[#DDD9D0] divide-y divide-[#EAE6DC] text-sm text-left">
          <div className="py-3 flex justify-between gap-4">
            <span className="text-[#6E6A63]">Outfit</span>
            <span className="font-medium text-[#222222] text-right">
              {outfitName}, {size}
            </span>
          </div>
          <div className="py-3 flex justify-between gap-4">
            <span className="text-[#6E6A63]">Collect</span>
            <span className="font-medium text-[#222222]">{collectDate}</span>
          </div>
          <div className="py-3 flex justify-between gap-4">
            <span className="text-[#6E6A63]">Return by</span>
            <span className="font-medium text-[#222222]">{returnBy}</span>
          </div>
          <div className="py-3 flex justify-between gap-4">
            <span className="text-[#6E6A63]">Where</span>
            <span className="font-medium text-[#222222]">{where}</span>
          </div>
        </div>

        <p className="text-xs text-[#6E6A63] leading-relaxed">
          We&apos;ll remind you before collection and before your return deadline.
        </p>

        <div className="space-y-2.5">
          <button
            type="button"
            onClick={onViewRental}
            className="w-full min-h-[48px] bg-[#222222] text-white text-sm font-medium rounded-sm hover:bg-[#333333] cursor-pointer"
          >
            View rental
          </button>
          <button
            type="button"
            onClick={onKeepBrowsing}
            className="w-full min-h-[48px] bg-white border border-[#222222] text-[#222222] text-sm font-medium rounded-sm hover:bg-[#EAE6DC]/40 cursor-pointer"
          >
            Keep browsing
          </button>
        </div>
      </div>
    </div>
  );
};
