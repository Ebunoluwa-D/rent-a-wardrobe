import React, { useState } from 'react';
import { Download, Smartphone, X } from 'lucide-react';
import { useOnlineStatus, usePWAInstall } from '../hooks/usePWAInstall';

export const PWAInstallButton: React.FC<{ variant?: 'card' | 'link' }> = ({
  variant = 'card',
}) => {
  const { canPromptNatively, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  const handleClick = async () => {
    if (canPromptNatively) {
      const accepted = await install();
      if (!accepted) {
        setShowGuide(true);
      }
      return;
    }
    setShowGuide(true);
  };

  return (
    <>
      {variant === 'card' ? (
        <div className="bg-[#EAE6DC] rounded-sm p-4 flex items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="text-sm font-semibold text-[#222222]">Use as a phone app</p>
            <p className="text-xs text-[#6E6A63] mt-0.5">
              Install Rent a Wardrobe to your home screen for full-screen access.
            </p>
          </div>
          <button
            type="button"
            onClick={handleClick}
            className="min-h-[44px] px-4 bg-[#222222] text-white text-xs font-medium rounded-sm hover:bg-[#333333] flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Install app</span>
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={handleClick}
          className="inline-flex items-center justify-center gap-1.5 text-xs text-[#6E6A63] hover:text-[#222222] underline underline-offset-4 py-2 cursor-pointer"
        >
          <Smartphone className="w-3.5 h-3.5" />
          <span>Install on your phone</span>
        </button>
      )}

      {showGuide && (
        <div
          className="fixed inset-0 z-50 bg-black/45 backdrop-blur-[1px] flex items-end md:items-center justify-center p-0 md:p-4"
          onClick={() => setShowGuide(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Install on your phone"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-[#F7F5F0] rounded-t-2xl md:rounded-lg p-6 space-y-4"
          >
            <div className="flex items-start justify-between gap-3">
              <h2 className="font-editorial text-2xl text-[#222222]">Install on your phone</h2>
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                aria-label="Close install instructions"
                className="min-w-[44px] min-h-[44px] -mt-2 -mr-2 flex items-center justify-center text-[#6E6A63] hover:text-[#222222] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {isIOS ? (
              <ol className="text-sm text-[#6E6A63] space-y-2.5 list-decimal pl-5 leading-relaxed">
                <li>
                  Open this page in <strong className="text-[#222222]">Safari</strong> on your iPhone.
                </li>
                <li>
                  Tap the <strong className="text-[#222222]">Share</strong> icon at the bottom of your screen.
                </li>
                <li>
                  Scroll down and tap <strong className="text-[#222222]">Add to Home Screen</strong>.
                </li>
              </ol>
            ) : (
              <ol className="text-sm text-[#6E6A63] space-y-2.5 list-decimal pl-5 leading-relaxed">
                <li>
                  Open the shared link in <strong className="text-[#222222]">Chrome</strong> on your Android phone.
                </li>
                <li>
                  Tap the <strong className="text-[#222222]">⋮</strong> menu in the top right corner.
                </li>
                <li>
                  Tap <strong className="text-[#222222]">Install app</strong> or{' '}
                  <strong className="text-[#222222]">Add to Home screen</strong>.
                </li>
              </ol>
            )}

            <button
              type="button"
              onClick={() => setShowGuide(false)}
              className="w-full min-h-[48px] bg-[#222222] text-white text-sm font-medium rounded-sm hover:bg-[#333333] cursor-pointer"
            >
              Got it
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();
  if (isOnline) return null;

  return (
    <div className="bg-[#222222] text-[#F7F5F0] text-xs py-2 px-4 text-center">
      Offline mode — browsing cached outfits
    </div>
  );
};
