import React, { useState } from 'react';
import { ChevronDown, ChevronRight, Heart } from 'lucide-react';
import { Outfit, SizePreferences } from '../types';
import {
  formatNaira,
  SIZE_GUIDE_MEN_SHIRT,
  SIZE_GUIDE_MEN_SUIT,
  SIZE_GUIDE_WOMEN,
} from '../data/mockData';
import { TopSubBar } from '../components/AppShell';
import { GarmentIllustration } from '../components/GarmentIllustration';

interface ProductDetailsScreenProps {
  outfit: Outfit;
  isSaved: boolean;
  sizePreferences: SizePreferences;
  onBack: () => void;
  onToggleSave: (id: string) => void;
  onChooseDates: (size: string) => void;
}

export const ProductDetailsScreen: React.FC<ProductDetailsScreenProps> = ({
  outfit,
  isSaved,
  sizePreferences,
  onBack,
  onToggleSave,
  onChooseDates,
}) => {
  const [selectedSize, setSelectedSize] = useState<string>(
    outfit.sizes.includes(outfit.defaultSize) ? outfit.defaultSize : outfit.sizes[0]
  );
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [termsOpen, setTermsOpen] = useState(false);
  const [checksOpen, setChecksOpen] = useState(false);

  const getPreferredSizeForOutfit = () => {
    if (outfit.gender === 'Women') return sizePreferences.dressBlazerWomen;
    if (outfit.category === 'Shirts' || outfit.category === 'Sets') return sizePreferences.shirtMen;
    return sizePreferences.jacketSuitMen;
  };

  const getSizeGuideRows = () => {
    if (outfit.gender === 'Women') return SIZE_GUIDE_WOMEN;
    if (outfit.category === 'Shirts' || outfit.category === 'Sets') return SIZE_GUIDE_MEN_SHIRT;
    return SIZE_GUIDE_MEN_SUIT;
  };

  const preferredSize = getPreferredSizeForOutfit();
  const guideRows = getSizeGuideRows();

  return (
    <div className="min-h-screen bg-[#F7F5F0] flex flex-col">
      <TopSubBar
        title="Outfit"
        onBack={onBack}
        rightElement={
          <button
            type="button"
            onClick={() => onToggleSave(outfit.id)}
            aria-label={isSaved ? 'Remove from saved' : 'Save outfit'}
            className="min-w-[44px] min-h-[44px] flex items-center justify-center text-[#222222] hover:bg-[#EAE6DC]/60 rounded-md cursor-pointer"
          >
            <Heart
              className={`w-5 h-5 ${
                isSaved ? 'fill-[#222222] text-[#222222]' : 'text-[#222222] stroke-[1.75]'
              }`}
            />
          </button>
        }
      />

      <main className="flex-1 max-w-5xl mx-auto w-full px-4 sm:px-6 py-6 pb-28 md:pb-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-7 lg:gap-10 items-start">
          {/* Left: Garment Showcase */}
          <div className="md:col-span-6 bg-[#EAE6DC] rounded-sm aspect-[4/4.2] flex items-center justify-center p-10">
            <GarmentIllustration visual={outfit.visual} className="w-full h-full max-h-[300px]" />
          </div>

          {/* Right: Info & Controls */}
          <div className="md:col-span-6 space-y-5">
            <div>
              <p className="text-xs text-[#6E6A63] mb-1">
                {outfit.gender} · {outfit.category}
              </p>
              <h1 className="font-editorial text-[26px] sm:text-3xl text-[#222222] leading-tight">
                {outfit.name}
              </h1>
            </div>

            {/* Rental price box */}
            <div className="border border-[#222222] bg-white/60 p-4 rounded-sm space-y-1">
              <p className="text-[#222222] tabular-nums">
                <span className="text-lg font-bold">{formatNaira(outfit.pricePerDay)}</span>{' '}
                <span className="text-xs text-[#6E6A63]">per day, to rent</span>
              </p>
              <p className="text-xs text-[#6E6A63] leading-relaxed tabular-nums">
                This outfit is not for sale. Refundable deposit: {formatNaira(outfit.deposit)},
                charged separately.
              </p>
            </div>

            {/* Condition & Availability */}
            <div className="divide-y divide-[#DDD9D0] border-y border-[#DDD9D0] text-sm">
              <div className="py-3 flex items-center justify-between gap-4">
                <span className="text-[#6E6A63]">Condition</span>
                <span className="font-medium text-[#222222]">{outfit.condition}</span>
              </div>
              <div className="py-3 flex items-center justify-between gap-4">
                <span className="text-[#6E6A63]">Availability</span>
                <span className="font-medium text-[#222222]">{outfit.availabilityLabel}</span>
              </div>
            </div>

            {/* Size selector */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-[#222222]">Size</span>
                <button
                  type="button"
                  onClick={() => setSizeGuideOpen(true)}
                  className="text-xs text-[#222222] underline underline-offset-4 hover:text-[#6E6A63] cursor-pointer"
                >
                  Size guide
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {outfit.sizes.map((size) => {
                  const active = selectedSize === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`min-h-[40px] min-w-[50px] px-3.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#222222] text-white'
                          : 'bg-white border border-[#DDD9D0] text-[#222222] hover:border-[#222222]'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Description */}
            <div className="space-y-1.5">
              <h2 className="font-sans text-sm font-semibold text-[#222222]">Description</h2>
              <p className="text-sm text-[#6E6A63] leading-relaxed">{outfit.description}</p>
            </div>

            {/* Expandable accordions */}
            <div className="border-y border-[#DDD9D0] divide-y divide-[#DDD9D0]">
              <div>
                <button
                  type="button"
                  onClick={() => setTermsOpen((v) => !v)}
                  className="w-full min-h-[48px] flex items-center gap-2 text-sm font-medium text-[#222222] cursor-pointer"
                >
                  {termsOpen ? (
                    <ChevronDown className="w-4 h-4 shrink-0" />
                  ) : (
                    <ChevronRight className="w-4 h-4 shrink-0" />
                  )}
                  <span>Rental terms</span>
                </button>
                {termsOpen && (
                  <p className="pb-4 pl-6 text-xs text-[#6E6A63] leading-relaxed">
                    Minimum 1-day rental. Return by 4:00 pm on your final day at the Student Union
                    Building or via courier pickup. Late returns incur ₦1,000 per extra day.
                    Standard wear and dry cleaning are included in your rental fee.
                  </p>
                )}
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => setChecksOpen((v) => !v)}
                  className="w-full min-h-[48px] flex items-center gap-2 text-sm font-medium text-[#222222] cursor-pointer"
                >
                  {checksOpen ? (
                    <ChevronDown className="w-4 h-4 shrink-0" />
                  ) : (
                    <ChevronRight className="w-4 h-4 shrink-0" />
                  )}
                  <span>Condition checks</span>
                </button>
                {checksOpen && (
                  <p className="pb-4 pl-6 text-xs text-[#6E6A63] leading-relaxed">
                    We photograph every outfit before collection and confirm its condition with you
                    at handover. Upon return, our team inspects the garment within 48 hours and
                    releases your refundable deposit in 3 to 5 days.
                  </p>
                )}
              </div>
            </div>

            {/* Desktop CTA */}
            <div className="hidden md:block pt-2">
              <button
                type="button"
                onClick={() => onChooseDates(selectedSize)}
                className="w-full min-h-[50px] bg-[#222222] text-white text-sm font-medium rounded-sm hover:bg-[#333333] active:scale-[0.99] transition-all cursor-pointer"
              >
                Choose dates
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* Mobile Sticky Bottom CTA */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-30 bg-[#F7F5F0]/95 backdrop-blur-md border-t border-[#DDD9D0] p-4">
        <button
          type="button"
          onClick={() => onChooseDates(selectedSize)}
          className="w-full min-h-[48px] bg-[#222222] text-white text-sm font-medium rounded-sm active:scale-[0.99] transition-transform cursor-pointer"
        >
          Choose dates
        </button>
      </div>

      {/* Screen 14: Size guide modal sheet */}
      {sizeGuideOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/45 backdrop-blur-[1px] flex items-end md:items-center justify-center"
          onClick={() => setSizeGuideOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Size guide"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-[#F7F5F0] rounded-t-2xl md:rounded-lg p-6 space-y-5"
          >
            <div className="space-y-1.5">
              <h2 className="font-editorial text-2xl text-[#222222]">Size guide</h2>
              <p className="text-xs text-[#6E6A63] leading-relaxed">
                Measurements are body measurements in cm. Between sizes? Choose the larger.
              </p>
            </div>

            <div className="overflow-hidden">
              <table className="w-full text-left text-sm tabular-nums">
                <thead>
                  <tr className="border-b border-[#DDD9D0] text-xs text-[#6E6A63] font-normal">
                    <th className="py-2.5 font-normal">Size</th>
                    <th className="py-2.5 font-normal">Chest</th>
                    <th className="py-2.5 font-normal">Waist</th>
                    <th className="py-2.5 font-normal">Hip</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EAE6DC]">
                  {guideRows.map((row) => {
                    const isYours = row.size === preferredSize;
                    return (
                      <tr key={row.size} className={isYours ? 'font-bold text-[#222222]' : 'text-[#222222]'}>
                        <td className="py-3">
                          {row.size}
                          {isYours ? ' (yours)' : ''}
                        </td>
                        <td className="py-3">{row.chest}</td>
                        <td className="py-3">{row.waist}</td>
                        <td className="py-3">{row.hip}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <button
              type="button"
              onClick={() => setSizeGuideOpen(false)}
              className="w-full min-h-[48px] bg-[#222222] text-white text-sm font-medium rounded-sm hover:bg-[#333333] cursor-pointer"
            >
              Done
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
