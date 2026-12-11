import React, { useRef, useState } from 'react';
import { Play, Pause, Volume2, VolumeX, Maximize2, ExternalLink, MapPin } from 'lucide-react';
import { Language } from '../types';
import { Translations } from '../data/translations';

interface VideoSectionProps {
  lang: Language;
  t: Translations['videos'];
}

interface ReelCardProps {
  src: string;
  poster: string;
  label: string;
  title: string;
  desc: string;
  t: Translations['videos'];
}

const ReelPlayerCard: React.FC<ReelCardProps> = ({ src, poster, label, title, desc, t }) => {
  const vidRef = useRef<HTMLVideoElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);

  const togglePlay = () => {
    const vid = vidRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play();
      setPlaying(true);
    } else {
      vid.pause();
      setPlaying(false);
    }
  };

  const toggleMute = () => {
    const vid = vidRef.current;
    if (!vid) return;
    vid.muted = !vid.muted;
    setMuted(vid.muted);
  };

  const enterFullscreen = () => {
    const el = vidRef.current;
    if (el?.requestFullscreen) {
      el.requestFullscreen();
    }
  };

  return (
    <div className="flex flex-col space-y-3">
      <div className="relative aspect-[9/16] w-full overflow-hidden rounded-xl border border-[#C9A66B]/30 bg-[#102C25]">
        <video
          ref={vidRef}
          playsInline
          preload="metadata"
          poster={poster}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onEnded={() => setPlaying(false)}
          className="w-full h-full object-cover"
        >
          <source src={src} type="video/mp4" />
        </video>

        {!playing && (
          <button
            type="button"
            onClick={togglePlay}
            aria-label={`${t.play}: ${title}`}
            className="absolute inset-0 flex items-center justify-center bg-[#111714]/40 hover:bg-[#111714]/25 transition-colors cursor-pointer"
          >
            <span className="w-14 h-14 rounded-full bg-[#C9A66B] text-[#111714] flex items-center justify-center shadow-lg">
              <Play className="w-6 h-6 fill-current" />
            </span>
          </button>
        )}

        <div className="absolute bottom-0 inset-x-0 p-3 bg-gradient-to-t from-[#111714]/95 to-transparent flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={togglePlay}
              aria-label={playing ? t.pause : t.play}
              className="w-10 h-10 rounded-lg bg-[#102C25]/90 border border-[#C9A66B]/35 text-[#F8F5EE] flex items-center justify-center cursor-pointer"
            >
              {playing ? (
                <Pause className="w-4 h-4 text-[#C9A66B]" />
              ) : (
                <Play className="w-4 h-4 text-[#C9A66B]" />
              )}
            </button>
            <button
              type="button"
              onClick={toggleMute}
              aria-label={muted ? t.unmute : t.mute}
              className="w-10 h-10 rounded-lg bg-[#102C25]/90 border border-[#C9A66B]/35 text-[#F8F5EE] flex items-center justify-center cursor-pointer"
            >
              {muted ? (
                <VolumeX className="w-4 h-4 text-[#C9A66B]" />
              ) : (
                <Volume2 className="w-4 h-4 text-[#C9A66B]" />
              )}
            </button>
          </div>

          <button
            type="button"
            onClick={enterFullscreen}
            aria-label={t.fullscreen}
            className="w-10 h-10 rounded-lg bg-[#111714]/80 border border-[#C9A66B]/35 text-[#F8F5EE] flex items-center justify-center cursor-pointer"
          >
            <Maximize2 className="w-4 h-4 text-[#C9A66B]" />
          </button>
        </div>
      </div>

      <div className="space-y-1">
        <p className="text-xs font-medium text-[#C9A66B]">{label}</p>
        <h3 className="text-base font-semibold text-[#F8F5EE]">{title}</h3>
        <p className="text-xs sm:text-sm text-[#E8DFD0]/75 leading-relaxed">{desc}</p>
      </div>
    </div>
  );
};

export const VideoSection: React.FC<VideoSectionProps> = ({ lang, t }) => {
  const landscapeRef = useRef<HTMLVideoElement | null>(null);
  const [landscapePlaying, setLandscapePlaying] = useState(true);

  const toggleLandscapePlay = () => {
    const vid = landscapeRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play();
      setLandscapePlaying(true);
    } else {
      vid.pause();
      setLandscapePlaying(false);
    }
  };

  const enterFullscreen = (el: HTMLVideoElement | null) => {
    if (el?.requestFullscreen) {
      el.requestFullscreen();
    }
  };

  return (
    <section id="videos" className="py-20 lg:py-28 bg-[#111714] text-[#F8F5EE]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl space-y-3 mb-12">
          <p className="text-xs sm:text-sm font-semibold tracking-wider text-[#C9A66B]">
            {t.kicker}
          </p>
          <h2
            className={`text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#F8F5EE] ${
              lang === 'en' ? 'font-editorial-en' : ''
            }`}
            style={{ textWrap: 'balance' }}
          >
            {t.title}
          </h2>
          <p className="text-sm sm:text-base text-[#E8DFD0]/80 leading-relaxed">
            {t.subtitle}
          </p>
        </div>

        {/* Widescreen Walkthrough + Dual Vertical Reels */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: 16:9 Widescreen Ambient Walkthrough + Google Maps Videos Link */}
          <div className="lg:col-span-6 space-y-5">
            <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-[#C9A66B]/25 bg-[#102C25]">
              <video
                ref={landscapeRef}
                autoPlay
                muted
                loop
                playsInline
                poster="/media/gazebo-lounge-wide.webp"
                onPlay={() => setLandscapePlaying(true)}
                onPause={() => setLandscapePlaying(false)}
                className="w-full h-full object-cover"
              >
                <source src="/media/gazebo-ambient-16x9.mp4" type="video/mp4" />
              </video>

              <div className="absolute bottom-0 inset-x-0 p-4 bg-gradient-to-t from-[#111714]/90 to-transparent flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={toggleLandscapePlay}
                  aria-label={landscapePlaying ? t.pause : t.play}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-lg bg-[#102C25]/90 border border-[#C9A66B]/40 text-xs font-medium text-[#F8F5EE] hover:border-[#C9A66B] cursor-pointer"
                >
                  {landscapePlaying ? (
                    <Pause className="w-3.5 h-3.5 text-[#C9A66B]" />
                  ) : (
                    <Play className="w-3.5 h-3.5 text-[#C9A66B]" />
                  )}
                  <span>{landscapePlaying ? t.pause : t.play}</span>
                </button>

                <button
                  type="button"
                  onClick={() => enterFullscreen(landscapeRef.current)}
                  aria-label={t.fullscreen}
                  className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] rounded-lg bg-[#111714]/80 border border-[#C9A66B]/30 text-xs font-medium text-[#F8F5EE] hover:border-[#C9A66B] cursor-pointer"
                >
                  <Maximize2 className="w-3.5 h-3.5 text-[#C9A66B]" />
                  <span>{t.fullscreen}</span>
                </button>
              </div>
            </div>

            <div className="space-y-1">
              <p className="text-xs font-medium text-[#C9A66B]">{t.landscapeLabel}</p>
              <h3 className="text-lg font-semibold text-[#F8F5EE]">{t.landscapeTitle}</h3>
              <p className="text-sm text-[#E8DFD0]/75 leading-relaxed">{t.landscapeDesc}</p>
            </div>

            {/* Direct Link to Published Gazebo Café Videos on Google Maps */}
            <div className="p-5 rounded-xl bg-[#102C25]/60 border border-[#C9A66B]/25 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <p className="text-xs font-semibold text-[#C9A66B] flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{lang === 'ar' ? 'خرائط قوقل — جازيبو' : 'Google Maps · Gazebo Café'}</span>
                </p>
                <p className="text-sm text-[#F8F5EE]/90">
                  {lang === 'ar'
                    ? 'شاهد المقاطع المنشورة وآخر الإطلالات على صفحة جازيبو الرسمية'
                    : 'Watch more published guest clips and views directly on Google Maps'}
                </p>
              </div>
              <a
                href="https://maps.app.goo.gl/1tew5KDGKHWhoGuVA"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[42px] rounded-lg bg-[#C9A66B] text-[#111714] text-xs sm:text-sm font-semibold hover:bg-[#d8b87e] transition-colors whitespace-nowrap shrink-0"
              >
                <span>{lang === 'ar' ? 'مشاهدة على الخرائط' : 'Open Maps Media'}</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right: Dual 9:16 Vertical Reels (Lounge Tour + Published Evening Lounge Clip) */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <ReelPlayerCard
              src="/media/gazebo-reel-khobar.mp4"
              poster="/media/video-poster.webp"
              label={t.reelLabel}
              title={t.reelTitle}
              desc={t.reelDesc}
              t={t}
            />
            <ReelPlayerCard
              src="/media/gazebo-evening-reel.mp4"
              poster="/media/evening-reel-poster.webp"
              label={lang === 'ar' ? 'فيديو من خرائط Google · 9:16' : 'Google Maps Clip · 9:16'}
              title={lang === 'ar' ? 'الأجواء المسائية في مقهى جازيبو' : 'Evening Lounge Ambiance at Gazebo'}
              desc={
                lang === 'ar'
                  ? 'مقطع حقيقي من خرائط قوقل يعكس إضاءة المساء الدافئة وجلسات الصالة.'
                  : 'Published clip showcasing the warm evening lighting and cozy lounge atmosphere.'
              }
              t={t}
            />
          </div>
        </div>
      </div>
    </section>
  );
};
