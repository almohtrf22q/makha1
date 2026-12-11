import React, { useEffect, useState } from 'react';
import { SiteConfig } from '../types';
import { Translations } from '../data/translations';
import { initializeTracking } from '../utils/analytics';

interface ConsentBannerProps {
  t: Translations['consent'];
  config: SiteConfig | null;
}

const CONSENT_STORAGE_KEY = 'gazebo_tracking_consent';

export const ConsentBanner: React.FC<ConsentBannerProps> = ({ t, config }) => {
  const [visible, setVisible] = useState(false);

  const hasTrackingIds = Boolean(
    config?.analytics?.ga4MeasurementId?.trim() || config?.analytics?.metaPixelId?.trim()
  );

  useEffect(() => {
    const stored = localStorage.getItem(CONSENT_STORAGE_KEY);
    if (stored === 'accepted' && hasTrackingIds) {
      initializeTracking(config?.analytics.ga4MeasurementId, config?.analytics.metaPixelId);
      return;
    }
    if (stored === 'declined' || !hasTrackingIds) {
      return;
    }

    const timer = window.setTimeout(() => {
      setVisible(true);
    }, 10000);

    return () => window.clearTimeout(timer);
  }, [config, hasTrackingIds]);

  if (!visible) return null;

  const handleDecision = (accepted: boolean) => {
    localStorage.setItem(CONSENT_STORAGE_KEY, accepted ? 'accepted' : 'declined');
    setVisible(false);
    if (accepted && hasTrackingIds) {
      initializeTracking(config?.analytics.ga4MeasurementId, config?.analytics.metaPixelId);
    }
  };

  return (
    <aside
      aria-label="Tracking Consent"
      className="fixed bottom-4 inset-x-4 sm:inset-x-auto sm:end-6 sm:max-w-md z-40 bg-[#102C25] text-[#F8F5EE] border border-[#C9A66B]/40 rounded-xl p-4 shadow-lg"
    >
      <p className="text-xs sm:text-sm text-[#E8DFD0] leading-relaxed mb-3">
        {t.message}
      </p>
      <div className="flex items-center justify-end gap-2">
        <button
          type="button"
          onClick={() => handleDecision(false)}
          className="px-3.5 py-2 min-h-[38px] rounded-lg border border-[#F8F5EE]/25 text-xs font-medium text-[#E8DFD0] hover:border-[#C9A66B] cursor-pointer"
        >
          {t.decline}
        </button>
        <button
          type="button"
          onClick={() => handleDecision(true)}
          className="px-4 py-2 min-h-[38px] rounded-lg bg-[#C9A66B] text-[#111714] text-xs font-semibold hover:bg-[#d8b87e] cursor-pointer"
        >
          {t.accept}
        </button>
      </div>
    </aside>
  );
};
