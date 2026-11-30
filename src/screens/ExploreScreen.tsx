import React, { useMemo, useState } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { ExploreFilters, Outfit, OutfitCategory, SortOption } from '../types';
import { formatNaira } from '../data/mockData';
import { OutfitCard } from '../components/AppShell';

interface ExploreScreenProps {
  outfits: Outfit[];
  savedIds: string[];
  searchQuery: string;
  selectedCategory: 'All' | OutfitCategory;
  filters: ExploreFilters;
  onSearchChange: (q: string) => void;
  onCategoryChange: (cat: 'All' | OutfitCategory) => void;
  onFiltersChange: (f: ExploreFilters) => void;
  onResetAll: () => void;
  onToggleSave: (id: string) => void;
  onSelectOutfit: (outfit: Outfit) => void;
}

const CATEGORIES: ('All' | OutfitCategory)[] = ['All', 'Suits', 'Blazers', 'Dresses', 'Shirts', 'Sets'];
const SIZE_OPTIONS = ['38', '40', '42', '44', '46', 'S', 'M', 'L', 'XL', 'UK 8', 'UK 10', 'UK 12', 'UK 14'];
const SORT_OPTIONS: SortOption[] = ['Recommended', 'Price: low to high', 'Price: high to low'];

export const ExploreScreen: React.FC<ExploreScreenProps> = ({
  outfits,
  savedIds,
  searchQuery,
  selectedCategory,
  filters,
  onSearchChange,
  onCategoryChange,
  onFiltersChange,
  onResetAll,
  onToggleSave,
  onSelectOutfit,
}) => {
  const [filterOpen, setFilterOpen] = useState(false);
  const [draftFilters, setDraftFilters] = useState<ExploreFilters>(filters);

  const openFilterSheet = () => {
    setDraftFilters(filters);
    setFilterOpen(true);
  };

  const applyFilterList = (list: Outfit[], activeFilters: ExploreFilters) => {
    let result = list.filter((outfit) => {
      if (selectedCategory !== 'All' && outfit.category !== selectedCategory) return false;
      if (activeFilters.gender !== 'All' && outfit.gender !== activeFilters.gender) return false;
      if (activeFilters.size && !outfit.sizes.includes(activeFilters.size)) return false;
      if (outfit.pricePerDay > activeFilters.maxPrice) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.trim().toLowerCase();
        const hay = `${outfit.name} ${outfit.category} ${outfit.gender} ${outfit.description}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (activeFilters.sortBy === 'Price: low to high') {
      result = [...result].sort((a, b) => a.pricePerDay - b.pricePerDay);
    } else if (activeFilters.sortBy === 'Price: high to low') {
      result = [...result].sort((a, b) => b.pricePerDay - a.pricePerDay);
    }
    return result;
  };

  const filteredOutfits = useMemo(
    () => applyFilterList(outfits, filters),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [outfits, selectedCategory, filters, searchQuery]
  );

  const previewDraftCount = useMemo(
    () => applyFilterList(outfits, draftFilters).length,
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [outfits, selectedCategory, draftFilters, searchQuery]
  );

  const activeFilterCount =
    (filters.gender !== 'All' ? 1 : 0) +
    (filters.size !== null ? 1 : 0) +
    (filters.maxPrice < 15000 ? 1 : 0) +
    (filters.sortBy !== 'Recommended' ? 1 : 0);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-5 pb-24 md:pb-14 space-y-5">
      <h1 className="font-editorial text-[28px] sm:text-3xl text-[#222222]">Explore</h1>

      {/* Search & Filter Row */}
      <div className="flex items-center gap-2.5">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[#6E6A63] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search outfits"
            aria-label="Search outfits"
            className="w-full min-h-[46px] pl-10 pr-9 bg-white border border-[#DDD9D0] rounded-sm text-sm text-[#222222] placeholder:text-[#8A857D] focus:outline-none focus:border-[#222222]"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Clear search"
              className="absolute right-1 top-1/2 -translate-y-1/2 min-w-[36px] min-h-[36px] flex items-center justify-center text-[#6E6A63] hover:text-[#222222] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <button
          type="button"
          onClick={openFilterSheet}
          aria-label="Filter and sort"
          className="min-h-[46px] min-w-[46px] px-3.5 bg-white border border-[#DDD9D0] rounded-sm flex items-center justify-center gap-2 text-sm font-semibold text-[#222222] hover:border-[#222222] transition-colors shrink-0 cursor-pointer"
        >
          <SlidersHorizontal className="w-4 h-4" />
          {activeFilterCount > 0 && <span className="tabular-nums">{activeFilterCount}</span>}
        </button>
      </div>

      {/* Category Chips */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
        {CATEGORIES.map((category) => {
          const isActive = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => onCategoryChange(category)}
              className={`min-h-[38px] px-4 rounded-full text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isActive
                  ? 'bg-[#222222] text-white'
                  : 'bg-white border border-[#DDD9D0] text-[#222222] hover:border-[#222222]'
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Result Count */}
      <p className="text-xs sm:text-sm text-[#6E6A63] tabular-nums">
        {filteredOutfits.length} {filteredOutfits.length === 1 ? 'outfit' : 'outfits'}
        {searchQuery.trim() ? ` for “${searchQuery.trim()}”` : ''}
      </p>

      {/* Grid or Empty State (Screen 12) */}
      {filteredOutfits.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-6 sm:gap-6">
          {filteredOutfits.map((outfit) => (
            <OutfitCard
              key={outfit.id}
              outfit={outfit}
              isSaved={savedIds.includes(outfit.id)}
              onToggleSave={onToggleSave}
              onSelect={onSelectOutfit}
            />
          ))}
        </div>
      ) : (
        <div className="py-16 px-4 text-center max-w-sm mx-auto space-y-3">
          <h2 className="font-editorial text-xl text-[#222222]">No outfits match</h2>
          <p className="text-sm text-[#6E6A63]">
            Try a different search or loosen your filters.
          </p>
          <div className="pt-2">
            <button
              type="button"
              onClick={onResetAll}
              className="min-h-[44px] px-6 bg-white border border-[#222222] text-sm font-medium text-[#222222] rounded-sm hover:bg-[#EAE6DC]/50 transition-colors cursor-pointer"
            >
              Clear filters
            </button>
          </div>
        </div>
      )}

      {/* Screen 11: Filter and sort bottom sheet / modal */}
      {filterOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/45 backdrop-blur-[1px] flex items-end md:items-center justify-center"
          onClick={() => setFilterOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Filter and sort"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg bg-[#F7F5F0] rounded-t-2xl md:rounded-lg max-h-[88vh] flex flex-col overflow-hidden"
          >
            <div className="px-6 pt-5 pb-3 border-b border-[#DDD9D0] flex items-center justify-between">
              <h2 className="font-editorial text-2xl text-[#222222]">Filter and sort</h2>
              <button
                type="button"
                onClick={() => setFilterOpen(false)}
                aria-label="Close filter sheet"
                className="min-w-[44px] min-h-[44px] -mr-2 flex items-center justify-center text-[#6E6A63] hover:text-[#222222] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-6">
              {/* For */}
              <div className="space-y-2.5">
                <p className="text-sm font-semibold text-[#222222]">For</p>
                <div className="flex flex-wrap gap-2">
                  {(['All', 'Men', 'Women'] as const).map((g) => {
                    const active = draftFilters.gender === g;
                    return (
                      <button
                        key={g}
                        type="button"
                        onClick={() => setDraftFilters({ ...draftFilters, gender: g })}
                        className={`min-h-[38px] px-4 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#222222] text-white'
                            : 'bg-white border border-[#DDD9D0] text-[#222222]'
                        }`}
                      >
                        {g}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Size */}
              <div className="space-y-2.5">
                <p className="text-sm font-semibold text-[#222222]">Size</p>
                <div className="flex flex-wrap gap-2">
                  {SIZE_OPTIONS.map((sz) => {
                    const active = draftFilters.size === sz;
                    return (
                      <button
                        key={sz}
                        type="button"
                        onClick={() =>
                          setDraftFilters({
                            ...draftFilters,
                            size: active ? null : sz,
                          })
                        }
                        className={`min-h-[38px] px-3.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#222222] text-white'
                            : 'bg-white border border-[#DDD9D0] text-[#222222]'
                        }`}
                      >
                        {sz}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Max price */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <label htmlFor="price-slider" className="text-sm font-semibold text-[#222222]">
                    Maximum price per day: {formatNaira(draftFilters.maxPrice)}
                  </label>
                </div>
                <input
                  id="price-slider"
                  type="range"
                  min={2000}
                  max={15000}
                  step={500}
                  value={draftFilters.maxPrice}
                  onChange={(e) =>
                    setDraftFilters({ ...draftFilters, maxPrice: Number(e.target.value) })
                  }
                  className="w-full accent-[#6A7059] cursor-pointer"
                />
              </div>

              {/* Sort by */}
              <div className="space-y-2.5">
                <p className="text-sm font-semibold text-[#222222]">Sort by</p>
                <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
                  {SORT_OPTIONS.map((opt) => {
                    const active = draftFilters.sortBy === opt;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setDraftFilters({ ...draftFilters, sortBy: opt })}
                        className={`min-h-[38px] px-4 rounded-full text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#222222] text-white'
                            : 'bg-white border border-[#DDD9D0] text-[#222222]'
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="p-6 pt-3 border-t border-[#DDD9D0] space-y-2.5 bg-[#F7F5F0]">
              <button
                type="button"
                onClick={() => {
                  onFiltersChange(draftFilters);
                  setFilterOpen(false);
                }}
                className="w-full min-h-[48px] bg-[#222222] text-white text-sm font-medium rounded-sm hover:bg-[#333333] cursor-pointer"
              >
                Show {previewDraftCount} {previewDraftCount === 1 ? 'outfit' : 'outfits'}
              </button>
              <button
                type="button"
                onClick={() => {
                  const reset: ExploreFilters = {
                    gender: 'All',
                    size: null,
                    maxPrice: 15000,
                    sortBy: 'Recommended',
                  };
                  setDraftFilters(reset);
                  onFiltersChange(reset);
                  setFilterOpen(false);
                }}
                className="w-full min-h-[48px] bg-white border border-[#222222] text-[#222222] text-sm font-medium rounded-sm hover:bg-[#EAE6DC]/40 cursor-pointer"
              >
                Reset all
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
