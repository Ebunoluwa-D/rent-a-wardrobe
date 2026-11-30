import React, { useState } from 'react';
import { Check } from 'lucide-react';
import { Rental, RentalStatus } from '../types';
import { formatNaira } from '../data/mockData';
import { TopSubBar } from '../components/AppShell';
import { GarmentIllustration } from '../components/GarmentIllustration';

/* Screens 19-22: My Rentals */
export const RentalsScreen: React.FC<{
  rentals: Rental[];
  activeTab: RentalStatus;
  onTabChange: (tab: RentalStatus) => void;
  onSelectRental: (rental: Rental) => void;
}> = ({ rentals, activeTab, onTabChange, onSelectRental }) => {
  const tabs: RentalStatus[] = ['Upcoming', 'Active', 'Completed', 'Cancelled'];

  const counts = {
    Upcoming: rentals.filter((r) => r.status === 'Upcoming').length,
    Active: rentals.filter((r) => r.status === 'Active').length,
    Completed: rentals.filter((r) => r.status === 'Completed').length,
    Cancelled: rentals.filter((r) => r.status === 'Cancelled').length,
  };

  const visibleRentals = rentals.filter((r) => r.status === activeTab);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-5 pb-24 md:pb-14 space-y-5">
      <h1 className="font-editorial text-[28px] sm:text-3xl text-[#222222]">Rentals</h1>

      {/* 4 Tabs */}
      <div className="border-b border-[#DDD9D0] flex items-center gap-5 sm:gap-7 overflow-x-auto no-scrollbar">
        {tabs.map((tab) => {
          const isActive = activeTab === tab;
          return (
            <button
              key={tab}
              type="button"
              onClick={() => onTabChange(tab)}
              className={`pb-3 text-xs sm:text-sm whitespace-nowrap shrink-0 border-b-2 transition-colors tabular-nums cursor-pointer ${
                isActive
                  ? 'border-[#222222] text-[#222222] font-semibold'
                  : 'border-transparent text-[#6E6A63] hover:text-[#222222]'
              }`}
            >
              {tab} {counts[tab]}
            </button>
          );
        })}
      </div>

      {/* Rental list */}
      {visibleRentals.length > 0 ? (
        <div className="divide-y divide-[#DDD9D0] border-b border-[#DDD9D0]">
          {visibleRentals.map((rental) => (
            <button
              key={rental.id}
              type="button"
              onClick={() => onSelectRental(rental)}
              className="w-full py-4 flex items-center justify-between gap-4 text-left hover:bg-[#EAE6DC]/35 px-1 transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-14 h-16 bg-[#EAE6DC] rounded-sm p-1.5 shrink-0 flex items-center justify-center">
                  <GarmentIllustration visual={rental.visual} className="w-full h-full" />
                </div>
                <div className="min-w-0 space-y-0.5">
                  <p className="text-sm font-semibold text-[#222222] truncate">
                    {rental.outfitName}
                  </p>
                  <p className="text-xs text-[#6E6A63]">{rental.dateRangeLabel}</p>
                  {rental.status === 'Active' && rental.daysLeftLabel && (
                    <p className="text-xs font-medium text-[#222222]">
                      Return by {rental.returnByLabel.split(',')[0]} · {rental.daysLeftLabel}
                    </p>
                  )}
                </div>
              </div>

              <span
                className={`px-3 py-1 rounded-full text-[11px] font-medium shrink-0 ${
                  rental.status === 'Active'
                    ? 'bg-[#6A7059] text-white'
                    : 'bg-white border border-[#6E6A63]/60 text-[#6E6A63]'
                }`}
              >
                {rental.status}
              </span>
            </button>
          ))}
        </div>
      ) : (
        <div className="py-16 text-center space-y-1.5">
          <p className="font-editorial text-lg text-[#222222]">
            No {activeTab.toLowerCase()} rentals
          </p>
          <p className="text-sm text-[#6E6A63]">
            Your {activeTab.toLowerCase()} bookings will appear here.
          </p>
        </div>
      )}
    </div>
  );
};

/* Screens 23 & 24: Active / Upcoming / Completed / Cancelled Rental Detail */
export const RentalDetailScreen: React.FC<{
  rental: Rental;
  onBack: () => void;
  onStartReturn: () => void;
  onCollectDemo: (rentalId: string) => void;
  onCancelBooking: (rentalId: string) => void;
}> = ({ rental, onBack, onStartReturn, onCollectDemo, onCancelBooking }) => {
  const isBookedDone = rental.status !== 'Cancelled';
  const isCollectedDone = rental.status === 'Active' || rental.status === 'Completed';
  const isReturnedDone = rental.status === 'Completed';

  return (
    <div className="min-h-screen bg-[#F7F5F0] flex flex-col">
      <TopSubBar title={rental.reference} onBack={onBack} />

      <main className="flex-1 max-w-xl mx-auto w-full px-5 py-6 pb-16 space-y-6">
        {/* Active Return Deadline Hero Card (Screen 23) */}
        {rental.status === 'Active' && (
          <div className="bg-[#222222] text-white p-5 rounded-sm space-y-1">
            <p className="text-xs text-[#B6B1A8]">Return deadline</p>
            <p className="font-editorial text-2xl sm:text-[26px]">{rental.returnByLabel}</p>
            {rental.daysLeftLabel && (
              <p className="text-xs font-semibold text-[#F7F5F0] pt-0.5">{rental.daysLeftLabel}</p>
            )}
          </div>
        )}

        {/* Outfit Header Row */}
        <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#DDD9D0]">
          <div className="flex items-center gap-3.5 min-w-0">
            <div className="w-14 h-16 bg-[#EAE6DC] rounded-sm p-1.5 shrink-0 flex items-center justify-center">
              <GarmentIllustration visual={rental.visual} className="w-full h-full" />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-[#222222] truncate">{rental.outfitName}</p>
              <p className="text-xs text-[#6E6A63]">
                Size {rental.size} · {rental.days} {rental.days === 1 ? 'day' : 'days'}
              </p>
            </div>
          </div>

          <span
            className={`px-3 py-1 rounded-full text-[11px] font-medium shrink-0 ${
              rental.status === 'Active'
                ? 'bg-[#6A7059] text-white'
                : 'bg-white border border-[#6E6A63]/60 text-[#6E6A63]'
            }`}
          >
            {rental.status}
          </span>
        </div>

        {/* Status Vertical Stepper */}
        <div className="space-y-3">
          <h2 className="font-sans text-sm font-semibold text-[#222222]">Status</h2>
          <div className="space-y-0">
            {[
              { label: 'Booked', done: isBookedDone },
              { label: 'Collected', done: isCollectedDone },
              { label: 'Returned', done: isReturnedDone },
            ].map((step, index, arr) => (
              <div key={step.label} className="flex items-start gap-3">
                <div className="flex flex-col items-center">
                  <div
                    className={`w-3.5 h-3.5 rounded-full mt-0.5 border ${
                      step.done
                        ? 'bg-[#6A7059] border-[#6A7059]'
                        : 'bg-transparent border-[#A8A39B]'
                    }`}
                  />
                  {index < arr.length - 1 && (
                    <div className="w-[1px] h-6 bg-[#DDD9D0] my-0.5" />
                  )}
                </div>
                <span
                  className={`text-sm leading-tight ${
                    step.done ? 'text-[#222222] font-medium' : 'text-[#8A857D]'
                  }`}
                >
                  {step.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Details Key-Value Table */}
        <div className="border-y border-[#DDD9D0] divide-y divide-[#EAE6DC] text-sm tabular-nums">
          <div className="py-3 flex justify-between gap-4">
            <span className="text-[#6E6A63]">Collection</span>
            <span className="text-[#222222] font-medium">{rental.collectDateLabel}</span>
          </div>
          <div className="py-3 flex justify-between gap-4">
            <span className="text-[#6E6A63]">Return</span>
            <span className="text-[#222222] font-medium">{rental.returnByLabel}</span>
          </div>
          <div className="py-3 flex justify-between gap-4">
            <span className="text-[#6E6A63]">Where</span>
            <span className="text-[#222222] font-medium text-right">{rental.whereLabel}</span>
          </div>
          <div className="py-3 flex justify-between gap-4">
            <span className="text-[#6E6A63]">Rental fee</span>
            <span className="text-[#222222] font-medium">{formatNaira(rental.rentalFee)}</span>
          </div>
          <div className="py-3 flex justify-between gap-4">
            <span className="text-[#6E6A63]">Deposit</span>
            <span className="text-[#222222] font-medium">{formatNaira(rental.deposit)}</span>
          </div>
          <div className="py-3 flex justify-between gap-4 font-bold text-[#222222]">
            <span>Paid</span>
            <span>{formatNaira(rental.totalPaid)}</span>
          </div>
        </div>

        <p className="text-xs text-[#6E6A63] leading-relaxed">{rental.conditionNote}</p>

        {/* Actions */}
        {rental.status === 'Active' && (
          <button
            type="button"
            onClick={onStartReturn}
            className="w-full min-h-[50px] bg-[#222222] text-white text-sm font-medium rounded-sm hover:bg-[#333333] cursor-pointer"
          >
            Start return
          </button>
        )}

        {rental.status === 'Upcoming' && (
          <div className="space-y-3">
            <button
              type="button"
              onClick={() => onCollectDemo(rental.id)}
              className="w-full min-h-[50px] bg-[#222222] text-white text-sm font-medium rounded-sm hover:bg-[#333333] cursor-pointer"
            >
              Collect outfit (demo)
            </button>
            <button
              type="button"
              onClick={() => onCancelBooking(rental.id)}
              className="w-full min-h-[50px] bg-white border border-[#222222] text-[#222222] text-sm font-medium rounded-sm hover:bg-[#EAE6DC]/40 cursor-pointer"
            >
              Cancel booking
            </button>
          </div>
        )}
      </main>
    </div>
  );
};

/* Screen 25: Return Process */
export const ReturnProcessScreen: React.FC<{
  rental: Rental;
  onBack: () => void;
  onConfirmReturn: (rentalId: string, notes: string) => void;
}> = ({ rental, onBack, onConfirmReturn }) => {
  const [returnMethod, setReturnMethod] = useState<'campus' | 'courier'>('campus');
  const [checkPieces, setCheckPieces] = useState(true);
  const [checkTags, setCheckTags] = useState(true);
  const [checkStains, setCheckStains] = useState(false);
  const [notes, setNotes] = useState('Small crease on left sleeve.');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onConfirmReturn(rental.id, notes.trim());
  };

  return (
    <div className="min-h-screen bg-[#F7F5F0] flex flex-col">
      <TopSubBar title="Return outfit" onBack={onBack} />

      <main className="flex-1 max-w-xl mx-auto w-full px-5 py-6 pb-16">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Deadline banner */}
          <div className="bg-[#EAE6DC] p-4 rounded-sm">
            <p className="text-xs text-[#57534C] leading-relaxed">
              Return by <span className="font-semibold text-[#222222]">{rental.returnByLabel}</span>
              . After that, ₦1,000 per day applies.
            </p>
          </div>

          {/* Return Method */}
          <div className="space-y-2.5">
            <h2 className="font-sans text-sm font-semibold text-[#222222]">
              How are you returning it?
            </h2>
            <button
              type="button"
              onClick={() => setReturnMethod('campus')}
              className={`w-full text-left p-4 bg-white rounded-sm border transition-colors cursor-pointer ${
                returnMethod === 'campus'
                  ? 'border-[#222222] ring-1 ring-[#222222]'
                  : 'border-[#DDD9D0]'
              }`}
            >
              <p className="text-sm font-semibold text-[#222222]">Campus drop-off</p>
              <p className="text-xs text-[#6E6A63] mt-0.5">
                Student Union Building, 10:00 am to 4:00 pm.
              </p>
            </button>

            <button
              type="button"
              onClick={() => setReturnMethod('courier')}
              className={`w-full text-left p-4 bg-white rounded-sm border transition-colors cursor-pointer ${
                returnMethod === 'courier'
                  ? 'border-[#222222] ring-1 ring-[#222222]'
                  : 'border-[#DDD9D0]'
              }`}
            >
              <p className="text-sm text-[#222222] tabular-nums">
                <span className="font-semibold">Courier pickup</span> · ₦1,500
              </p>
              <p className="text-xs text-[#6E6A63] mt-0.5">
                We collect from your delivery address.
              </p>
            </button>
          </div>

          {/* Checklist */}
          <div className="space-y-2.5">
            <h2 className="font-sans text-sm font-semibold text-[#222222]">
              Before you hand it back
            </h2>

            {[
              {
                label: 'Every piece from the set is included',
                checked: checkPieces,
                toggle: () => setCheckPieces((v) => !v),
              },
              {
                label: 'Tags and garment bag are attached',
                checked: checkTags,
                toggle: () => setCheckTags((v) => !v),
              },
              {
                label: "I've noted any stains or damage below",
                checked: checkStains,
                toggle: () => setCheckStains((v) => !v),
              },
            ].map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={item.toggle}
                className={`w-full text-left px-4 py-3.5 bg-white rounded-sm border flex items-center gap-2.5 text-sm transition-colors cursor-pointer ${
                  item.checked
                    ? 'border-[#222222] ring-1 ring-[#222222] text-[#222222]'
                    : 'border-[#DDD9D0] text-[#222222]'
                }`}
              >
                {item.checked && <Check className="w-4 h-4 shrink-0 text-[#222222]" />}
                <span>{item.label}</span>
              </button>
            ))}
          </div>

          {/* Notes */}
          <div>
            <label htmlFor="return-notes" className="block text-xs text-[#6E6A63] mb-1.5">
              Condition notes (optional)
            </label>
            <textarea
              id="return-notes"
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full p-3.5 bg-white border border-[#DDD9D0] rounded-sm text-sm text-[#222222] focus:outline-none focus:border-[#222222]"
            />
          </div>

          <button
            type="submit"
            disabled={!checkPieces || !checkTags}
            className="w-full min-h-[50px] bg-[#222222] text-white text-sm font-medium rounded-sm hover:bg-[#333333] disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
          >
            Confirm return
          </button>
        </form>
      </main>
    </div>
  );
};

/* Screen 26: Return Confirmation */
export const ReturnConfirmationScreen: React.FC<{
  depositAmount: number;
  onBackToRentals: () => void;
  onFindAnotherOutfit: () => void;
}> = ({ depositAmount, onBackToRentals, onFindAnotherOutfit }) => {
  return (
    <div className="min-h-screen bg-[#F7F5F0] flex flex-col items-center justify-center px-6 py-12">
      <div className="w-full max-w-md space-y-6 text-center">
        <div className="w-14 h-14 rounded-full bg-[#6A7059] text-white flex items-center justify-center mx-auto">
          <Check className="w-7 h-7 stroke-[2]" />
        </div>

        <div className="space-y-2.5">
          <h1 className="font-editorial text-3xl text-[#222222]">Return received</h1>
          <p className="text-sm text-[#6E6A63] leading-relaxed tabular-nums">
            We&apos;ll check the condition within 48 hours. Your {formatNaira(depositAmount)}{' '}
            deposit goes back to you 3 to 5 days after a clean check.
          </p>
        </div>

        <div className="space-y-2.5 pt-2">
          <button
            type="button"
            onClick={onBackToRentals}
            className="w-full min-h-[48px] bg-[#222222] text-white text-sm font-medium rounded-sm hover:bg-[#333333] cursor-pointer"
          >
            Back to rentals
          </button>
          <button
            type="button"
            onClick={onFindAnotherOutfit}
            className="w-full min-h-[48px] bg-white border border-[#222222] text-[#222222] text-sm font-medium rounded-sm hover:bg-[#EAE6DC]/40 cursor-pointer"
          >
            Find another outfit
          </button>
        </div>
      </div>
    </div>
  );
};
