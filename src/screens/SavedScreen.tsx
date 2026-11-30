import React from 'react';
import { Outfit } from '../types';
import { OutfitCard } from '../components/AppShell';

/* Screen 27: Saved */
export const SavedScreen: React.FC<{
  outfits: Outfit[];
  savedIds: string[];
  onToggleSave: (id: string) => void;
  onSelectOutfit: (outfit: Outfit) => void;
  onExplore: () => void;
}> = ({ outfits, savedIds, onToggleSave, onSelectOutfit, onExplore }) => {
  const savedOutfits = outfits.filter((o) => savedIds.includes(o.id));

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-5 pb-24 md:pb-14 space-y-5">
      <h1 className="font-editorial text-[28px] sm:text-3xl text-[#222222]">Saved</h1>

      {savedOutfits.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-6 sm:gap-6">
          {savedOutfits.map((outfit) => (
            <OutfitCard
              key={outfit.id}
              outfit={outfit}
              isSaved={true}
              onToggleSave={onToggleSave}
              onSelect={onSelectOutfit}
            />
          ))}
        </div>
      ) : (
        <div className="py-16 text-center max-w-sm mx-auto space-y-3">
          <h2 className="font-editorial text-xl text-[#222222]">No saved outfits yet</h2>
          <p className="text-sm text-[#6E6A63]">
            Tap the heart icon on any outfit to save it for your upcoming interviews.
          </p>
          <div className="pt-2">
            <button
              type="button"
              onClick={onExplore}
              className="min-h-[44px] px-6 bg-[#222222] text-white text-sm font-medium rounded-sm hover:bg-[#333333] cursor-pointer"
            >
              Browse outfits
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
