import React, { useState } from 'react';
import { ChevronDown, ChevronRight } from 'lucide-react';
import {
  NotificationSettings,
  SavedAddress,
  ScreenName,
  SizePreferences,
  UserProfile,
} from '../types';
import { HELP_FAQS } from '../data/mockData';
import { TopSubBar } from '../components/AppShell';
import { PWAInstallButton } from '../components/PWAInstallControl';

/* Screen 28: Profile */
export const ProfileScreen: React.FC<{
  user: UserProfile;
  onNavigate: (screen: ScreenName) => void;
  onSignOut: () => void;
}> = ({ user, onNavigate, onSignOut }) => {
  const initials = user.fullName
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((n) => n[0].toUpperCase())
    .join('');

  const menuItems: { label: string; screen: ScreenName }[] = [
    { label: 'Personal information', screen: 'personal-info' },
    { label: 'Saved addresses', screen: 'saved-addresses' },
    { label: 'Size preferences', screen: 'size-preferences' },
    { label: 'Notification settings', screen: 'notification-settings' },
    { label: 'Help and support', screen: 'help-support' },
  ];

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 pt-6 pb-24 md:pb-14 space-y-6">
      {/* Header identity */}
      <div className="flex items-center gap-4">
        <div className="w-13 h-13 rounded-full bg-[#EAE6DC] flex items-center justify-center text-sm font-semibold text-[#222222] shrink-0">
          {initials || 'AO'}
        </div>
        <div className="min-w-0">
          <h1 className="font-editorial text-2xl text-[#222222] truncate">{user.fullName}</h1>
          <p className="text-sm text-[#6E6A63] truncate">{user.email}</p>
        </div>
      </div>

      {/* Menu rows */}
      <div className="border-y border-[#DDD9D0] divide-y divide-[#DDD9D0]">
        {menuItems.map((item) => (
          <button
            key={item.screen}
            type="button"
            onClick={() => onNavigate(item.screen)}
            className="w-full min-h-[56px] flex items-center justify-between text-left text-[15px] text-[#222222] hover:bg-[#EAE6DC]/35 px-1 transition-colors cursor-pointer"
          >
            <span>{item.label}</span>
            <ChevronRight className="w-4 h-4 text-[#6E6A63]" />
          </button>
        ))}
      </div>

      <button
        type="button"
        onClick={onSignOut}
        className="w-full min-h-[48px] bg-white border border-[#222222] text-sm font-medium text-[#222222] rounded-sm hover:bg-[#EAE6DC]/40 transition-colors cursor-pointer"
      >
        Sign out
      </button>

      <PWAInstallButton variant="card" />
    </div>
  );
};

/* Screen 29: Personal Information */
export const PersonalInfoScreen: React.FC<{
  user: UserProfile;
  onBack: () => void;
  onSave: (updated: UserProfile) => void;
}> = ({ user, onBack, onSave }) => {
  const [fullName, setFullName] = useState(user.fullName);
  const [email, setEmail] = useState(user.email);
  const [phone, setPhone] = useState(user.phone);
  const [savedToast, setSavedToast] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      fullName: fullName.trim() || user.fullName,
      email: email.trim() || user.email,
      phone: phone.trim() || user.phone,
    });
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 2000);
  };

  return (
    <div className="min-h-screen bg-[#F7F5F0] flex flex-col">
      <TopSubBar title="Personal information" onBack={onBack} />
      <main className="flex-1 max-w-md mx-auto w-full px-5 py-7">
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label htmlFor="pi-name" className="block text-xs text-[#6E6A63] mb-1.5">
              Full name
            </label>
            <input
              id="pi-name"
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full min-h-[48px] px-3.5 bg-white border border-[#DDD9D0] rounded-sm text-sm text-[#222222]"
            />
          </div>
          <div>
            <label htmlFor="pi-email" className="block text-xs text-[#6E6A63] mb-1.5">
              Email
            </label>
            <input
              id="pi-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full min-h-[48px] px-3.5 bg-white border border-[#DDD9D0] rounded-sm text-sm text-[#222222]"
            />
          </div>
          <div>
            <label htmlFor="pi-phone" className="block text-xs text-[#6E6A63] mb-1.5">
              Phone
            </label>
            <input
              id="pi-phone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full min-h-[48px] px-3.5 bg-white border border-[#DDD9D0] rounded-sm text-sm text-[#222222] tabular-nums"
            />
          </div>

          <button
            type="submit"
            className="w-full min-h-[48px] bg-[#222222] text-white text-sm font-medium rounded-sm hover:bg-[#333333] cursor-pointer"
          >
            Save changes
          </button>

          {savedToast && (
            <p className="text-xs text-[#6A7059] font-medium text-center">
              Changes saved.
            </p>
          )}
        </form>
      </main>
    </div>
  );
};

/* Screen 30: Saved Addresses */
export const SavedAddressesScreen: React.FC<{
  addresses: SavedAddress[];
  onBack: () => void;
  onAddAddress: (label: string, street: string) => void;
  onRemoveAddress: (id: string) => void;
}> = ({ addresses, onBack, onAddAddress, onRemoveAddress }) => {
  const [label, setLabel] = useState('');
  const [street, setStreet] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!label.trim() || !street.trim()) {
      setError('Enter both an address name and street address.');
      return;
    }
    setError(null);
    onAddAddress(label.trim(), street.trim());
    setLabel('');
    setStreet('');
  };

  return (
    <div className="min-h-screen bg-[#F7F5F0] flex flex-col">
      <TopSubBar title="Saved addresses" onBack={onBack} />
      <main className="flex-1 max-w-md mx-auto w-full px-5 py-6 space-y-6">
        <div className="divide-y divide-[#DDD9D0] border-b border-[#DDD9D0]">
          {addresses.map((addr) => (
            <div key={addr.id} className="py-3.5 flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-[#222222]">{addr.label}</p>
                <p className="text-xs text-[#6E6A63] mt-0.5">{addr.street}</p>
              </div>
              <button
                type="button"
                onClick={() => onRemoveAddress(addr.id)}
                className="text-xs text-[#222222] underline underline-offset-4 hover:text-[#9F3A32] cursor-pointer min-h-[36px] px-1"
              >
                Remove
              </button>
            </div>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <h2 className="font-sans text-sm font-semibold text-[#222222]">Add an address</h2>

          <div>
            <label htmlFor="addr-name" className="block text-xs text-[#6E6A63] mb-1">
              Name
            </label>
            <input
              id="addr-name"
              type="text"
              value={label}
              onChange={(e) => setLabel(e.target.value)}
              placeholder="Hostel, Home"
              className="w-full min-h-[46px] px-3.5 bg-white border border-[#DDD9D0] rounded-sm text-sm text-[#222222] placeholder:text-[#8A857D]"
            />
          </div>

          <div>
            <label htmlFor="addr-street" className="block text-xs text-[#6E6A63] mb-1">
              Street address
            </label>
            <input
              id="addr-street"
              type="text"
              value={street}
              onChange={(e) => setStreet(e.target.value)}
              placeholder="12 Herbert Macaulay Way, Yaba"
              className="w-full min-h-[46px] px-3.5 bg-white border border-[#DDD9D0] rounded-sm text-sm text-[#222222] placeholder:text-[#8A857D]"
            />
          </div>

          {error && <p className="text-xs text-[#9F3A32]">{error}</p>}

          <button
            type="submit"
            className="w-full min-h-[48px] bg-[#222222] text-white text-sm font-medium rounded-sm hover:bg-[#333333] cursor-pointer"
          >
            Save address
          </button>
        </form>
      </main>
    </div>
  );
};

/* Screen 31: Size Preferences */
export const SizePreferencesScreen: React.FC<{
  preferences: SizePreferences;
  onBack: () => void;
  onChange: (prefs: SizePreferences) => void;
}> = ({ preferences, onBack, onChange }) => {
  const menSuitSizes = ['38', '40', '42', '44', '46'];
  const menShirtSizes = ['S', 'M', 'L', 'XL'];
  const womenSizes = ['UK 8', 'UK 10', 'UK 12', 'UK 14'];

  return (
    <div className="min-h-screen bg-[#F7F5F0] flex flex-col">
      <TopSubBar title="Size preferences" onBack={onBack} />
      <main className="flex-1 max-w-md mx-auto w-full px-5 py-6 space-y-6">
        <p className="text-sm text-[#6E6A63]">We&apos;ll highlight your sizes in the size guide.</p>

        <div className="space-y-2.5">
          <h2 className="font-sans text-sm font-semibold text-[#222222]">Jacket or suit (men)</h2>
          <div className="flex flex-wrap gap-2">
            {menSuitSizes.map((sz) => {
              const active = preferences.jacketSuitMen === sz;
              return (
                <button
                  key={sz}
                  type="button"
                  onClick={() => onChange({ ...preferences, jacketSuitMen: sz })}
                  className={`min-h-[40px] px-4 rounded-full text-xs font-medium cursor-pointer ${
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

        <div className="space-y-2.5">
          <h2 className="font-sans text-sm font-semibold text-[#222222]">Shirt (men)</h2>
          <div className="flex flex-wrap gap-2">
            {menShirtSizes.map((sz) => {
              const active = preferences.shirtMen === sz;
              return (
                <button
                  key={sz}
                  type="button"
                  onClick={() => onChange({ ...preferences, shirtMen: sz })}
                  className={`min-h-[40px] px-4 rounded-full text-xs font-medium cursor-pointer ${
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

        <div className="space-y-2.5">
          <h2 className="font-sans text-sm font-semibold text-[#222222]">
            Dress and blazer (women)
          </h2>
          <div className="flex flex-wrap gap-2">
            {womenSizes.map((sz) => {
              const active = preferences.dressBlazerWomen === sz;
              return (
                <button
                  key={sz}
                  type="button"
                  onClick={() => onChange({ ...preferences, dressBlazerWomen: sz })}
                  className={`min-h-[40px] px-4 rounded-full text-xs font-medium cursor-pointer ${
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
      </main>
    </div>
  );
};

/* Screen 32: Notification Settings */
export const NotificationSettingsScreen: React.FC<{
  settings: NotificationSettings;
  onBack: () => void;
  onChange: (next: NotificationSettings) => void;
}> = ({ settings, onBack, onChange }) => {
  const rows: {
    key: keyof NotificationSettings;
    title: string;
    subtitle: string;
  }[] = [
    {
      key: 'bookingConfirmation',
      title: 'Booking confirmation',
      subtitle: 'When a rental is booked',
    },
    {
      key: 'collectionReminders',
      title: 'Collection reminders',
      subtitle: 'The day before you collect',
    },
    {
      key: 'returnDeadline',
      title: 'Return deadline',
      subtitle: "48 hours and 4 hours before it's due",
    },
    {
      key: 'returnConfirmation',
      title: 'Return confirmation',
      subtitle: 'When we receive your outfit',
    },
  ];

  return (
    <div className="min-h-screen bg-[#F7F5F0] flex flex-col">
      <TopSubBar title="Notifications" onBack={onBack} />
      <main className="flex-1 max-w-md mx-auto w-full px-5 py-4">
        <div className="divide-y divide-[#DDD9D0]">
          {rows.map((row) => {
            const enabled = settings[row.key];
            return (
              <div key={row.key} className="py-4 flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-[#222222]">{row.title}</p>
                  <p className="text-xs text-[#6E6A63] mt-0.5">{row.subtitle}</p>
                </div>

                <button
                  type="button"
                  role="switch"
                  aria-checked={enabled}
                  aria-label={row.title}
                  onClick={() => onChange({ ...settings, [row.key]: !enabled })}
                  className={`w-12 h-7 rounded-full p-1 transition-colors shrink-0 cursor-pointer ${
                    enabled ? 'bg-[#6A7059]' : 'bg-[#CCC7BE]'
                  }`}
                >
                  <span
                    className={`block w-5 h-5 rounded-full bg-white transition-transform ${
                      enabled ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
};

/* Screen 33: Help and Support */
export const HelpSupportScreen: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;
    setSent(true);
    setMessage('');
  };

  return (
    <div className="min-h-screen bg-[#F7F5F0] flex flex-col">
      <TopSubBar title="Help and support" onBack={onBack} />
      <main className="flex-1 max-w-md mx-auto w-full px-5 py-5 space-y-6">
        <div className="divide-y divide-[#DDD9D0] border-b border-[#DDD9D0]">
          {HELP_FAQS.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={faq.q}>
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full min-h-[52px] py-3 flex items-center gap-2 text-left text-sm font-medium text-[#222222] cursor-pointer"
                >
                  {isOpen ? (
                    <ChevronDown className="w-4 h-4 shrink-0" />
                  ) : (
                    <ChevronRight className="w-4 h-4 shrink-0" />
                  )}
                  <span>{faq.q}</span>
                </button>
                {isOpen && (
                  <p className="pb-4 pl-6 text-xs text-[#6E6A63] leading-relaxed">{faq.a}</p>
                )}
              </div>
            );
          })}
        </div>

        <form onSubmit={handleSend} className="space-y-3">
          <h2 className="font-sans text-sm font-semibold text-[#222222]">Contact us</h2>
          <div>
            <label htmlFor="help-msg" className="block text-xs text-[#6E6A63] mb-1.5">
              Message
            </label>
            <textarea
              id="help-msg"
              rows={4}
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                if (sent) setSent(false);
              }}
              placeholder="Ask about sizing, delivery, or your booking..."
              className="w-full p-3.5 bg-white border border-[#DDD9D0] rounded-sm text-sm text-[#222222] placeholder:text-[#8A857D] focus:outline-none focus:border-[#222222]"
            />
          </div>

          <button
            type="submit"
            className="w-full min-h-[48px] bg-[#222222] text-white text-sm font-medium rounded-sm hover:bg-[#333333] cursor-pointer"
          >
            Send message
          </button>

          {sent && (
            <p className="text-xs text-[#6A7059] font-medium text-center">
              Message received. Our campus support team will reply shortly.
            </p>
          )}
        </form>
      </main>
    </div>
  );
};
