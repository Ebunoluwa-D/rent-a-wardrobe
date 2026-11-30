import React from 'react';
import {
  Calendar,
  ChevronLeft,
  Compass,
  Heart,
  Home,
  User,
} from 'lucide-react';
import { Outfit, ScreenName } from '../types';
import { formatNaira } from '../data/mockData';
import { GarmentIllustration } from './GarmentIllustration';

export type MainTab = 'home' | 'explore' | 'rentals' | 'saved' | 'profile';

interface DesktopHeaderProps {
  activeTab: MainTab | null;
  onNavigateTab: (tab: MainTab) => void;
  onBrowseSuits: () => void;
}

export const DesktopHeader: React.FC<DesktopHeaderProps> = ({
  activeTab,
  onNavigateTab,
  onBrowseSuits,
}) => {
  const links: { id: MainTab; label: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'explore', label: 'Explore' },
    { id: 'rentals', label: 'Rentals' },
    { id: 'saved', label: 'Saved' },
    { id: 'profile', label: 'Profile' },
  ];

  return (
    <header className="hidden md:block sticky top-0 z-30 bg-[#F7F5F0]/95 backdrop-blur-md border-b border-[#DDD9D0]">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-8">
        <button
          type="button"
          onClick={() => onNavigateTab('home')}
          className="font-editorial text-xl font-medium tracking-tight text-[#222222] whitespace-nowrap shrink-0 cursor-pointer"
        >
          Rent a Wardrobe
        </button>

        <nav className="flex items-center gap-7" aria-label="Primary navigation">
          {links.map((link) => {
            const isActive = activeTab === link.id;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => onNavigateTab(link.id)}
                className={`text-sm whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
                  isActive
                    ? 'border-[#222222] text-[#222222] font-semibold'
                    : 'border-transparent text-[#6E6A63] hover:text-[#222222] font-medium'
                }`}
              >
                {link.label}
              </button>
            );
          })}
        </nav>

        <div className="shrink-0">
          <button
            type="button"
            onClick={onBrowseSuits}
            className="px-5 py-2.5 bg-[#222222] text-white text-sm font-medium rounded-sm hover:bg-[#333333] active:scale-[0.99] transition-all whitespace-nowrap shrink-0 cursor-pointer"
          >
            Browse suits
          </button>
        </div>
      </div>
    </header>
  );
};

interface TopSubBarProps {
  title: string;
  onBack: () => void;
  rightElement?: React.ReactNode;
}

export const TopSubBar: React.FC<TopSubBarProps> = ({ title, onBack, rightElement }) => (
  <header className="sticky top-0 z-30 bg-[#F7F5F0]/95 backdrop-blur-md border-b border-[#DDD9D0]">
    <div className="max-w-3xl mx-auto px-2 sm:px-4 h-13 flex items-center justify-between">
      <button
        type="button"
        onClick={onBack}
        aria-label="Go back"
        className="min-w-[44px] min-h-[44px] flex items-center justify-center text-[#222222] hover:bg-[#EAE6DC]/60 rounded-md transition-colors cursor-pointer"
      >
        <ChevronLeft className="w-5 h-5 stroke-[1.75]" />
      </button>
      <span className="text-sm font-semibold text-[#222222] truncate px-2">{title}</span>
      <div className="min-w-[44px] min-h-[44px] flex items-center justify-end">
        {rightElement ?? null}
      </div>
    </div>
  </header>
);

interface BottomNavBarProps {
  activeScreen: ScreenName;
  onNavigateTab: (tab: MainTab) => void;
}

export const BottomNavBar: React.FC<BottomNavBarProps> = ({ activeScreen, onNavigateTab }) => {
  const tabs: { id: MainTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'explore', label: 'Explore', icon: Compass },
    { id: 'rentals', label: 'Rentals', icon: Calendar },
    { id: 'saved', label: 'Saved', icon: Heart },
    { id: 'profile', label: 'Profile', icon: User },
  ];

  return (
    <nav
      aria-label="Mobile navigation"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#FFFFFF]/95 backdrop-blur-md border-t border-[#DDD9D0]"
    >
      <div className="grid grid-cols-5 h-16 max-w-lg mx-auto">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeScreen === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onNavigateTab(tab.id)}
              className={`min-h-[44px] flex flex-col items-center justify-center gap-1 transition-colors cursor-pointer ${
                isActive ? 'text-[#222222]' : 'text-[#6E6A63] hover:text-[#222222]'
              }`}
            >
              <Icon
                className={`w-5 h-5 ${isActive ? 'stroke-[2.2]' : 'stroke-[1.6]'}`}
              />
              <span className={`text-[11px] leading-none ${isActive ? 'font-semibold' : 'font-normal'}`}>
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};

interface OutfitCardProps {
  outfit: Outfit;
  isSaved: boolean;
  onToggleSave: (id: string) => void;
  onSelect: (outfit: Outfit) => void;
  compactWidth?: boolean;
}

export const OutfitCard: React.FC<OutfitCardProps> = ({
  outfit,
  isSaved,
  onToggleSave,
  onSelect,
  compactWidth = false,
}) => {
  return (
    <article
      className={`group flex flex-col ${compactWidth ? 'w-[164px] sm:w-[192px] shrink-0' : 'w-full'}`}
    >
      <div className="relative aspect-[4/4.6] bg-[#EAE6DC] rounded-sm overflow-hidden mb-2.5">
        <button
          type="button"
          onClick={() => onSelect(outfit)}
          className="w-full h-full flex items-center justify-center p-4 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#222222]"
          aria-label={`View ${outfit.name}`}
        >
          <GarmentIllustration
            visual={outfit.visual}
            className="w-full h-full max-h-[168px] transition-transform duration-200 group-hover:scale-[1.03]"
          />
        </button>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleSave(outfit.id);
          }}
          aria-label={isSaved ? `Remove ${outfit.name} from saved` : `Save ${outfit.name}`}
          className="absolute top-1.5 right-1.5 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full hover:bg-black/5 transition-colors cursor-pointer"
        >
          <Heart
            className={`w-4 h-4 transition-colors ${
              isSaved ? 'fill-[#222222] text-[#222222]' : 'text-[#222222] stroke-[1.6]'
            }`}
          />
        </button>
      </div>

      <button
        type="button"
        onClick={() => onSelect(outfit)}
        className="text-left cursor-pointer space-y-0.5"
      >
        <h3 className="text-[13px] sm:text-sm font-semibold text-[#222222] leading-snug line-clamp-2">
          {outfit.name}
        </h3>
        <p className="text-[13px] text-[#222222] tabular-nums">
          <span className="font-semibold">{formatNaira(outfit.pricePerDay)}</span>{' '}
          <span className="text-[#6E6A63]">per day</span>
        </p>
        <p className="text-[12px] text-[#6E6A63] truncate">{outfit.availabilityLabel}</p>
      </button>
    </article>
  );
};
