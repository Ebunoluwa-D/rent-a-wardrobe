/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useState } from 'react';
import {
  ExploreFilters,
  NotificationSettings,
  Outfit,
  OutfitCategory,
  Rental,
  RentalStatus,
  SavedAddress,
  ScreenName,
  SizePreferences,
  UserProfile,
} from './types';
import {
  INITIAL_ADDRESSES,
  INITIAL_NOTIFICATIONS,
  INITIAL_RENTALS,
  INITIAL_SAVED_IDS,
  INITIAL_SIZE_PREFERENCES,
  INITIAL_USER,
  OUTFITS,
} from './data/mockData';
import { BottomNavBar, DesktopHeader, MainTab } from './components/AppShell';
import { OfflineIndicator } from './components/PWAInstallControl';
import {
  CreateAccountScreen,
  ForgotPasswordScreen,
  ResetSentScreen,
  SignInScreen,
  SplashScreen,
  WelcomeScreen,
} from './screens/AuthScreens';
import { HomeScreen } from './screens/HomeScreen';
import { ExploreScreen } from './screens/ExploreScreen';
import { ProductDetailsScreen } from './screens/ProductDetailsScreen';
import {
  BookingConfirmationScreen,
  CheckoutScreen,
  CollectionOrDeliveryScreen,
  RentalDatesScreen,
  SelectedDateRange,
} from './screens/BookingFlowScreens';
import {
  RentalDetailScreen,
  RentalsScreen,
  ReturnConfirmationScreen,
  ReturnProcessScreen,
} from './screens/RentalsScreens';
import { SavedScreen } from './screens/SavedScreen';
import {
  HelpSupportScreen,
  NotificationSettingsScreen,
  PersonalInfoScreen,
  ProfileScreen,
  SavedAddressesScreen,
  SizePreferencesScreen,
} from './screens/ProfileScreens';

const DEFAULT_FILTERS: ExploreFilters = {
  gender: 'All',
  size: null,
  maxPrice: 15000,
  sortBy: 'Recommended',
};

const TAB_SCREENS: MainTab[] = ['home', 'explore', 'rentals', 'saved', 'profile'];

export default function App() {
  const [screen, setScreen] = useState<ScreenName>('splash');
  const [backTarget, setBackTarget] = useState<ScreenName>('home');

  // User & Account State
  const [user, setUser] = useState<UserProfile>(INITIAL_USER);
  const [resetEmail, setResetEmail] = useState<string>(INITIAL_USER.email);
  const [addresses, setAddresses] = useState<SavedAddress[]>(INITIAL_ADDRESSES);
  const [sizePreferences, setSizePreferences] = useState<SizePreferences>(INITIAL_SIZE_PREFERENCES);
  const [notifications, setNotifications] = useState<NotificationSettings>(INITIAL_NOTIFICATIONS);

  // Catalog, Search, Filters & Saved
  const [savedIds, setSavedIds] = useState<string[]>(INITIAL_SAVED_IDS);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [exploreCategory, setExploreCategory] = useState<'All' | OutfitCategory>('All');
  const [exploreFilters, setExploreFilters] = useState<ExploreFilters>(DEFAULT_FILTERS);

  // Booking Flow Draft State
  const [activeOutfit, setActiveOutfit] = useState<Outfit>(OUTFITS[0]);
  const [selectedSize, setSelectedSize] = useState<string>('40');
  const [selectedDates, setSelectedDates] = useState<SelectedDateRange>({
    startMonth: 'Nov',
    startDay: 26,
    endMonth: 'Nov',
    endDay: 28,
    days: 3,
    collectLabel: 'Thu 26 Nov',
    returnLabel: 'Sat 28 Nov, 4:00 pm',
    rangeLabel: 'Thu 26 Nov to Sat 28 Nov',
  });
  const [deliveryMethod, setDeliveryMethod] = useState<'campus' | 'delivery'>('delivery');
  const [deliveryAddress, setDeliveryAddress] = useState<SavedAddress | null>(INITIAL_ADDRESSES[0]);
  const [addressReturnScreen, setAddressReturnScreen] = useState<ScreenName>('profile');

  // Rentals & Confirmation State
  const [rentals, setRentals] = useState<Rental[]>(INITIAL_RENTALS);
  const [rentalsTab, setRentalsTab] = useState<RentalStatus>('Active');
  const [activeRentalId, setActiveRentalId] = useState<string>(INITIAL_RENTALS[0].id);
  const [lastBooking, setLastBooking] = useState<Rental | null>(null);
  const [lastReturnedDeposit, setLastReturnedDeposit] = useState<number>(14250);

  const navigateToTab = useCallback((tab: MainTab) => {
    setScreen(tab);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  const openOutfitDetails = useCallback(
    (outfit: Outfit, fromScreen: ScreenName) => {
      setActiveOutfit(outfit);
      setSelectedSize(outfit.defaultSize);
      setBackTarget(fromScreen);
      setScreen('product-details');
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    },
    []
  );

  const toggleSaveOutfit = useCallback((outfitId: string) => {
    setSavedIds((prev) =>
      prev.includes(outfitId) ? prev.filter((id) => id !== outfitId) : [...prev, outfitId]
    );
  }, []);

  const handleCompleteBooking = () => {
    const rentalFee = selectedDates.days * activeOutfit.pricePerDay;
    const deliveryFee = deliveryMethod === 'delivery' ? 1500 : 0;
    const totalPaid = rentalFee + activeOutfit.deposit + deliveryFee;
    const refNumber = `RW-${Math.floor(4200 + Math.random() * 5700)}`;
    const whereLabel =
      deliveryMethod === 'campus'
        ? 'Student Union Building'
        : deliveryAddress?.label ?? 'Hostel';

    const newRental: Rental = {
      id: `rental-${Date.now()}`,
      reference: refNumber,
      outfitId: activeOutfit.id,
      outfitName: activeOutfit.name,
      visual: activeOutfit.visual,
      size: selectedSize,
      days: selectedDates.days,
      dateRangeLabel: selectedDates.rangeLabel,
      collectDateLabel: selectedDates.collectLabel,
      returnByLabel: selectedDates.returnLabel,
      whereLabel,
      rentalFee,
      deposit: activeOutfit.deposit,
      deliveryFee,
      totalPaid,
      status: 'Upcoming',
      conditionNote: 'Condition record: photographed before collection.',
    };

    setRentals((prev) => [newRental, ...prev]);
    setLastBooking(newRental);
    setActiveRentalId(newRental.id);
    setScreen('booking-confirmation');
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const handleCollectDemo = (rentalId: string) => {
    setRentals((prev) =>
      prev.map((r) =>
        r.id === rentalId
          ? {
              ...r,
              status: 'Active',
              daysLeftLabel: `${r.days} days left`,
              conditionNote:
                'Condition record: photographed before collection, confirmed by you at collection.',
            }
          : r
      )
    );
    setRentalsTab('Active');
  };

  const handleCancelBooking = (rentalId: string) => {
    setRentals((prev) =>
      prev.map((r) =>
        r.id === rentalId
          ? {
              ...r,
              status: 'Cancelled',
              conditionNote: 'Booking cancelled before collection.',
            }
          : r
      )
    );
    setRentalsTab('Cancelled');
    setScreen('rentals');
  };

  const handleConfirmReturn = (rentalId: string, notes: string) => {
    const target = rentals.find((r) => r.id === rentalId);
    const deposit = target?.deposit ?? 14250;
    setLastReturnedDeposit(deposit);

    setRentals((prev) =>
      prev.map((r) =>
        r.id === rentalId
          ? {
              ...r,
              status: 'Completed',
              daysLeftLabel: undefined,
              conditionNote: notes
                ? `Return submitted (${notes}). Clean check pending.`
                : 'Return submitted. Clean check pending.',
            }
          : r
      )
    );
    setScreen('return-confirmation');
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const isTabScreen = (TAB_SCREENS as string[]).includes(screen);
  const activeTab: MainTab | null = isTabScreen ? (screen as MainTab) : null;
  const activeRental = rentals.find((r) => r.id === activeRentalId) ?? rentals[0];

  return (
    <div className="min-h-screen bg-[#F7F5F0] text-[#222222]">
      <OfflineIndicator />
      {isTabScreen && (
        <DesktopHeader
          activeTab={activeTab}
          onNavigateTab={navigateToTab}
          onBrowseSuits={() => {
            setExploreCategory('Suits');
            setSearchQuery('');
            navigateToTab('explore');
          }}
        />
      )}

      {/* Screens 1-7: Auth & Onboarding */}
      {screen === 'splash' && <SplashScreen onContinue={() => setScreen('welcome')} />}

      {screen === 'welcome' && (
        <WelcomeScreen
          onCreateAccount={() => setScreen('create-account')}
          onSignIn={() => setScreen('sign-in')}
        />
      )}

      {screen === 'sign-in' && (
        <SignInScreen
          defaultEmail={user.email}
          onBack={() => setScreen('welcome')}
          onSignInSuccess={(email) => {
            setUser((prev) => ({ ...prev, email }));
            navigateToTab('home');
          }}
          onForgotPassword={() => setScreen('forgot-password')}
          onCreateAccount={() => setScreen('create-account')}
        />
      )}

      {screen === 'create-account' && (
        <CreateAccountScreen
          onBack={() => setScreen('welcome')}
          onAccountCreated={(fullName, email) => {
            setUser((prev) => ({ ...prev, fullName, email }));
            navigateToTab('home');
          }}
          onSignIn={() => setScreen('sign-in')}
        />
      )}

      {screen === 'forgot-password' && (
        <ForgotPasswordScreen
          defaultEmail={user.email}
          onBack={() => setScreen('sign-in')}
          onSendResetLink={(email) => {
            setResetEmail(email);
            setScreen('reset-sent');
          }}
        />
      )}

      {screen === 'reset-sent' && (
        <ResetSentScreen
          email={resetEmail}
          onBack={() => setScreen('forgot-password')}
          onBackToSignIn={() => setScreen('sign-in')}
        />
      )}

      {/* Screen 8: Home */}
      {screen === 'home' && (
        <HomeScreen
          userName={user.fullName}
          outfits={OUTFITS}
          savedIds={savedIds}
          onToggleSave={toggleSaveOutfit}
          onSelectOutfit={(outfit) => openOutfitDetails(outfit, 'home')}
          onSearchSubmit={(query) => {
            setSearchQuery(query);
            setExploreCategory('All');
            navigateToTab('explore');
          }}
          onBrowseCategory={(category) => {
            setExploreCategory(category);
            setSearchQuery('');
            navigateToTab('explore');
          }}
        />
      )}

      {/* Screens 9-12: Explore, Search, Filter & Sort, Empty */}
      {screen === 'explore' && (
        <ExploreScreen
          outfits={OUTFITS}
          savedIds={savedIds}
          searchQuery={searchQuery}
          selectedCategory={exploreCategory}
          filters={exploreFilters}
          onSearchChange={setSearchQuery}
          onCategoryChange={setExploreCategory}
          onFiltersChange={setExploreFilters}
          onResetAll={() => {
            setSearchQuery('');
            setExploreCategory('All');
            setExploreFilters(DEFAULT_FILTERS);
          }}
          onToggleSave={toggleSaveOutfit}
          onSelectOutfit={(outfit) => openOutfitDetails(outfit, 'explore')}
        />
      )}

      {/* Screens 13-14: Product Details & Size Guide */}
      {screen === 'product-details' && (
        <ProductDetailsScreen
          outfit={activeOutfit}
          isSaved={savedIds.includes(activeOutfit.id)}
          sizePreferences={sizePreferences}
          onBack={() => setScreen(backTarget)}
          onToggleSave={toggleSaveOutfit}
          onChooseDates={(size) => {
            setSelectedSize(size);
            setScreen('rental-dates');
            window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
          }}
        />
      )}

      {/* Screen 15: Rental Dates */}
      {screen === 'rental-dates' && (
        <RentalDatesScreen
          outfit={activeOutfit}
          selectedSize={selectedSize}
          onBack={() => setScreen('product-details')}
          onContinue={(range) => {
            setSelectedDates(range);
            setScreen('collection-delivery');
            window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
          }}
        />
      )}

      {/* Screen 16: Collection or Delivery */}
      {screen === 'collection-delivery' && (
        <CollectionOrDeliveryScreen
          addresses={addresses}
          onBack={() => setScreen('rental-dates')}
          onAddAddressLink={() => {
            setAddressReturnScreen('collection-delivery');
            setScreen('saved-addresses');
          }}
          onContinueToCheckout={(method, addr) => {
            setDeliveryMethod(method);
            setDeliveryAddress(addr);
            setScreen('checkout');
            window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
          }}
        />
      )}

      {/* Screen 17: Checkout */}
      {screen === 'checkout' && (
        <CheckoutScreen
          outfit={activeOutfit}
          selectedSize={selectedSize}
          dateRange={selectedDates}
          deliveryMethod={deliveryMethod}
          deliveryAddress={deliveryAddress}
          defaultName={user.fullName}
          onBack={() => setScreen('collection-delivery')}
          onCompletePayment={handleCompleteBooking}
        />
      )}

      {/* Screen 18: Booking Confirmation */}
      {screen === 'booking-confirmation' && lastBooking && (
        <BookingConfirmationScreen
          reference={lastBooking.reference}
          outfitName={lastBooking.outfitName}
          size={lastBooking.size}
          collectDate={lastBooking.collectDateLabel}
          returnBy={lastBooking.returnByLabel}
          where={lastBooking.whereLabel}
          onViewRental={() => {
            setActiveRentalId(lastBooking.id);
            setRentalsTab('Upcoming');
            setScreen('rental-detail');
          }}
          onKeepBrowsing={() => navigateToTab('explore')}
        />
      )}

      {/* Screens 19-22: Rentals */}
      {screen === 'rentals' && (
        <RentalsScreen
          rentals={rentals}
          activeTab={rentalsTab}
          onTabChange={setRentalsTab}
          onSelectRental={(rental) => {
            setActiveRentalId(rental.id);
            setScreen('rental-detail');
            window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
          }}
        />
      )}

      {/* Screens 23-24: Rental Detail */}
      {screen === 'rental-detail' && activeRental && (
        <RentalDetailScreen
          rental={activeRental}
          onBack={() => setScreen('rentals')}
          onStartReturn={() => setScreen('return-process')}
          onCollectDemo={handleCollectDemo}
          onCancelBooking={handleCancelBooking}
        />
      )}

      {/* Screen 25: Return Process */}
      {screen === 'return-process' && activeRental && (
        <ReturnProcessScreen
          rental={activeRental}
          onBack={() => setScreen('rental-detail')}
          onConfirmReturn={handleConfirmReturn}
        />
      )}

      {/* Screen 26: Return Confirmation */}
      {screen === 'return-confirmation' && (
        <ReturnConfirmationScreen
          depositAmount={lastReturnedDeposit}
          onBackToRentals={() => {
            setRentalsTab('Completed');
            navigateToTab('rentals');
          }}
          onFindAnotherOutfit={() => navigateToTab('explore')}
        />
      )}

      {/* Screen 27: Saved */}
      {screen === 'saved' && (
        <SavedScreen
          outfits={OUTFITS}
          savedIds={savedIds}
          onToggleSave={toggleSaveOutfit}
          onSelectOutfit={(outfit) => openOutfitDetails(outfit, 'saved')}
          onExplore={() => navigateToTab('explore')}
        />
      )}

      {/* Screen 28: Profile */}
      {screen === 'profile' && (
        <ProfileScreen
          user={user}
          onNavigate={(target) => {
            if (target === 'saved-addresses') setAddressReturnScreen('profile');
            setScreen(target);
            window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
          }}
          onSignOut={() => setScreen('welcome')}
        />
      )}

      {/* Screen 29: Personal Information */}
      {screen === 'personal-info' && (
        <PersonalInfoScreen
          user={user}
          onBack={() => setScreen('profile')}
          onSave={(updated) => setUser(updated)}
        />
      )}

      {/* Screen 30: Saved Addresses */}
      {screen === 'saved-addresses' && (
        <SavedAddressesScreen
          addresses={addresses}
          onBack={() => setScreen(addressReturnScreen)}
          onAddAddress={(label, street) =>
            setAddresses((prev) => [
              ...prev,
              { id: `addr-${Date.now()}`, label, street },
            ])
          }
          onRemoveAddress={(id) =>
            setAddresses((prev) => prev.filter((a) => a.id !== id))
          }
        />
      )}

      {/* Screen 31: Size Preferences */}
      {screen === 'size-preferences' && (
        <SizePreferencesScreen
          preferences={sizePreferences}
          onBack={() => setScreen('profile')}
          onChange={setSizePreferences}
        />
      )}

      {/* Screen 32: Notification Settings */}
      {screen === 'notification-settings' && (
        <NotificationSettingsScreen
          settings={notifications}
          onBack={() => setScreen('profile')}
          onChange={setNotifications}
        />
      )}

      {/* Screen 33: Help and Support */}
      {screen === 'help-support' && (
        <HelpSupportScreen onBack={() => setScreen('profile')} />
      )}

      {/* Mobile Bottom Nav Bar */}
      {isTabScreen && (
        <BottomNavBar activeScreen={screen} onNavigateTab={navigateToTab} />
      )}
    </div>
  );
}
