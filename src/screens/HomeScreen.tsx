import React, { useState } from 'react';
import { Search } from 'lucide-react';
import { Outfit, OutfitCategory } from '../types';
import { formatNaira } from '../data/mockData';
import { OutfitCard } from '../components/AppShell';
import { GarmentIllustration } from '../components/GarmentIllustration';

interface HomeScreenProps {
  userName: string;
  outfits: Outfit[];
  savedIds: string[];
  onToggleSave: (id: string) => void;
  onSelectOutfit: (outfit: Outfit) => void;
  onSearchSubmit: (query: string) => void;
  onBrowseCategory: (category: OutfitCategory | 'All') => void;
}

const CATEGORIES: OutfitCategory[] = ['Suits', 'Blazers', 'Dresses', 'Shirts', 'Sets'];

export const HomeScreen: React.FC<HomeScreenProps> = ({
  userName,
  outfits,
  savedIds,
  onToggleSave,
  onSelectOutfit,
  onSearchSubmit,
  onBrowseCategory,
}) => {
  const [searchText, setSearchText] = useState('');
  const firstName = userName.trim().split(' ')[0] || 'Ada';

  const featuredOutfits = outfits.filter((o) => o.featured);
  const recentlyAdded = outfits.filter((o) => o.recentlyAdded);
  const presentationPicks = outfits.filter((o) => o.presentationPick);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchSubmit(searchText.trim());
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-5 pb-24 md:pb-14 space-y-8">
      {/* Greeting & Search */}
      <section className="space-y-4">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <p className="md:hidden text-xs font-medium text-[#6E6A63] mb-1">Rent a Wardrobe</p>
            <h1 className="font-editorial text-[26px] sm:text-3xl text-[#222222] leading-tight">
              Good evening, {firstName}
            </h1>
          </div>

          <form onSubmit={handleSearch} className="w-full md:max-w-sm">
            <label htmlFor="home-search" className="sr-only">
              Search suits, dresses, shirts
            </label>
            <div className="relative">
              <Search className="w-4 h-4 text-[#6E6A63] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="home-search"
                type="search"
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                placeholder="Search suits, dresses, shirts"
                className="w-full min-h-[44px] pl-10 pr-4 bg-white border border-[#DDD9D0] rounded-sm text-sm text-[#222222] placeholder:text-[#8A857D] focus:outline-none focus:border-[#222222]"
              />
            </div>
          </form>
        </div>

        {/* Interview season hero banner */}
        <div className="bg-[#EAE6DC] rounded-sm p-5 sm:p-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
          <div className="max-w-lg space-y-2.5">
            <h2 className="font-editorial text-xl sm:text-2xl text-[#222222]">
              Interview season
            </h2>
            <p className="text-sm text-[#57534C] leading-relaxed">
              Two-piece suits from ₦9,500 per day. Collect on campus, return when you&apos;re done.
            </p>
            <div className="pt-1">
              <button
                type="button"
                onClick={() => onBrowseCategory('Suits')}
                className="min-h-[42px] px-5 bg-[#222222] text-white text-xs sm:text-sm font-medium rounded-sm hover:bg-[#333333] active:scale-[0.99] transition-all cursor-pointer"
              >
                Browse suits
              </button>
            </div>
          </div>

          <div className="hidden sm:flex items-center gap-4 shrink-0 pr-2">
            <div className="w-24 aspect-[140/160]">
              <GarmentIllustration visual="suit-charcoal" className="w-full h-full" />
            </div>
            <div className="w-24 aspect-[140/160]">
              <GarmentIllustration visual="suit-navy" className="w-full h-full" />
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="space-y-3">
        <h2 className="font-editorial text-lg sm:text-xl text-[#222222]">Categories</h2>
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => onBrowseCategory(category)}
              className="min-h-[40px] px-4 bg-white border border-[#DDD9D0] rounded-full text-xs sm:text-sm font-medium text-[#222222] hover:border-[#222222] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {category}
            </button>
          ))}
        </div>
      </section>

      {/* Featured outfits */}
      <section className="space-y-3.5">
        <div className="flex items-baseline justify-between">
          <h2 className="font-editorial text-lg sm:text-xl text-[#222222]">Featured outfits</h2>
          <button
            type="button"
            onClick={() => onBrowseCategory('All')}
            className="text-xs sm:text-sm text-[#222222] underline underline-offset-4 hover:text-[#6E6A63] cursor-pointer"
          >
            See all
          </button>
        </div>

        <div className="flex md:grid md:grid-cols-3 gap-4 overflow-x-auto no-scrollbar pb-1">
          {featuredOutfits.map((outfit) => (
            <div key={outfit.id} className="w-[168px] shrink-0 md:w-auto">
              <OutfitCard
                outfit={outfit}
                isSaved={savedIds.includes(outfit.id)}
                onToggleSave={onToggleSave}
                onSelect={onSelectOutfit}
              />
            </div>
          ))}
        </div>
      </section>

      {/* Recently added */}
      <section className="space-y-3.5">
        <h2 className="font-editorial text-lg sm:text-xl text-[#222222]">Recently added</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {recentlyAdded.map((outfit) => (
            <OutfitCard
              key={outfit.id}
              outfit={outfit}
              isSaved={savedIds.includes(outfit.id)}
              onToggleSave={onToggleSave}
              onSelect={onSelectOutfit}
            />
          ))}
        </div>
      </section>

      {/* For your next presentation */}
      <section className="space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
          <h2 className="font-editorial text-lg sm:text-xl text-[#222222]">
            For your next presentation
          </h2>
          <p className="text-xs sm:text-sm text-[#6E6A63]">
            Comfortable pieces for a long day on your feet.
          </p>
        </div>

        <div className="bg-white border border-[#DDD9D0] rounded-sm divide-y divide-[#EAE6DC]">
          {presentationPicks.map((outfit) => (
            <button
              key={outfit.id}
              type="button"
              onClick={() => onSelectOutfit(outfit)}
              className="w-full px-4 py-3.5 flex items-center justify-between gap-4 hover:bg-[#F7F5F0]/70 transition-colors text-left cursor-pointer"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-12 h-14 bg-[#EAE6DC] rounded-sm p-1.5 shrink-0 flex items-center justify-center">
                  <GarmentIllustration visual={outfit.visual} className="w-full h-full" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#222222] truncate">{outfit.name}</p>
                  <p className="text-xs text-[#6E6A63] truncate">{outfit.conditionShort}</p>
                </div>
              </div>
              <span className="text-sm font-semibold text-[#222222] tabular-nums shrink-0">
                {formatNaira(outfit.pricePerDay)}
              </span>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
};
