import React, { useState } from 'react';
import {
  MapPin,
  Navigation,
  ExternalLink,
  Phone,
  MessageCircle,
  CheckCircle2
} from 'lucide-react';
import { Language, SiteConfig } from '../types';
import { Translations } from '../data/translations';

interface LocationContactSectionProps {
  lang: Language;
  t: Translations['location'];
  config: SiteConfig | null;
}

export const LocationContactSection: React.FC<LocationContactSectionProps> = ({
  lang,
  t,
  config
}) => {
  const mapsUrl = config?.location.googleMapsUrl || 'https://maps.app.goo.gl/hghYMiVqQTAzYia16';
  const embedQuery = config?.location.embedQuery || 'Golden+Tulip+Al+Khobar+Hotel+Saudi+Arabia';
  const phone = config?.contact.phone?.trim() || '';
  const whatsapp = config?.contact.whatsapp?.trim() || '';

  const socialEntries = [
    { key: 'instagram', label: 'Instagram', url: config?.social.instagram?.trim() || '' },
    { key: 'facebook', label: 'Facebook', url: config?.social.facebook?.trim() || '' },
    { key: 'tiktok', label: 'TikTok', url: config?.social.tiktok?.trim() || '' },
    { key: 'snapchat', label: 'Snapchat', url: config?.social.snapchat?.trim() || '' }
  ].filter((item) => item.url !== '');

  const [name, setName] = useState('');
  const [phoneInput, setPhoneInput] = useState('');
  const [guests, setGuests] = useState('2');
  const [occasion, setOccasion] = useState(t.occasions[0]);
  const [notes, setNotes] = useState('');
  const [formError, setFormError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedName = name.trim();
    const cleanedPhone = phoneInput.trim();

    if (cleanedName.length < 2 || cleanedPhone.length < 8) {
      setFormError(t.validationError);
      return;
    }

    setFormError('');
    setSubmitted(true);

    if (whatsapp) {
      const msg =
        lang === 'ar'
          ? `مرحباً مطعم ومقهى جازيبو، الاسم: ${cleanedName}، الجوال: ${cleanedPhone}، عدد الضيوف: ${guests}، نوع الجلسة: ${occasion}${notes ? `، ملاحظات: ${notes}` : ''}`
          : `Hello Gazebo Café & Restaurant, Name: ${cleanedName}, Mobile: ${cleanedPhone}, Guests: ${guests}, Visit Type: ${occasion}${notes ? `, Notes: ${notes}` : ''}`;
      const normalizedWa = whatsapp.replace(/[^0-9]/g, '');
      if (normalizedWa) {
        window.open(`https://wa.me/${normalizedWa}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
      }
    }
  };

  return (
    <section id="location" className="py-20 lg:py-28 bg-[#F8F5EE] text-[#111714]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading Block */}
        <div className="max-w-3xl space-y-3 mb-12">
          <p className="text-xs sm:text-sm font-semibold tracking-wider text-[#102C25]">
            {t.kicker}
          </p>
          <h2
            className={`text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#102C25] ${
              lang === 'en' ? 'font-editorial-en' : ''
            }`}
            style={{ textWrap: 'balance' }}
          >
            GAZEBO CAFÉ &amp; RESTAURANT
          </h2>
          <p className="text-base sm:text-lg font-medium text-[#102C25]">
            {t.hotelName}
          </p>
          <p className="text-sm sm:text-base text-[#111714]/80 flex items-center gap-2">
            <MapPin className="w-4 h-4 text-[#C9A66B] shrink-0" aria-hidden="true" />
            <span>{t.address}</span>
          </p>
        </div>

        {/* 2-Column Balanced Grid: Map & Location Actions | Guest Inquiry Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Map & Direct Navigation Column */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-6 bg-[#E8DFD0]/45 rounded-xl border border-[#102C25]/12 p-5 sm:p-6">
            <div className="space-y-4">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-[#102C25]/15 bg-[#102C25]/10">
                <iframe
                  title="Gazebo Café & Restaurant — Golden Tulip Al Khobar Hotel Map"
                  src={`https://www.google.com/maps?q=${embedQuery}&output=embed`}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full border-0"
                />
              </div>

              <p className="text-sm text-[#111714]/80 leading-relaxed">
                {t.description}
              </p>
            </div>

            {/* Action Buttons */}
            <div className="space-y-4 pt-2">
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded-lg bg-[#102C25] text-[#F8F5EE] text-sm font-medium hover:bg-[#102C25]/90 transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#102C25]"
                >
                  <Navigation className="w-4 h-4 text-[#C9A66B]" aria-hidden="true" />
                  <span>{t.getDirections}</span>
                </a>

                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded-lg border border-[#102C25]/25 bg-[#F8F5EE] text-[#102C25] text-sm font-medium hover:border-[#C9A66B] transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#102C25]"
                >
                  <ExternalLink className="w-4 h-4 text-[#C9A66B]" aria-hidden="true" />
                  <span>{t.openInMaps}</span>
                </a>

                {phone !== '' && (
                  <a
                    href={`tel:${phone}`}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded-lg border border-[#102C25]/25 bg-[#F8F5EE] text-[#102C25] text-sm font-medium hover:border-[#C9A66B] transition-colors whitespace-nowrap"
                  >
                    <Phone className="w-4 h-4 text-[#C9A66B]" aria-hidden="true" />
                    <span>{t.callDirect}</span>
                  </a>
                )}

                {whatsapp !== '' && (
                  <a
                    href={`https://wa.me/${whatsapp.replace(/[^0-9]/g, '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded-lg bg-[#C9A66B] text-[#111714] text-sm font-semibold hover:bg-[#d8b87e] transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>{t.whatsappDirect}</span>
                  </a>
                )}
              </div>

              {socialEntries.length > 0 && (
                <div className="pt-3 border-t border-[#102C25]/10 flex flex-wrap items-center gap-4">
                  <span className="text-xs font-medium text-[#102C25]/70">{t.followUs}:</span>
                  {socialEntries.map((s) => (
                    <a
                      key={s.key}
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs sm:text-sm font-medium text-[#102C25] hover:text-[#C9A66B] underline underline-offset-4 transition-colors"
                    >
                      {s.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Guest Contact & Inquiry Form Column */}
          <div
            id="contact"
            className="lg:col-span-5 bg-[#102C25] text-[#F8F5EE] rounded-xl border border-[#C9A66B]/25 p-6 sm:p-8 flex flex-col justify-between"
          >
            <div className="space-y-2 mb-6">
              <h3
                className={`text-xl sm:text-2xl font-semibold text-[#F8F5EE] ${
                  lang === 'en' ? 'font-editorial-en' : ''
                }`}
              >
                {t.inquiryTitle}
              </h3>
              <p className="text-xs sm:text-sm text-[#E8DFD0]/80 leading-relaxed">
                {t.inquirySubtitle}
              </p>
            </div>

            {submitted ? (
              <div className="my-auto py-8 px-5 rounded-xl bg-[#111714]/45 border border-[#C9A66B]/40 text-center space-y-4">
                <CheckCircle2 className="w-10 h-10 text-[#C9A66B] mx-auto" aria-hidden="true" />
                <h4 className="text-lg font-semibold text-[#F8F5EE]">{t.successTitle}</h4>
                <p className="text-sm text-[#E8DFD0]/85 leading-relaxed">{t.successBody}</p>
                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  <a
                    href={mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[42px] rounded-lg bg-[#C9A66B] text-[#111714] text-xs sm:text-sm font-semibold hover:bg-[#d8b87e] transition-colors"
                  >
                    <MapPin className="w-4 h-4" aria-hidden="true" />
                    <span>{t.openInMaps}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setPhoneInput('');
                      setNotes('');
                    }}
                    className="px-4 py-2.5 min-h-[42px] rounded-lg border border-[#F8F5EE]/30 text-xs sm:text-sm text-[#F8F5EE] hover:border-[#C9A66B] cursor-pointer"
                  >
                    {t.sendAnother}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div>
                  <label htmlFor="guest-name" className="block text-xs font-medium text-[#E8DFD0] mb-1.5">
                    {t.nameLabel}
                  </label>
                  <input
                    id="guest-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={t.namePlaceholder}
                    className="w-full min-h-[44px] px-3.5 rounded-lg bg-[#111714]/55 border border-[#C9A66B]/30 text-sm text-[#F8F5EE] placeholder:text-[#E8DFD0]/45 focus:outline-none focus:border-[#C9A66B]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="guest-phone" className="block text-xs font-medium text-[#E8DFD0] mb-1.5">
                      {t.phoneLabel}
                    </label>
                    <input
                      id="guest-phone"
                      type="tel"
                      required
                      dir="ltr"
                      value={phoneInput}
                      onChange={(e) => setPhoneInput(e.target.value)}
                      placeholder={t.phonePlaceholder}
                      className="w-full min-h-[44px] px-3.5 rounded-lg bg-[#111714]/55 border border-[#C9A66B]/30 text-sm text-[#F8F5EE] placeholder:text-[#E8DFD0]/45 focus:outline-none focus:border-[#C9A66B] tabular-nums"
                    />
                  </div>

                  <div>
                    <label htmlFor="guest-count" className="block text-xs font-medium text-[#E8DFD0] mb-1.5">
                      {t.guestsLabel}
                    </label>
                    <select
                      id="guest-count"
                      value={guests}
                      onChange={(e) => setGuests(e.target.value)}
                      className="w-full min-h-[44px] px-3.5 rounded-lg bg-[#111714]/55 border border-[#C9A66B]/30 text-sm text-[#F8F5EE] focus:outline-none focus:border-[#C9A66B] tabular-nums"
                    >
                      {['1', '2', '3', '4', '5', '6', '8+'].map((n) => (
                        <option key={n} value={n} className="bg-[#102C25] text-[#F8F5EE]">
                          {n}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="visit-occasion" className="block text-xs font-medium text-[#E8DFD0] mb-1.5">
                    {t.occasionLabel}
                  </label>
                  <select
                    id="visit-occasion"
                    value={occasion}
                    onChange={(e) => setOccasion(e.target.value)}
                    className="w-full min-h-[44px] px-3.5 rounded-lg bg-[#111714]/55 border border-[#C9A66B]/30 text-sm text-[#F8F5EE] focus:outline-none focus:border-[#C9A66B]"
                  >
                    {t.occasions.map((occ) => (
                      <option key={occ} value={occ} className="bg-[#102C25] text-[#F8F5EE]">
                        {occ}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="guest-notes" className="block text-xs font-medium text-[#E8DFD0] mb-1.5">
                    {t.notesLabel}
                  </label>
                  <textarea
                    id="guest-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder={t.notesPlaceholder}
                    className="w-full p-3.5 rounded-lg bg-[#111714]/55 border border-[#C9A66B]/30 text-sm text-[#F8F5EE] placeholder:text-[#E8DFD0]/45 focus:outline-none focus:border-[#C9A66B]"
                  />
                </div>

                {formError && (
                  <p role="alert" className="text-xs text-[#E8DFD0] bg-[#111714]/70 border border-[#C9A66B]/50 rounded-lg px-3 py-2">
                    {formError}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full min-h-[46px] px-6 py-3 rounded-lg bg-[#C9A66B] text-[#111714] font-semibold text-sm hover:bg-[#d8b87e] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F8F5EE]"
                >
                  {t.submitBtn}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
