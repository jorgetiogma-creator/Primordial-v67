import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'motion/react';
import {
  AvatarKey,
  DecorationId,
  NameplateId,
  PresenceStatus,
  ProfileEffectId,
  ProfileFrameId,
  Server,
} from '../types/discord';
import { STUDIO_BANNERS } from '../data/discordData';

export const VerifiedBadge: React.FC<{ size?: 'sm' | 'md'; className?: string }> = ({
  size = 'sm',
  className = '',
}) => (
  <span
    title="Cuenta verificada"
    aria-label="Cuenta verificada"
    className={`inline-flex items-center justify-center shrink-0 ${className}`}
  >
    <svg
      viewBox="0 0 20 20"
      className={size === 'md' ? 'w-[18px] h-[18px]' : 'w-[15px] h-[15px]'}
      aria-hidden="true"
    >
      <circle cx="10" cy="10" r="9" fill="#1d9bf0" />
      <path
        d="M6.4 10.3L8.8 12.7L13.8 7.5"
        fill="none"
        stroke="#ffffff"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  </span>
);

export const GENERATED_ASSETS = {
  loginBlurpleAvatar: '/assets/avatars/login-blurple.jpg',
  loginGreenAvatar: '/assets/avatars/login-green.jpg',
  loginYellowAvatar: '/assets/avatars/login-yellow.jpg',
  loginRedAvatar: '/assets/avatars/login-red.jpg',
  loginPinkAvatar: '/assets/avatars/login-pink.jpg',
  loginCyanAvatar: '/assets/avatars/login-cyan.jpg',
  madaraAvatar: '/src/assets/images/avatar_black_cat_1795349127144.jpg',
  snufAvatar: '/src/assets/images/avatar_tokyo_car_1795349126950.jpg',
  alexAvatar: '/src/assets/images/avatar_rooftop_dusk_1795349127113.jpg',
  joawasaAvatar: '/src/assets/images/avatar_shiba_portrait_1795349127656.jpg',
  dragonAvatar: '/src/assets/images/avatar_alpine_monolith_1795349126857.jpg',
  coffeeAvatar: '/src/assets/images/avatar_desk_coffee_1795349126809.jpg',
  hoyoverseIcon: '/src/assets/images/server_hoyoverse_1795280758930.jpg',
  reboIcon: '/src/assets/images/server_rebo_1795280759300.jpg',
  narutoThemeKonoha: '/src/assets/images/naruto_theme_konoha_1795517348276.jpg',
  narutoCollabIcon: '/src/assets/images/naruto_collab_app_icon_1795517346173.jpg',
  narutoSharinganMedallions: '/src/assets/images/naruto_sharingan_medallions_1795517348726.jpg',
  narutoRinneganSusanoo: '/src/assets/images/naruto_rinnegan_susanoo_1795517349154.jpg',
  zzzEllenBanner: '/src/assets/images/banner_zzz_ellen_1795280074875.jpg',
  deadpoolBanner: '/src/assets/images/banner_deadpool_duo_1795280758288.jpg',
  dbdBanner: '/src/assets/images/banner_dbd_1795280075129.jpg',
  duneBanner: '/src/assets/images/banner_dune_1795280073636.jpg',
  monopolyBanner: '/src/assets/images/banner_monopoly_city_1795280759244.jpg',
  zenithIcon: '/src/assets/images/server_zenith_icon_1795298975258.jpg',
  zenithBanner: '/src/assets/images/server_zenith_banner_1795298975451.jpg',
  questBadgesBanner: '/src/assets/images/quest_badges_banner_1795298975739.jpg',
  questExterminautsBanner: '/src/assets/images/quest_exterminauts_banner_1795298975841.jpg',
  aldeaRoleplayIcon: '/src/assets/images/game_aldea_roleplay_1795298975176.jpg',
  boostPerksShowcase: '/src/assets/images/boost_perks_showcase_1795298974887.jpg',
  shopHeroAtelier: STUDIO_BANNERS.atelier,
  shopKintsugiGold: STUDIO_BANNERS.kintsugi,
  shopEclipseIndigo: STUDIO_BANNERS.eclipse,
  shopCrimsonRonin: STUDIO_BANNERS.carmesi,
  shopSakuraSumi: STUDIO_BANNERS.sakura,
  shopChronosPrism: STUDIO_BANNERS.chronos,
};

export const SafeImage: React.FC<{
  src: string;
  alt: string;
  className?: string;
  style?: React.CSSProperties;
  fallbackGradient?: string;
  fallbackLabel?: string;
}> = ({
  src,
  alt,
  className = 'w-full h-full object-cover',
  style,
  fallbackGradient = 'from-indigo-950 via-slate-900 to-zinc-950',
  fallbackLabel,
}) => {
  const [errored, setErrored] = useState(false);

  if (errored || !src) {
    return (
      <div
        className={`w-full h-full bg-gradient-to-br ${fallbackGradient} flex items-center justify-center ${className}`}
        style={style}
      >
        {fallbackLabel && (
          <span className="font-display font-bold text-white/80 text-xs">{fallbackLabel}</span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setErrored(true)}
      className={className}
      style={style}
    />
  );
};

export const PrimordialAppIcon: React.FC<{ className?: string }> = ({
  className = 'w-16 h-16 rounded-2xl',
}) => (
  <div
    className={`relative overflow-hidden select-none bg-gradient-to-br from-[#f5edff] via-[#e4d4ff] to-[#cbb5fd] ring-1 ring-inset ring-white/30 shadow-[0_6px_20px_-4px_rgba(139,92,246,0.45)] ${className}`}
  >
    <SafeImage
      src="/icon-512.png?v=5"
      alt="Primordial"
      fallbackGradient="from-[#f5edff] via-[#e4d4ff] to-[#cbb5fd]"
      fallbackLabel="P"
      className="w-full h-full object-cover"
    />
  </div>
);

export const CollectorAvatarCore: React.FC<{
  variant: string;
  accentColor?: string;
  fallbackArtUrl?: string | null;
}> = ({ variant, accentColor, fallbackArtUrl }) => {
  /* Atelier Luxury Studio Medallions */
  if (variant === 'kintsugi') {
    const gold = accentColor || '#fbbf24';
    return (
      <svg viewBox="0 0 100 100" className="w-full h-full">
        <defs>
          <radialGradient id="kintsugi-core" cx="44%" cy="40%" r="58%">
            <stop offset="0%" stopColor="#26211c" />
            <stop offset="65%" stopColor="#12100e" />
            <stop offset="100%" stopColor="#070605" />
          </radialGradient>
        </defs>
        <rect width="100" height="100" fill="url(#kintsugi-core)" />
        <path d="M18 76 Q42 54 50 48 T84 22" fill="none" stroke={gold} strokeWidth="2.6" strokeLinecap="round" />
        <path d="M28 24 Q48 40 50 48 T74 78" fill="none" stroke="#fef08a" strokeWidth="1.6" strokeLinecap="round" opacity="0.85" />
        <circle cx="50" cy="48" r="14" fill="none" stroke={gold} strokeWidth="1.8" opacity="0.7" />
        <polygon points="50,37 58,48 50,59 42,48" fill={gold} opacity="0.92" />
      </svg>
    );
  }

  if (variant === 'eclipse') {
    const indigo = accentColor || '#818cf8';
    return (
      <svg viewBox="0 0 100 100" className="w-full h-full">
        <defs>
          <radialGradient id="eclipse-core" cx="50%" cy="50%" r="55%">
            <stop offset="0%" stopColor="#c7d2fe" />
            <stop offset="45%" stopColor={indigo} />
            <stop offset="100%" stopColor="#070914" />
          </radialGradient>
        </defs>
        <rect width="100" height="100" fill="#070914" />
        <circle cx="50" cy="50" r="30" fill="url(#eclipse-core)" opacity="0.45" />
        <circle cx="50" cy="50" r="24" fill="none" stroke="#e0e7ff" strokeWidth="1.8" opacity="0.9" />
        <circle cx="54" cy="50" r="19" fill="#070914" />
        <circle cx="30" cy="30" r="1.8" fill="#ffffff" />
        <circle cx="72" cy="70" r="1.4" fill="#c7d2fe" />
      </svg>
    );
  }

  if (variant === 'sakura') {
    const rose = accentColor || '#f472b6';
    return (
      <svg viewBox="0 0 100 100" className="w-full h-full">
        <rect width="100" height="100" fill="#120d14" />
        <circle cx="50" cy="50" r="30" fill="none" stroke="#fbcfe8" strokeWidth="1.2" opacity="0.4" />
        {[0, 72, 144, 216, 288].map((rot) => (
          <path
            key={rot}
            d="M50 48 C44 35 44 24 50 20 C56 24 56 35 50 48 Z"
            fill={rose}
            opacity="0.9"
            transform={`rotate(${rot} 50 50)`}
          />
        ))}
        <circle cx="50" cy="50" r="5" fill="#fef08a" />
      </svg>
    );
  }

  if (variant === 'chronos') {
    const cyan = accentColor || '#38bdf8';
    return (
      <svg viewBox="0 0 100 100" className="w-full h-full">
        <rect width="100" height="100" fill="#090d12" />
        <polygon points="50,18 82,50 50,82 18,50" fill="none" stroke="#bae6fd" strokeWidth="2" />
        <polygon points="50,28 72,50 50,72 28,50" fill="none" stroke={cyan} strokeWidth="1.8" />
        <circle cx="50" cy="50" r="7" fill={cyan} />
      </svg>
    );
  }

  if (variant === 'carmesi' || variant === 'studio-carmesi') {
    const ruby = accentColor || '#ef4444';
    return (
      <svg viewBox="0 0 100 100" className="w-full h-full">
        <rect width="100" height="100" fill="#140709" />
        <path d="M22 76 L78 22" stroke={ruby} strokeWidth="3.2" strokeLinecap="round" />
        <path d="M28 82 L84 28" stroke="#fecaca" strokeWidth="1.2" strokeLinecap="round" opacity="0.65" />
        <polygon points="50,24 68,50 50,76 32,50" fill="none" stroke={ruby} strokeWidth="2" />
      </svg>
    );
  }

  if (variant === 'studio-oled') {
    const tone = accentColor || '#f4f4f5';
    return (
      <svg viewBox="0 0 100 100" className="w-full h-full">
        <rect width="100" height="100" fill="#070709" />
        <circle cx="50" cy="50" r="24" fill="none" stroke={tone} strokeWidth="2" opacity="0.9" />
        <circle cx="50" cy="50" r="6" fill={tone} />
      </svg>
    );
  }

  if (variant === 'studio-dusk') {
    const tone = accentColor || '#818cf8';
    return (
      <svg viewBox="0 0 100 100" className="w-full h-full">
        <defs>
          <linearGradient id="std-dusk" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#312e81" />
            <stop offset="100%" stopColor="#090a12" />
          </linearGradient>
        </defs>
        <rect width="100" height="100" fill="url(#std-dusk)" />
        <circle cx="50" cy="50" r="22" fill="none" stroke={tone} strokeWidth="2" />
        <circle cx="50" cy="50" r="8" fill="#c7d2fe" opacity="0.9" />
      </svg>
    );
  }

  if (variant === 'studio-titanio' || variant === 'studio-platino') {
    const tone = accentColor || '#e2e8f0';
    return (
      <svg viewBox="0 0 100 100" className="w-full h-full">
        <defs>
          <linearGradient id="std-plat" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#334155" />
            <stop offset="100%" stopColor="#090b10" />
          </linearGradient>
        </defs>
        <rect width="100" height="100" fill="url(#std-plat)" />
        <rect x="28" y="28" width="44" height="44" rx="12" fill="none" stroke={tone} strokeWidth="2" opacity="0.85" />
        <circle cx="50" cy="50" r="6" fill={tone} />
      </svg>
    );
  }

  if (variant === 'studio-zafiro') {
    const tone = accentColor || '#38bdf8';
    return (
      <svg viewBox="0 0 100 100" className="w-full h-full">
        <defs>
          <linearGradient id="std-zaf" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0c2a4d" />
            <stop offset="100%" stopColor="#050b14" />
          </linearGradient>
        </defs>
        <rect width="100" height="100" fill="url(#std-zaf)" />
        <polygon points="50,24 72,50 50,76 28,50" fill="none" stroke={tone} strokeWidth="2" />
        <circle cx="50" cy="50" r="6" fill="#bae6fd" />
      </svg>
    );
  }

  if (variant === 'studio-esmeralda') {
    const tone = accentColor || '#34d399';
    return (
      <svg viewBox="0 0 100 100" className="w-full h-full">
        <defs>
          <linearGradient id="std-esm" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#062c22" />
            <stop offset="100%" stopColor="#040c09" />
          </linearGradient>
        </defs>
        <rect width="100" height="100" fill="url(#std-esm)" />
        <rect x="31" y="31" width="38" height="38" rx="8" transform="rotate(45 50 50)" fill="none" stroke={tone} strokeWidth="2" />
        <circle cx="50" cy="50" r="6" fill="#a7f3d0" />
      </svg>
    );
  }

  if (variant === 'studio-arena') {
    const tone = accentColor || '#fbbf24';
    return (
      <svg viewBox="0 0 100 100" className="w-full h-full">
        <defs>
          <linearGradient id="std-arn" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#2e2318" />
            <stop offset="100%" stopColor="#120e0b" />
          </linearGradient>
        </defs>
        <rect width="100" height="100" fill="url(#std-arn)" />
        <circle cx="50" cy="50" r="24" fill="none" stroke={tone} strokeWidth="2" opacity="0.85" />
        <circle cx="50" cy="50" r="7" fill="#fde68a" />
      </svg>
    );
  }

  /* Rich Illustration Crop inside Collector Medallion */
  if (fallbackArtUrl) {
    return (
      <SafeImage
        src={fallbackArtUrl}
        alt=""
        className="w-full h-full object-cover object-center"
      />
    );
  }

  return (
    <div className="w-full h-full bg-gradient-to-br from-[#2b2d3a] via-[#1c1e28] to-[#0f1016] flex items-center justify-center">
      <DiscordLogo className="w-7 h-7 text-white/80" />
    </div>
  );
};

export const DiscordLogo: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 127.14 96.36" fill="currentColor" className={className} aria-hidden="true">
    <path d="M107.7,8.07A105.15,105.15,0,0,0,81.47,0a72.06,72.06,0,0,0-3.36,6.83A97.68,97.68,0,0,0,49,6.83,72.37,72.37,0,0,0,45.64,0,105.89,105.89,0,0,0,19.39,8.09C2.79,32.65-1.71,56.6.54,80.21h0A105.73,105.73,0,0,0,32.71,96.36,77.7,77.7,0,0,0,39.6,85.25a68.42,68.42,0,0,1-10.85-5.18c.91-.66,1.8-1.34,2.66-2a75.57,75.57,0,0,0,64.32,0c.87.71,1.76,1.39,2.66,2a68.68,68.68,0,0,1-10.87,5.19,77,77,0,0,0,6.89,11.1A105.25,105.25,0,0,0,126.6,80.22h0C129.24,52.84,122.09,29.11,107.7,8.07ZM42.45,65.69C36.18,65.69,31,60,31,53s5-12.74,11.43-12.74S54,46,53.89,53,48.84,65.69,42.45,65.69Zm42.24,0C78.41,65.69,73.25,60,73.25,53s5-12.74,11.44-12.74S96.23,46,96.12,53,91.08,65.69,84.69,65.69Z" />
  </svg>
);

export const NitroWheelIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    {/* Speed wing bars cleanly merged to the wheel without overlapping the hollow center */}
    <path d="M3.2 5.2h9.2v2.4H4.6a1.2 1.2 0 0 1-1.4-2.4ZM1.8 9.2h6.8v2.2H3a1.1 1.1 0 0 1-1.2-2.2ZM4.4 13h3.9v2H5.4a1 1 0 0 1-1-2Z" />
    {/* Precision hollow wheel + center hub */}
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M14.2 5a7 7 0 1 0 0 14 7 7 0 0 0 0-14Zm0 3.2a3.8 3.8 0 1 0 0 7.6 3.8 3.8 0 0 0 0-7.6Z"
    />
    <circle cx="14.2" cy="12" r="1.95" />
  </svg>
);

export const OrbsCrystalIcon: React.FC<{ className?: string; colored?: boolean }> = ({
  className = 'w-5 h-5',
  colored = false,
}) =>
  colored ? (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="orbGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#60a5fa" />
          <stop offset="50%" stopColor="#818cf8" />
          <stop offset="100%" stopColor="#c084fc" />
        </linearGradient>
      </defs>
      <circle cx="24" cy="24" r="20" fill="#18181f" stroke="url(#orbGrad)" strokeWidth="2.5" />
      <polygon points="24,8 37,16 37,32 24,40 11,32 11,16" fill="url(#orbGrad)" opacity="0.9" />
      <path d="M24 14 L27 21 L34 24 L27 27 L24 34 L21 27 L14 24 L21 21 Z" fill="#ffffff" />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2L3.5 7v10L12 22l8.5-5V7L12 2zm0 4.2l1.6 4.2L17.8 12l-4.2 1.6L12 17.8l-1.6-4.2L6.2 12l4.2-1.6L12 6.2z" />
    </svg>
  );

export const LaurelQuestIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    {/* Symmetrical Left Wreath Branch */}
    <path d="M11.1 19.3C7.1 18.8 4.4 15.6 4.4 11.4c0-2.5.9-4.7 2.5-6.4.4-.4 1-.3 1.2.2.3.9-.1 2-.9 2.6-.9.7-1.4 1.9-1.4 3.4 0 3.3 2.2 5.9 5.5 6.4.4.1.7.5.6.9-.1.5-.4.9-.8.8Z" />
    <path d="M7.1 8.4c-1.5-.1-2.8-1-3.2-2.3-.1-.4.2-.8.6-.7 1.3.2 2.4 1.2 2.9 2.5.1.3-.1.6-.3.5Z" />
    <path d="M5.6 12.1c-1.5.2-2.9-.5-3.6-1.8-.2-.4.1-.8.5-.8 1.3 0 2.5.8 3.3 2 .2.3 0 .6-.2.6Z" />
    <path d="M6.4 15.6c-1.4.6-3 .3-4-.8-.3-.3-.1-.8.3-.9 1.3-.3 2.7.2 3.8 1.2.2.2.1.4-.1.5Z" />
    <path d="M8.9 18.2c-1.1 1-2.7 1.2-4 .5-.4-.2-.3-.7.1-.9 1.2-.6 2.6-.5 3.8.1.3.1.3.3.1.3Z" />

    {/* Symmetrical Right Wreath Branch (mirrored around x = 12) */}
    <path d="M12.9 19.3c4-.5 6.7-3.7 6.7-7.9 0-2.5-.9-4.7-2.5-6.4-.4-.4-1-.3-1.2.2-.3.9.1 2 .9 2.6.9.7 1.4 1.9 1.4 3.4 0 3.3-2.2 5.9-5.5 6.4-.4.1-.7.5-.6.9.1.5.4.9.8.8Z" />
    <path d="M16.9 8.4c1.5-.1 2.8-1 3.2-2.3.1-.4-.2-.8-.6-.7-1.3.2-2.4 1.2-2.9 2.5-.1.3.1.6.3.5Z" />
    <path d="M18.4 12.1c1.5.2 2.9-.5 3.6-1.8.2-.4-.1-.8-.5-.8-1.3 0-2.5.8-3.3 2-.2.3 0 .6.2.6Z" />
    <path d="M17.6 15.6c1.4.6 3 .3 4-.8.3-.3.1-.8-.3-.9-1.3-.3-2.7.2-3.8 1.2-.2.2-.1.4.1.5Z" />
    <path d="M15.1 18.2c1.1 1 2.7 1.2 4 .5.4-.2.3-.7-.1-.9-1.2-.6-2.6-.5-3.8.1-.3.1-.3.3-.1.3Z" />

    {/* Clean Joined Stem Base */}
    <path d="M9.4 20.1c1.7.7 3.5.7 5.2 0a.75.75 0 0 0-.56-1.39c-1.34.54-2.74.54-4.08 0a.75.75 0 0 0-.56 1.39Z" />
  </svg>
);

export const FilledStoreIcon: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    {/* Symmetrical 4-Scallop Storefront Awning (centered at x=12, width 18: 3..21) */}
    <path d="M5.2 3.6h13.6Q20.1 3.6 20.4 4.8L21 8.8a2.25 2.25 0 0 1-4.5 0 2.25 2.25 0 0 1-4.5 0 2.25 2.25 0 0 1-4.5 0 2.25 2.25 0 0 1-4.5 0l.6-4Q3.9 3.6 5.2 3.6Z" />
    {/* Symmetrical Store Facade with Clean Arched Doorway Cutout */}
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M4.5 12.2h15v6.3a2 2 0 0 1-2 2h-11a2 2 0 0 1-2-2v-6.3Zm5.3 8.3v-4.2a2.2 2.2 0 0 1 4.4 0v4.2H9.8Z"
    />
  </svg>
);

export const FilledSettingsIcon: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M10.56 2.35a1.5 1.5 0 0 1 2.88 0l.4 1.48c.5.14.98.34 1.43.59l1.33-.76a1.5 1.5 0 0 1 2.04.56l1.44 2.5a1.5 1.5 0 0 1-.55 2.04l-1.3.76c.07.5.07 1.02 0 1.52l1.3.76a1.5 1.5 0 0 1 .55 2.04l-1.44 2.5a1.5 1.5 0 0 1-2.04.56l-1.33-.76c-.45.25-.93.45-1.43.59l-.4 1.48a1.5 1.5 0 0 1-2.88 0l-.4-1.48a6.8 6.8 0 0 1-1.43-.59l-1.33.76a1.5 1.5 0 0 1-2.04-.56l-1.44-2.5a1.5 1.5 0 0 1 .55-2.04l1.3-.76a6.7 6.7 0 0 1 0-1.52l-1.3-.76a1.5 1.5 0 0 1-.55-2.04l1.44-2.5a1.5 1.5 0 0 1 2.04-.56l1.33.76c.45-.25.93-.45 1.43-.59l.4-1.48ZM12 8.75a3.25 3.25 0 1 0 0 6.5 3.25 3.25 0 0 0 0-6.5Z"
    />
  </svg>
);

export const StatusIndicator: React.FC<{
  status: PresenceStatus;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  borderColor?: string;
}> = ({ status, size = 'sm', borderColor = 'var(--dc-bg-sidebar)' }) => {
  const dim =
    size === 'xs'
      ? 'w-3 h-3 border-[2.5px] border-solid'
      : size === 'sm'
      ? 'w-3.5 h-3.5 border-[2.5px] border-solid'
      : size === 'md'
      ? 'w-[18px] h-[18px] border-[3.5px] border-solid'
      : 'w-5 h-5 border-[4px] border-solid';

  if (status === 'online') {
    return (
      <span
        style={{ borderColor }}
        className={`${dim} rounded-full bg-[#23a55a] inline-block shrink-0`}
        title="En línea"
      />
    );
  }
  if (status === 'dnd') {
    return (
      <span
        style={{ borderColor }}
        className={`${dim} rounded-full bg-[#da373c] inline-flex items-center justify-center shrink-0`}
        title="No molestar"
      >
        <span className="w-[55%] h-[2px] bg-white rounded-full" />
      </span>
    );
  }
  if (status === 'idle') {
    return (
      <span
        style={{ borderColor }}
        className={`${dim} rounded-full bg-[#f0b232] inline-flex items-center justify-center shrink-0 relative`}
        title="Ausente"
      >
        <span
          style={{ backgroundColor: borderColor }}
          className="w-[45%] h-[45%] rounded-full absolute -top-[1px] -left-[1px]"
        />
      </span>
    );
  }
  return (
    <span
      style={{ borderColor }}
      className={`${dim} rounded-full bg-[#80848e] inline-flex items-center justify-center shrink-0`}
      title="Desconectado"
    >
      <span style={{ backgroundColor: borderColor }} className="w-[46%] h-[46%] rounded-full" />
    </span>
  );
};

export const AvatarArtwork: React.FC<{ avatar: AvatarKey; className?: string }> = ({
  avatar,
  className = 'w-full h-full',
}) => {
  switch (avatar) {
    case 'madara':
      return (
        <img
          src={GENERATED_ASSETS.madaraAvatar}
          alt="Avatar Gato Noir"
          referrerPolicy="no-referrer"
          className={`${className} object-cover`}
        />
      );
    case 'snuf':
      return (
        <img
          src={GENERATED_ASSETS.snufAvatar}
          alt="Avatar Tokyo Night"
          referrerPolicy="no-referrer"
          className={`${className} object-cover`}
        />
      );
    case 'alex':
      return (
        <img
          src={GENERATED_ASSETS.alexAvatar}
          alt="Avatar Atardecer"
          referrerPolicy="no-referrer"
          className={`${className} object-cover`}
        />
      );
    case 'joawasa':
      return (
        <img
          src={GENERATED_ASSETS.joawasaAvatar}
          alt="Avatar Shiba Inu"
          referrerPolicy="no-referrer"
          className={`${className} object-cover`}
        />
      );
    case 'dragon':
      return (
        <img
          src={GENERATED_ASSETS.dragonAvatar}
          alt="Avatar Cumbre B&N"
          referrerPolicy="no-referrer"
          className={`${className} object-cover scale-110`}
        />
      );
    case 'coffee':
    case 'phibi':
      return (
        <img
          src={GENERATED_ASSETS.coffeeAvatar}
          alt="Avatar Café y Vinilo"
          referrerPolicy="no-referrer"
          className={`${className} object-cover`}
        />
      );
    case 'locke':
      return (
        <svg viewBox="0 0 100 100" className={className}>
          <defs>
            <linearGradient id="lockeClean" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#6366f1" />
              <stop offset="100%" stopColor="#312e81" />
            </linearGradient>
          </defs>
          <rect width="100" height="100" fill="url(#lockeClean)" />
          <circle cx="50" cy="50" r="30" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="2" />
          <text
            x="50"
            y="59"
            textAnchor="middle"
            fill="#ffffff"
            fontSize="30"
            fontWeight="800"
            fontFamily="sans-serif"
            letterSpacing="-1"
          >
            LK
          </text>
        </svg>
      );
    case 'bumper':
    case 'yourbot':
      return (
        <svg viewBox="0 0 100 100" className={className}>
          <defs>
            <linearGradient id={`botClean-${avatar}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor={avatar === 'bumper' ? '#2563eb' : '#4f46e5'} />
              <stop offset="100%" stopColor="#0f172a" />
            </linearGradient>
          </defs>
          <rect width="100" height="100" fill={`url(#botClean-${avatar})`} />
          <rect x="26" y="32" width="48" height="36" rx="12" fill="rgba(255,255,255,0.14)" stroke="rgba(255,255,255,0.3)" strokeWidth="2" />
          <circle cx="41" cy="50" r="4.5" fill="#e0f2fe" />
          <circle cx="59" cy="50" r="4.5" fill="#e0f2fe" />
        </svg>
      );
    case 'discrofy':
      return (
        <svg viewBox="0 0 100 100" className={className}>
          <defs>
            <linearGradient id="discrofyGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#2c2f36" />
              <stop offset="100%" stopColor="#16171b" />
            </linearGradient>
          </defs>
          <rect width="100" height="100" fill="url(#discrofyGrad)" />
          <circle cx="50" cy="50" r="36" fill="#23252b" stroke="#3f424b" strokeWidth="2" />
          <text
            x="50"
            y="55"
            textAnchor="middle"
            fill="#e4e4e7"
            fontSize="14.5"
            fontWeight="800"
            fontFamily="sans-serif"
          >
            Discrofy
          </text>
        </svg>
      );
    case 'dev':
      return (
        <svg viewBox="0 0 100 100" className={className}>
          <defs>
            <linearGradient id="devGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="100%" stopColor="#1d4ed8" />
            </linearGradient>
          </defs>
          <rect width="100" height="100" fill="url(#devGrad)" />
          <g transform="translate(22, 27) scale(0.44)" fill="#ffffff">
            <path d="M107.7,8.07A105.15,105.15,0,0,0,81.47,0a72.06,72.06,0,0,0-3.36,6.83A97.68,97.68,0,0,0,49,6.83,72.37,72.37,0,0,0,45.64,0,105.89,105.89,0,0,0,19.39,8.09C2.79,32.65-1.71,56.6.54,80.21h0A105.73,105.73,0,0,0,32.71,96.36,77.7,77.7,0,0,0,39.6,85.25a68.42,68.42,0,0,1-10.85-5.18c.91-.66,1.8-1.34,2.66-2a75.57,75.57,0,0,0,64.32,0c.87.71,1.76,1.39,2.66,2a68.68,68.68,0,0,1-10.87,5.19,77,77,0,0,0,6.89,11.1A105.25,105.25,0,0,0,126.6,80.22h0C129.24,52.84,122.09,29.11,107.7,8.07ZM42.45,65.69C36.18,65.69,31,60,31,53s5-12.74,11.43-12.74S54,46,53.89,53,48.84,65.69,42.45,65.69Zm42.24,0C78.41,65.69,73.25,60,73.25,53s5-12.74,11.44-12.74S96.23,46,96.12,53,91.08,65.69,84.69,65.69Z" />
          </g>
        </svg>
      );
    case 'welcomer':
      return (
        <svg viewBox="0 0 100 100" className={className}>
          <defs>
            <linearGradient id="welcGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#10b981" />
              <stop offset="100%" stopColor="#047857" />
            </linearGradient>
          </defs>
          <rect width="100" height="100" fill="url(#welcGrad)" />
          <text
            x="50"
            y="59"
            textAnchor="middle"
            fill="#ffffff"
            fontSize="30"
            fontWeight="800"
            fontFamily="sans-serif"
          >
            W
          </text>
        </svg>
      );
    case 'carioca':
      return (
        <svg viewBox="0 0 100 100" className={className}>
          <defs>
            <linearGradient id="cariocaClean" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ec4899" />
              <stop offset="100%" stopColor="#831843" />
            </linearGradient>
          </defs>
          <rect width="100" height="100" fill="url(#cariocaClean)" />
          <text
            x="50"
            y="59"
            textAnchor="middle"
            fill="#ffffff"
            fontSize="30"
            fontWeight="800"
            fontFamily="sans-serif"
          >
            CR
          </text>
        </svg>
      );
    case 'primordial-bot':
      return (
        <div className={`${className} relative flex items-center justify-center rounded-full overflow-hidden bg-gradient-to-br from-[#f5edff] via-[#e4d4ff] to-[#cbb5fd] p-[2px]`}>
          <PrimordialAppIcon className="w-full h-full rounded-full shadow-none ring-0" />
        </div>
      );
    case 'jorge':
      return (
        <svg viewBox="0 0 100 100" className={className}>
          <defs>
            <linearGradient id="jorgeClean" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#e11d48" />
              <stop offset="100%" stopColor="#881337" />
            </linearGradient>
          </defs>
          <rect width="100" height="100" fill="url(#jorgeClean)" />
          <text
            x="50"
            y="59"
            textAnchor="middle"
            fill="#ffffff"
            fontSize="30"
            fontWeight="800"
            fontFamily="sans-serif"
          >
            JG
          </text>
        </svg>
      );
    case 'discord-blurple':
    case 'discord-green':
    case 'discord-yellow':
    case 'discord-red':
    case 'discord-pink':
    case 'discord-cyan': {
      const photoMap: Record<string, { src: string; alt: string }> = {
        'discord-blurple': {
          src: GENERATED_ASSETS.loginBlurpleAvatar,
          alt: 'Avatar Azul Primordial',
        },
        'discord-green': {
          src: GENERATED_ASSETS.loginGreenAvatar,
          alt: 'Avatar Verde Primordial',
        },
        'discord-yellow': {
          src: GENERATED_ASSETS.loginYellowAvatar,
          alt: 'Avatar Dorado Primordial',
        },
        'discord-red': {
          src: GENERATED_ASSETS.loginRedAvatar,
          alt: 'Avatar Carmesí Primordial',
        },
        'discord-pink': {
          src: GENERATED_ASSETS.loginPinkAvatar,
          alt: 'Avatar Magenta Primordial',
        },
        'discord-cyan': {
          src: GENERATED_ASSETS.loginCyanAvatar,
          alt: 'Avatar Turquesa Primordial',
        },
      };
      const chosen = photoMap[avatar] || photoMap['discord-blurple'];
      return (
        <img
          src={chosen.src}
          alt={chosen.alt}
          referrerPolicy="no-referrer"
          className={`${className} object-cover scale-[1.06]`}
        />
      );
    }
    default:
      return (
        <svg viewBox="0 0 100 100" className={className}>
          <defs>
            <linearGradient id="defaultClean" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#5865F2" />
              <stop offset="100%" stopColor="#312e81" />
            </linearGradient>
          </defs>
          <rect width="100" height="100" fill="url(#defaultClean)" />
          <g transform="translate(22, 27) scale(0.44)" fill="#ffffff">
            <path d="M107.7,8.07A105.15,105.15,0,0,0,81.47,0a72.06,72.06,0,0,0-3.36,6.83A97.68,97.68,0,0,0,49,6.83,72.37,72.37,0,0,0,45.64,0,105.89,105.89,0,0,0,19.39,8.09C2.79,32.65-1.71,56.6.54,80.21h0A105.73,105.73,0,0,0,32.71,96.36,77.7,77.7,0,0,0,39.6,85.25a68.42,68.42,0,0,1-10.85-5.18c.91-.66,1.8-1.34,2.66-2a75.57,75.57,0,0,0,64.32,0c.87.71,1.76,1.39,2.66,2a68.68,68.68,0,0,1-10.87,5.19,77,77,0,0,0,6.89,11.1A105.25,105.25,0,0,0,126.6,80.22h0C129.24,52.84,122.09,29.11,107.7,8.07ZM42.45,65.69C36.18,65.69,31,60,31,53s5-12.74,11.43-12.74S54,46,53.89,53,48.84,65.69,42.45,65.69Zm42.24,0C78.41,65.69,73.25,60,73.25,53s5-12.74,11.44-12.74S96.23,46,96.12,53,91.08,65.69,84.69,65.69Z" />
          </g>
        </svg>
      );
  }
};

export const AvatarDecorationRing: React.FC<{
  decoration: DecorationId;
  accentColor?: string;
}> = ({ decoration, accentColor }) => {
  if (decoration === 'none') return null;

  /* ================= ATELIER LUXURY DECORATIONS ================= */

  /* 1. Kintsugi Imperial — Corona de Oro 24k & Fracturas Doradas */
  if (decoration === 'kintsugi-corona') {
    const gold = accentColor || '#fbbf24';
    return (
      <div className="absolute -inset-[22%] w-[144%] h-[144%] pointer-events-none z-10">
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <defs>
            <linearGradient id="kint-corona-g" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fef08a" />
              <stop offset="45%" stopColor={gold} />
              <stop offset="100%" stopColor="#b45309" />
            </linearGradient>
          </defs>
          <circle cx="60" cy="60" r="50.5" fill="none" stroke="#1c1917" strokeWidth="6" />
          <circle cx="60" cy="60" r="50.5" fill="none" stroke="url(#kint-corona-g)" strokeWidth="2.8" />
          <circle cx="60" cy="60" r="46.5" fill="none" stroke="#fef08a" strokeWidth="0.9" opacity="0.65" />
          <path d="M18 38 Q30 18 60 12 Q90 18 102 38" fill="none" stroke="url(#kint-corona-g)" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M24 88 Q44 108 78 104" fill="none" stroke={gold} strokeWidth="2" strokeLinecap="round" strokeDasharray="16 5" />
          <g className="anim-twinkle">
            <polygon points="60,4 64,11 60,18 56,11" fill="#fef08a" stroke="#78350f" strokeWidth="1" />
            <polygon points="108,60 102,63 96,60 102,57" fill={gold} />
            <polygon points="12,60 18,63 24,60 18,57" fill={gold} />
          </g>
        </svg>
      </div>
    );
  }

  /* 2. Kintsugi Sello — Sello Lacado y Trazo de Pan de Oro */
  if (decoration === 'kintsugi-sello') {
    const gold = accentColor || '#f59e0b';
    return (
      <div className="absolute -inset-[21%] w-[142%] h-[142%] pointer-events-none z-10">
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <circle cx="60" cy="60" r="50" fill="none" stroke="#292524" strokeWidth="5.5" />
          <circle cx="60" cy="60" r="50" fill="none" stroke={gold} strokeWidth="2.2" strokeDasharray="28 8 10 8" />
          <path d="M14 72 Q26 98 60 109 Q92 98 104 74" fill="none" stroke="#fde68a" strokeWidth="1.8" strokeLinecap="round" />
          <rect x="85" y="14" width="16" height="16" rx="3" fill="#991b1b" stroke="#fef08a" strokeWidth="1.4" transform="rotate(14 93 22)" />
          <path d="M90 19 L96 19 M93 17 L93 26 M90 25 L96 25" stroke="#fef08a" strokeWidth="1.3" strokeLinecap="round" transform="rotate(14 93 22)" />
        </svg>
      </div>
    );
  }

  /* 3. Eclipse Solar — Corona Índigo & Aros Astrológicos de Plata */
  if (decoration === 'eclipse-corona') {
    const tone = accentColor || '#818cf8';
    return (
      <div className="absolute -inset-[23%] w-[146%] h-[146%] pointer-events-none z-10">
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <defs>
            <linearGradient id="ecl-ring-g" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="45%" stopColor={tone} />
              <stop offset="100%" stopColor="#312e81" />
            </linearGradient>
          </defs>
          <circle cx="60" cy="60" r="50" fill="none" stroke="url(#ecl-ring-g)" strokeWidth="4" />
          <circle cx="60" cy="60" r="54.5" fill="none" stroke="#c7d2fe" strokeWidth="1" strokeDasharray="4 6" opacity="0.7" />
          <g className="anim-float">
            <circle cx="94" cy="24" r="10.5" fill="#070914" stroke="#e0e7ff" strokeWidth="1.8" />
            <circle cx="97" cy="24" r="8" fill="#070914" />
            <path d="M90 15 A9.5 9.5 0 0 0 90 33 A7.5 7.5 0 0 1 90 15 Z" fill="#e0e7ff" />
          </g>
          <g className="anim-twinkle">
            <path d="M22 92 L24 96 L28 98 L24 100 L22 104 L20 100 L16 98 L20 96 Z" fill="#ffffff" />
            <circle cx="15" cy="34" r="2" fill="#a5b4fc" />
          </g>
        </svg>
      </div>
    );
  }

  /* 4. Astrolabio Nocturno — Engranaje Astral Rotatorio */
  if (decoration === 'eclipse-astrolabio') {
    const tone = accentColor || '#a5b4fc';
    return (
      <div className="absolute -inset-[23%] w-[146%] h-[146%] pointer-events-none z-10">
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <g className="anim-spin-slow" style={{ transformOrigin: '60px 60px' }}>
            <circle cx="60" cy="60" r="51" fill="none" stroke={tone} strokeWidth="2.4" strokeDasharray="18 6 4 6" />
            <circle cx="60" cy="60" r="55" fill="none" stroke="#e0e7ff" strokeWidth="1" strokeDasharray="2 7" opacity="0.65" />
            {[0, 90, 180, 270].map((deg) => {
              const rad = (deg * Math.PI) / 180;
              return (
                <circle
                  key={deg}
                  cx={60 + Math.cos(rad) * 51}
                  cy={60 + Math.sin(rad) * 51}
                  r="3.2"
                  fill="#090d1a"
                  stroke="#e0e7ff"
                  strokeWidth="1.3"
                />
              );
            })}
          </g>
          <polygon points="60,5 63,11 60,17 57,11" fill="#ffffff" />
        </svg>
      </div>
    );
  }

  /* 5. Sakura Sumi-e Halo — Tinta Japonesa y Pétalos en Flor */
  if (decoration === 'sakura-halo') {
    const petal = accentColor || '#f472b6';
    return (
      <div className="absolute -inset-[23%] w-[146%] h-[146%] pointer-events-none z-10">
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible anim-sway">
          <path d="M16 74 A49 49 0 1 1 94 98" fill="none" stroke="#18181b" strokeWidth="6.5" strokeLinecap="round" />
          <path d="M18 74 A49 49 0 1 1 92 98" fill="none" stroke={petal} strokeWidth="2.4" strokeLinecap="round" opacity="0.9" />
          <g transform="translate(82, 10)">
            <circle cx="12" cy="6" r="4.5" fill="#fbcfe8" stroke="#be185d" strokeWidth="0.9" />
            <circle cx="7" cy="11" r="4.5" fill={petal} stroke="#be185d" strokeWidth="0.9" />
            <circle cx="17" cy="11" r="4.5" fill="#fbcfe8" stroke="#be185d" strokeWidth="0.9" />
            <circle cx="9" cy="16" r="4.5" fill={petal} stroke="#be185d" strokeWidth="0.9" />
            <circle cx="15" cy="16" r="4.5" fill="#fbcfe8" stroke="#be185d" strokeWidth="0.9" />
            <circle cx="12" cy="11.5" r="2.3" fill="#fef08a" />
          </g>
          <path d="M15 36 Q20 28 24 34 Q20 40 15 36 Z" fill="#fbcfe8" />
          <path d="M26 98 Q31 92 34 98 Q29 102 26 98 Z" fill={petal} />
        </svg>
      </div>
    );
  }

  /* 6. Brisas Sakura — Corona Botánica Minimalista */
  if (decoration === 'sakura-brisas') {
    const petal = accentColor || '#fbcfe8';
    return (
      <div className="absolute -inset-[22%] w-[144%] h-[144%] pointer-events-none z-10">
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <circle cx="60" cy="60" r="50" fill="none" stroke={petal} strokeWidth="2.4" opacity="0.88" />
          <circle cx="60" cy="60" r="53.5" fill="none" stroke="#f472b6" strokeWidth="1" strokeDasharray="12 10" opacity="0.65" />
          <g className="anim-float">
            <ellipse cx="22" cy="24" rx="5.5" ry="3.2" fill={petal} transform="rotate(-35 22 24)" />
            <ellipse cx="96" cy="86" rx="5.5" ry="3.2" fill="#f472b6" transform="rotate(28 96 86)" />
            <ellipse cx="32" cy="100" rx="4.5" ry="2.6" fill="#fce7f3" transform="rotate(18 32 100)" />
          </g>
        </svg>
      </div>
    );
  }

  /* 7. Chronos Prisma — Cristal de Titanio y Refracción Cyan */
  if (decoration === 'chronos-prisma') {
    const cyan = accentColor || '#38bdf8';
    return (
      <div className="absolute -inset-[22%] w-[144%] h-[144%] pointer-events-none z-10">
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <defs>
            <linearGradient id="chr-prism-g" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#e0f2fe" />
              <stop offset="50%" stopColor={cyan} />
              <stop offset="100%" stopColor="#0284c7" />
            </linearGradient>
          </defs>
          <circle cx="60" cy="60" r="50" fill="none" stroke="url(#chr-prism-g)" strokeWidth="3.2" />
          <path d="M12 42 L12 20 L34 10" fill="none" stroke="#bae6fd" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M108 78 L108 100 L86 110" fill="none" stroke={cyan} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <polygon points="60,4 66,11 60,18 54,11" fill="#e0f2fe" stroke="#0369a1" strokeWidth="1" />
          <polygon points="60,102 65,109 60,116 55,109" fill={cyan} stroke="#0369a1" strokeWidth="1" />
        </svg>
      </div>
    );
  }

  /* 8. Chronos Visor — HUD de Precisión Orbital */
  if (decoration === 'chronos-visor') {
    const cyan = accentColor || '#22d3ee';
    return (
      <div className="absolute -inset-[22%] w-[144%] h-[144%] pointer-events-none z-10">
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <g className="anim-spin-slow" style={{ transformOrigin: '60px 60px' }}>
            <circle cx="60" cy="60" r="50.5" fill="none" stroke={cyan} strokeWidth="2.5" strokeDasharray="22 8 6 8" />
          </g>
          <g className="anim-spin-reverse" style={{ transformOrigin: '60px 60px' }}>
            <circle cx="60" cy="60" r="54.5" fill="none" stroke="#94a3b8" strokeWidth="1.2" strokeDasharray="8 16" opacity="0.7" />
          </g>
          <circle cx="100" cy="24" r="3.5" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1.2" />
          <circle cx="20" cy="96" r="3.5" fill={cyan} stroke="#09090b" strokeWidth="1.2" />
        </svg>
      </div>
    );
  }

  /* 9. Carmesí Filo — Acero Damasco y Corte Rubí */
  if (decoration === 'carmesi-filo') {
    const ruby = accentColor || '#ef4444';
    return (
      <div className="absolute -inset-[23%] w-[146%] h-[146%] pointer-events-none z-10">
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible anim-ember">
          <defs>
            <linearGradient id="carm-filo-g" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fecaca" />
              <stop offset="50%" stopColor={ruby} />
              <stop offset="100%" stopColor="#7f1d1d" />
            </linearGradient>
          </defs>
          <circle cx="60" cy="60" r="50" fill="none" stroke="url(#carm-filo-g)" strokeWidth="3.8" />
          <circle cx="60" cy="60" r="46.5" fill="none" stroke="#fca5a5" strokeWidth="1" opacity="0.55" />
          <path d="M12 24 L32 38 L22 44 Z" fill="#e2e8f0" stroke="#09090b" strokeWidth="1.2" />
          <path d="M108 96 L88 82 L98 76 Z" fill={ruby} stroke="#09090b" strokeWidth="1.2" />
          <polygon points="94,16 102,22 92,28" fill="#fecaca" />
        </svg>
      </div>
    );
  }

  /* 10. Carmesí Brasas — Aro de Seda Escarlata y Brasas */
  if (decoration === 'carmesi-brasas') {
    const ruby = accentColor || '#dc2626';
    return (
      <div className="absolute -inset-[23%] w-[146%] h-[146%] pointer-events-none z-10">
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible anim-ember">
          <circle cx="60" cy="60" r="50" fill="none" stroke={ruby} strokeWidth="4" />
          <circle cx="60" cy="60" r="54" fill="none" stroke="#fb923c" strokeWidth="1.2" strokeDasharray="16 10" opacity="0.8" />
          <circle cx="24" cy="20" r="2.8" fill="#fecaca" />
          <circle cx="98" cy="28" r="2.4" fill="#fb923c" />
          <circle cx="88" cy="98" r="3" fill="#fca5a5" />
          <circle cx="22" cy="92" r="2.2" fill={ruby} />
        </svg>
      </div>
    );
  }

  /* 11. Obsidiana Real — Bisel Arquitectónico Platino */
  if (decoration === 'obsidiana-real') {
    const tone = accentColor || '#e4e4e7';
    return (
      <div className="absolute -inset-[22%] w-[144%] h-[144%] pointer-events-none z-10">
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <circle cx="60" cy="60" r="50" fill="none" stroke="#27272a" strokeWidth="5.5" />
          <circle cx="60" cy="60" r="50" fill="none" stroke={tone} strokeWidth="2.2" />
          <polygon points="60,5 65,11 60,17 55,11" fill="#ffffff" stroke="#18181b" strokeWidth="1" />
          <polygon points="60,103 65,109 60,115 55,109" fill="#d4d4d8" stroke="#18181b" strokeWidth="1" />
        </svg>
      </div>
    );
  }

  /* 12. Orbe Amatista — Halo Violeta Etéreo */
  if (decoration === 'amethyst-orb') {
    const violet = accentColor || '#c084fc';
    return (
      <div className="absolute -inset-[22%] w-[144%] h-[144%] pointer-events-none z-10">
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible anim-holo-glow">
          <circle cx="60" cy="60" r="50" fill="none" stroke={violet} strokeWidth="3.2" />
          <circle cx="60" cy="60" r="54" fill="none" stroke="#f3e8ff" strokeWidth="1" strokeDasharray="10 8" opacity="0.7" />
          <circle cx="94" cy="26" r="4" fill="#f3e8ff" stroke={violet} strokeWidth="1.5" />
        </svg>
      </div>
    );
  }

  /* 13. Halo Minimalista Blanco */
  if (decoration === 'halo-minimal') {
    const tone = accentColor || '#ffffff';
    return (
      <div className="absolute -inset-[18%] w-[136%] h-[136%] pointer-events-none z-10">
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <circle cx="60" cy="60" r="50" fill="none" stroke={tone} strokeWidth="2.4" opacity="0.92" />
          <circle cx="60" cy="60" r="54" fill="none" stroke={tone} strokeWidth="0.9" opacity="0.35" />
        </svg>
      </div>
    );
  }

  /* 14. Anillo Platino Pulido */
  if (decoration === 'anillo-platino') {
    const tone = accentColor || '#e2e8f0';
    return (
      <div className="absolute -inset-[20%] w-[140%] h-[140%] pointer-events-none z-10">
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <defs>
            <linearGradient id="plat-ring-g" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="50%" stopColor={tone} />
              <stop offset="100%" stopColor="#475569" />
            </linearGradient>
          </defs>
          <circle cx="60" cy="60" r="50" fill="none" stroke="url(#plat-ring-g)" strokeWidth="3.2" />
          <circle cx="60" cy="10" r="2.6" fill="#ffffff" />
          <circle cx="60" cy="110" r="2.6" fill={tone} />
        </svg>
      </div>
    );
  }

  /* 15. Corte Esmeralda Fino */
  if (decoration === 'corte-esmeralda') {
    const tone = accentColor || '#34d399';
    return (
      <div className="absolute -inset-[20%] w-[140%] h-[140%] pointer-events-none z-10">
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <circle cx="60" cy="60" r="50" fill="none" stroke={tone} strokeWidth="2.6" />
          <circle cx="60" cy="60" r="54" fill="none" stroke="#a7f3d0" strokeWidth="1" strokeDasharray="16 8" opacity="0.7" />
          <polygon points="60,6 64,11 60,16 56,11" fill="#a7f3d0" />
        </svg>
      </div>
    );
  }

  /* 16. Órbita Primordial Blurple */
  if (decoration === 'orbita-blurple') {
    const tone = accentColor || '#5865F2';
    return (
      <div className="absolute -inset-[21%] w-[142%] h-[142%] pointer-events-none z-10">
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <circle cx="60" cy="60" r="50" fill="none" stroke={tone} strokeWidth="3" />
          <g className="anim-spin-slow" style={{ transformOrigin: '60px 60px' }}>
            <circle cx="60" cy="60" r="54.5" fill="none" stroke="#a5b4fc" strokeWidth="1.2" strokeDasharray="24 12" />
            <circle cx="60" cy="5.5" r="3" fill="#ffffff" stroke={tone} strokeWidth="1.2" />
          </g>
        </svg>
      </div>
    );
  }

  /* 35. Exclusivo de Nitro (nitro-disco, nitro-auris, nitro-chip) */
  if (decoration === 'nitro-disco') {
    return (
      <div className="absolute -inset-[20%] w-[140%] h-[140%] pointer-events-none z-10">
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible anim-spin-slow">
          <defs>
            <linearGradient id="nitro-disco-g" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#bef264" />
              <stop offset="50%" stopColor="#f4f4f5" />
              <stop offset="100%" stopColor="#65a30d" />
            </linearGradient>
          </defs>
          <path
            d="M22 36 A46 46 0 1 1 88 96 L80 86 A36 36 0 1 0 32 44 Z"
            fill="url(#nitro-disco-g)"
            stroke="#18181b"
            strokeWidth="1.8"
          />
          <circle cx="60" cy="60" r="53" fill="none" stroke="#a3e635" strokeWidth="1" strokeDasharray="4 6" opacity="0.7" />
          <polygon points="94,22 97,28 103,31 97,34 94,40 91,34 85,31 91,28" fill="#bef264" />
          <polygon points="22,88 24,93 29,95 24,97 22,102 20,97 15,95 20,93" fill="#a3e635" />
        </svg>
      </div>
    );
  }

  if (decoration === 'nitro-auris') {
    return (
      <div className="absolute -inset-[21%] w-[142%] h-[142%] pointer-events-none z-10">
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible anim-float">
          <path d="M20 62 C20 24 100 24 100 62" fill="none" stroke="#1d4ed8" strokeWidth="7.5" strokeLinecap="round" />
          <path d="M22 60 C22 27 98 27 98 60" fill="none" stroke="#38bdf8" strokeWidth="3" strokeLinecap="round" />
          <rect x="8" y="51" width="16" height="30" rx="6.5" fill="#0f172a" stroke="#38bdf8" strokeWidth="2.5" />
          <rect x="96" y="51" width="16" height="30" rx="6.5" fill="#0f172a" stroke="#38bdf8" strokeWidth="2.5" />
          <circle cx="16" cy="66" r="3.4" fill="#818cf8" />
          <circle cx="104" cy="66" r="3.4" fill="#818cf8" />
        </svg>
      </div>
    );
  }

  if (decoration === 'nitro-chip') {
    return (
      <div className="absolute -inset-[21%] w-[142%] h-[142%] pointer-events-none z-10">
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible anim-holo-glow">
          <defs>
            <linearGradient id="nitro-chip-g" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#f472b6" />
              <stop offset="50%" stopColor="#818cf8" />
              <stop offset="100%" stopColor="#22d3ee" />
            </linearGradient>
          </defs>
          <path
            d="M16 28 L34 14 L88 14 L104 28 L104 92 L88 106 L34 106 L16 92 Z"
            fill="none"
            stroke="url(#nitro-chip-g)"
            strokeWidth="3.8"
            strokeLinejoin="round"
          />
          <path d="M26 24 H52 M68 96 H94" stroke="#f472b6" strokeWidth="2.6" strokeLinecap="round" />
          <circle cx="92" cy="24" r="3.4" fill="#22d3ee" />
          <circle cx="28" cy="96" r="3.4" fill="#f472b6" />
        </svg>
      </div>
    );
  }

  /* Fallback Premium Iridescent Ring */
  return (
    <div className="absolute -inset-[18%] w-[136%] h-[136%] pointer-events-none z-10">
      <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible anim-holo-glow">
        <defs>
          <linearGradient id="fallbackRingG" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#f472b6" />
            <stop offset="50%" stopColor="#a855f7" />
            <stop offset="100%" stopColor="#38bdf8" />
          </linearGradient>
        </defs>
        <circle cx="60" cy="60" r="51" fill="none" stroke="url(#fallbackRingG)" strokeWidth="4.2" />
        <circle cx="60" cy="60" r="47" fill="none" stroke="#ffffff" strokeWidth="1" opacity="0.6" />
      </svg>
    </div>
  );
};

/* Architectural Collector Profile Frames (non-distorting corner brackets + perimeter bevel + centered crests) */
const FrameCornerSet: React.FC<{
  color: string;
  secondary?: string;
  variant: 'chamfer' | 'kintsugi' | 'astral' | 'lattice' | 'scroll' | 'blade' | 'prism';
}> = ({ color, secondary = '#ffffff', variant }) => {
  const renderSvg = () => {
    if (variant === 'kintsugi') {
      return (
        <svg viewBox="0 0 36 36" className="w-full h-full overflow-visible">
          <path d="M2 22 V5 L5 2 H22" fill="none" stroke={color} strokeWidth="2.4" strokeLinecap="round" />
          <path d="M2 12 L9 9 L12 2" fill="none" stroke={secondary} strokeWidth="1.2" strokeLinecap="round" />
          <polygon points="5,2 8,5 5,8 2,5" fill={color} />
        </svg>
      );
    }
    if (variant === 'astral') {
      return (
        <svg viewBox="0 0 36 36" className="w-full h-full overflow-visible">
          <path d="M2 24 V8 Q2 2 8 2 H24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" />
          <circle cx="8" cy="8" r="2.2" fill={secondary} />
          <path d="M13 2 H20 M2 13 V20" stroke={secondary} strokeWidth="1" opacity="0.65" />
        </svg>
      );
    }
    if (variant === 'lattice') {
      return (
        <svg viewBox="0 0 36 36" className="w-full h-full overflow-visible">
          <path d="M2 22 V3 H22" fill="none" stroke={color} strokeWidth="2" />
          <path d="M8 22 V8 H22" fill="none" stroke={secondary} strokeWidth="1.2" opacity="0.8" />
          <rect x="2" y="2" width="6" height="6" fill="none" stroke={color} strokeWidth="1.4" />
        </svg>
      );
    }
    if (variant === 'scroll') {
      return (
        <svg viewBox="0 0 36 36" className="w-full h-full overflow-visible">
          <path d="M2 24 V9 Q2 2 9 2 H24" fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
          <path d="M6 15 Q6 6 15 6" fill="none" stroke={secondary} strokeWidth="1.4" strokeLinecap="round" />
          <circle cx="5.5" cy="5.5" r="2" fill={color} />
        </svg>
      );
    }
    if (variant === 'blade') {
      return (
        <svg viewBox="0 0 36 36" className="w-full h-full overflow-visible">
          <polygon points="2,24 2,2 24,2 18,7 7,7 7,18" fill={color} opacity="0.92" />
          <path d="M2 2 L14 14" stroke={secondary} strokeWidth="1.1" opacity="0.7" />
        </svg>
      );
    }
    if (variant === 'prism') {
      return (
        <svg viewBox="0 0 36 36" className="w-full h-full overflow-visible">
          <path d="M2 24 V9 L9 2 H24" fill="none" stroke={color} strokeWidth="2.1" strokeLinecap="round" />
          <polygon points="4,9 9,4 13,8 8,13" fill={secondary} opacity="0.85" />
        </svg>
      );
    }
    return (
      <svg viewBox="0 0 36 36" className="w-full h-full overflow-visible">
        <path d="M2 22 V7 L7 2 H22" fill="none" stroke={color} strokeWidth="2.4" strokeLinecap="round" />
        <path d="M6 16 V9 L9 6 H16" fill="none" stroke={secondary} strokeWidth="1.1" opacity="0.7" />
      </svg>
    );
  };

  return (
    <>
      <div className="absolute -top-1 -left-1 w-7 h-7">{renderSvg()}</div>
      <div className="absolute -top-1 -right-1 w-7 h-7 scale-x-[-1]">{renderSvg()}</div>
      <div className="absolute -bottom-1 -left-1 w-7 h-7 scale-y-[-1]">{renderSvg()}</div>
      <div className="absolute -bottom-1 -right-1 w-7 h-7 scale-[-1]">{renderSvg()}</div>
    </>
  );
};

export const ProfileFrameArtwork: React.FC<{
  frame?: ProfileFrameId;
  accentColor?: string;
}> = ({ frame, accentColor }) => {
  if (!frame || frame === 'none') {
    return null;
  }

  /* 1. Obsidiana — Architectural Chamfered Slate Bevel */
  if (frame === 'obsidian') {
    const tone = accentColor || '#e4e4e7';
    return (
      <div className="absolute -inset-2 pointer-events-none z-20 overflow-visible">
        <div
          className="w-full h-full rounded-2xl border border-white/25 ring-1 ring-inset ring-white/10"
          style={{ boxShadow: '0 0 24px rgba(255,255,255,0.08), inset 0 1px 0 rgba(255,255,255,0.22)' }}
        />
        <FrameCornerSet color={tone} secondary="#71717a" variant="chamfer" />
        <svg viewBox="0 0 80 18" className="absolute -top-2.5 left-1/2 -translate-x-1/2 w-20 h-[18px] overflow-visible">
          <polygon points="28,9 40,2 52,9 40,16" fill="#18181b" stroke={tone} strokeWidth="1.4" />
          <circle cx="40" cy="9" r="2.2" fill="#ffffff" />
        </svg>
      </div>
    );
  }

  /* 2. Carmesí — Forged Ruby & Carbon Rim */
  if (frame === 'crimson') {
    const tone = accentColor || '#ef4444';
    return (
      <div className="absolute -inset-2 pointer-events-none z-20 overflow-visible">
        <div
          className="w-full h-full rounded-2xl border border-red-500/70 ring-1 ring-inset ring-red-300/20"
          style={{ boxShadow: '0 0 26px rgba(239,68,68,0.28)' }}
        />
        <FrameCornerSet color={tone} secondary="#fca5a5" variant="blade" />
        <svg viewBox="0 0 80 16" className="absolute -top-2 left-1/2 -translate-x-1/2 w-20 h-4 overflow-visible">
          <path d="M14 8 H31 L40 2 L49 8 H66" fill="none" stroke={tone} strokeWidth="2" strokeLinecap="round" />
          <polygon points="40,3 44,8 40,13 36,8" fill="#fca5a5" />
        </svg>
      </div>
    );
  }

  /* 3. Neón Azul — Precision Sapphire Telemetry Bevel */
  if (frame === 'neon-blue') {
    const tone = accentColor || '#38bdf8';
    return (
      <div className="absolute -inset-2 pointer-events-none z-20 overflow-visible">
        <div
          className="w-full h-full rounded-2xl border border-sky-400/70 ring-1 ring-inset ring-cyan-200/20"
          style={{ boxShadow: '0 0 26px rgba(56,189,248,0.3)' }}
        />
        <FrameCornerSet color={tone} secondary="#bae6fd" variant="prism" />
        <div className="absolute -top-0.5 left-1/2 -translate-x-1/2 w-16 h-[3px] rounded-full bg-gradient-to-r from-transparent via-sky-300 to-transparent" />
        <div className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 w-10 h-[3px] rounded-full bg-sky-400/90" />
      </div>
    );
  }

  /* 4. Dorado Real — Brushed Imperial Gold Filigree */
  if (frame === 'gold') {
    const tone = accentColor || '#f59e0b';
    return (
      <div className="absolute -inset-2 pointer-events-none z-20 overflow-visible">
        <div
          className="w-full h-full rounded-2xl border border-amber-400/75 ring-1 ring-inset ring-amber-200/25"
          style={{ boxShadow: '0 0 26px rgba(245,158,11,0.28)' }}
        />
        <FrameCornerSet color={tone} secondary="#fef08a" variant="scroll" />
        <svg viewBox="0 0 80 18" className="absolute -top-2.5 left-1/2 -translate-x-1/2 w-20 h-[18px] overflow-visible">
          <path d="M16 10 Q40 2 64 10" fill="none" stroke="#fbbf24" strokeWidth="2.2" strokeLinecap="round" />
          <polygon points="40,1 46,8 40,15 34,8" fill="#fef08a" stroke="#92400e" strokeWidth="1.1" />
        </svg>
      </div>
    );
  }

  /* 5. Cyber Glitch — Iridescent Chromatic Split Perimeter */
  if (frame === 'glitch') {
    return (
      <div className="absolute -inset-2 pointer-events-none z-20 overflow-visible">
        <div
          className="w-full h-full rounded-2xl border border-indigo-400/75 ring-1 ring-inset ring-cyan-300/20"
          style={{ boxShadow: '0 0 26px rgba(99,102,241,0.34)' }}
        />
        <FrameCornerSet color="#22d3ee" secondary="#f472b6" variant="chamfer" />
        <div className="absolute -top-0.5 left-8 w-10 h-[3px] rounded-full bg-cyan-400" />
        <div className="absolute -top-0.5 right-10 w-6 h-[3px] rounded-full bg-pink-500" />
        <div className="absolute -bottom-0.5 left-12 w-12 h-[3px] rounded-full bg-violet-400" />
      </div>
    );
  }

  /* 6. Kintsugi Imperial — Black Urushi Lacquer & Molten 24k Gold Seams */
  if (frame === 'kintsugi-imperial') {
    const gold = accentColor || '#fbbf24';
    return (
      <div className="absolute -inset-2 pointer-events-none z-20 overflow-visible">
        <div
          className="w-full h-full rounded-2xl border border-amber-400/80 ring-1 ring-inset ring-amber-200/25"
          style={{
            boxShadow: '0 0 30px rgba(245,158,11,0.28), inset 0 0 18px rgba(251,191,36,0.1)',
          }}
        />
        <FrameCornerSet color={gold} secondary="#fef08a" variant="kintsugi" />
        <svg viewBox="0 0 96 20" className="absolute -top-2.5 left-1/2 -translate-x-1/2 w-24 h-5 overflow-visible">
          <path d="M10 11 H34 L48 3 L62 11 H86" fill="none" stroke={gold} strokeWidth="2" strokeLinecap="round" />
          <polygon points="48,2 55,9 48,16 41,9" fill="#09090b" stroke="#fef08a" strokeWidth="1.4" />
          <circle cx="48" cy="9" r="2.1" fill={gold} />
        </svg>
        <svg viewBox="0 0 72 12" className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-18 h-3 overflow-visible">
          <path d="M12 6 H60" stroke={gold} strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="36" cy="6" r="2.6" fill="#fef08a" />
        </svg>
      </div>
    );
  }

  /* 7. Eclipse Astral — Deep Indigo Celestial Astrolabe Rim */
  if (frame === 'eclipse-astral') {
    const tone = accentColor || '#818cf8';
    return (
      <div className="absolute -inset-2 pointer-events-none z-20 overflow-visible">
        <div
          className="w-full h-full rounded-2xl border border-indigo-400/75 ring-1 ring-inset ring-indigo-200/20"
          style={{ boxShadow: '0 0 28px rgba(99,102,241,0.3)' }}
        />
        <FrameCornerSet color={tone} secondary="#e0e7ff" variant="astral" />
        <svg viewBox="0 0 84 22" className="absolute -top-3 left-1/2 -translate-x-1/2 w-21 h-[22px] overflow-visible">
          <circle cx="42" cy="11" r="8" fill="#09090f" stroke="#e0e7ff" strokeWidth="1.4" />
          <path d="M44 5 A6 6 0 1 0 44 17 A4.6 4.6 0 1 1 44 5 Z" fill={tone} />
          <line x1="12" y1="11" x2="30" y2="11" stroke={tone} strokeWidth="1.3" opacity="0.8" />
          <line x1="54" y1="11" x2="72" y2="11" stroke={tone} strokeWidth="1.3" opacity="0.8" />
        </svg>
      </div>
    );
  }

  /* 8. Sakura Sumi — Brushed Rice Paper, Ink & Rose-Gold Crest */
  if (frame === 'sakura-sumi') {
    const petal = accentColor || '#f472b6';
    return (
      <div className="absolute -inset-2 pointer-events-none z-20 overflow-visible">
        <div
          className="w-full h-full rounded-2xl border border-pink-300/70 ring-1 ring-inset ring-white/20"
          style={{ boxShadow: '0 0 26px rgba(244,114,182,0.24)' }}
        />
        <FrameCornerSet color={petal} secondary="#fdf2f8" variant="scroll" />
        <svg viewBox="0 0 80 20" className="absolute -top-2.5 left-1/2 -translate-x-1/2 w-20 h-5 overflow-visible">
          <circle cx="40" cy="10" r="7" fill="#18121a" stroke={petal} strokeWidth="1.4" />
          <circle cx="40" cy="6.5" r="2.2" fill="#fbcfe8" />
          <circle cx="36.5" cy="10" r="2.2" fill="#fbcfe8" />
          <circle cx="43.5" cy="10" r="2.2" fill="#fbcfe8" />
          <circle cx="38" cy="13" r="2.2" fill="#fbcfe8" />
          <circle cx="42" cy="13" r="2.2" fill="#fbcfe8" />
          <circle cx="40" cy="10" r="1.5" fill="#fde047" />
        </svg>
      </div>
    );
  }

  /* 9. Chronos Titanio — Brushed Titanium & Ice Refraction Precision Rim */
  if (frame === 'chronos-titanio') {
    const tone = accentColor || '#38bdf8';
    return (
      <div className="absolute -inset-2 pointer-events-none z-20 overflow-visible">
        <div
          className="w-full h-full rounded-2xl border border-sky-300/75 ring-1 ring-inset ring-white/20"
          style={{ boxShadow: '0 0 28px rgba(56,189,248,0.28)' }}
        />
        <FrameCornerSet color={tone} secondary="#e0f2fe" variant="prism" />
        <svg viewBox="0 0 88 18" className="absolute -top-2 left-1/2 -translate-x-1/2 w-22 h-[18px] overflow-visible">
          <polygon points="24,9 32,4 56,4 64,9 56,14 32,14" fill="#090d16" stroke={tone} strokeWidth="1.5" />
          <line x1="36" y1="9" x2="52" y2="9" stroke="#e0f2fe" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      </div>
    );
  }

  /* 10. Carmesí Damasco — Forged Damascus Steel & Crimson Edge */
  if (frame === 'carmesi-damasco') {
    const tone = accentColor || '#f43f5e';
    return (
      <div className="absolute -inset-2 pointer-events-none z-20 overflow-visible">
        <div
          className="w-full h-full rounded-2xl border border-rose-500/80 ring-1 ring-inset ring-rose-200/20"
          style={{ boxShadow: '0 0 28px rgba(244,63,94,0.32)' }}
        />
        <FrameCornerSet color={tone} secondary="#ffe4e6" variant="blade" />
        <svg viewBox="0 0 84 18" className="absolute -top-2.5 left-1/2 -translate-x-1/2 w-21 h-[18px] overflow-visible">
          <polygon points="42,1 52,9 42,17 32,9" fill="#18080c" stroke={tone} strokeWidth="1.6" />
          <polygon points="42,4.5 46.5,9 42,13.5 37.5,9" fill="#fda4af" />
          <line x1="10" y1="9" x2="29" y2="9" stroke={tone} strokeWidth="1.5" />
          <line x1="55" y1="9" x2="74" y2="9" stroke={tone} strokeWidth="1.5" />
        </svg>
      </div>
    );
  }

  /* 11. Obsidiana Real — High-Contrast Matte Onyx & Platinum Double Rim */
  if (frame === 'obsidiana-real') {
    const tone = accentColor || '#e4e4e7';
    return (
      <div className="absolute -inset-2 pointer-events-none z-20 overflow-visible">
        <div
          className="w-full h-full rounded-2xl border-2 border-zinc-300/65 ring-1 ring-inset ring-white/15"
          style={{ boxShadow: '0 0 24px rgba(255,255,255,0.12)' }}
        />
        <FrameCornerSet color={tone} secondary="#52525b" variant="chamfer" />
        <div className="absolute -top-0.5 left-1/2 -translate-x-1/2 w-20 h-[2px] bg-gradient-to-r from-transparent via-white to-transparent" />
      </div>
    );
  }

  /* 12. Corona Lavanda — Primordial Violet Velvet & Silver Crest */
  if (frame === 'corona-lavanda') {
    const tone = accentColor || '#c084fc';
    return (
      <div className="absolute -inset-2 pointer-events-none z-20 overflow-visible">
        <div
          className="w-full h-full rounded-2xl border border-purple-300/75 ring-1 ring-inset ring-purple-200/20"
          style={{ boxShadow: '0 0 26px rgba(192,132,252,0.28)' }}
        />
        <FrameCornerSet color={tone} secondary="#f3e8ff" variant="scroll" />
        <svg viewBox="0 0 80 18" className="absolute -top-2.5 left-1/2 -translate-x-1/2 w-20 h-[18px] overflow-visible">
          <polygon points="40,1 43,7 49,9 43,11 40,17 37,11 31,9 37,7" fill="#f3e8ff" stroke={tone} strokeWidth="1.2" />
        </svg>
      </div>
    );
  }

  /* 13. Celosía Jade — Architectural Jade Lattice Frame */
  if (frame === 'celosia-jade') {
    const tone = accentColor || '#34d399';
    return (
      <div className="absolute -inset-2 pointer-events-none z-20 overflow-visible">
        <div
          className="w-full h-full rounded-2xl border border-emerald-400/75 ring-1 ring-inset ring-emerald-200/20"
          style={{ boxShadow: '0 0 26px rgba(52,211,153,0.26)' }}
        />
        <FrameCornerSet color={tone} secondary="#a7f3d0" variant="lattice" />
        <svg viewBox="0 0 80 16" className="absolute -top-2 left-1/2 -translate-x-1/2 w-20 h-4 overflow-visible">
          <rect x="33" y="3" width="14" height="10" rx="2" fill="#071912" stroke={tone} strokeWidth="1.4" />
          <circle cx="40" cy="8" r="2.4" fill="#a7f3d0" />
        </svg>
      </div>
    );
  }

  /* 14. Platino Fino — Minimalist Brushed Platinum Rim */
  if (frame === 'platino-fino') {
    const tone = accentColor || '#e2e8f0';
    return (
      <div className="absolute -inset-2 pointer-events-none z-20 overflow-visible">
        <div
          className="w-full h-full rounded-2xl border border-slate-300/65 ring-1 ring-inset ring-white/15"
          style={{ boxShadow: '0 0 22px rgba(226,232,240,0.14)' }}
        />
        <FrameCornerSet color={tone} secondary="#64748b" variant="chamfer" />
        <div className="absolute -top-0.5 left-1/2 -translate-x-1/2 w-14 h-[2px] rounded-full bg-slate-200/80" />
      </div>
    );
  }

  /* 15. Zafiro Minimal — Clean Sapphire Edge */
  if (frame === 'zafiro-minimal') {
    const tone = accentColor || '#38bdf8';
    return (
      <div className="absolute -inset-2 pointer-events-none z-20 overflow-visible">
        <div
          className="w-full h-full rounded-2xl border border-sky-400/70 ring-1 ring-inset ring-sky-200/15"
          style={{ boxShadow: '0 0 24px rgba(56,189,248,0.2)' }}
        />
        <FrameCornerSet color={tone} secondary="#bae6fd" variant="prism" />
        <div className="absolute -top-0.5 left-1/2 -translate-x-1/2 w-16 h-[2.5px] rounded-full bg-sky-400/85" />
      </div>
    );
  }

  /* 16. Bronce Cepillado — Warm Brushed Bronze Architectural Rim */
  if (frame === 'bronce-cepillado') {
    const tone = accentColor || '#d97706';
    return (
      <div className="absolute -inset-2 pointer-events-none z-20 overflow-visible">
        <div
          className="w-full h-full rounded-2xl border border-amber-500/70 ring-1 ring-inset ring-amber-200/15"
          style={{ boxShadow: '0 0 24px rgba(217,119,6,0.22)' }}
        />
        <FrameCornerSet color={tone} secondary="#fde68a" variant="chamfer" />
        <div className="absolute -top-0.5 left-1/2 -translate-x-1/2 w-14 h-[2.5px] rounded-full bg-amber-400/85" />
      </div>
    );
  }

  return null;
};

export const UserAvatar: React.FC<{
  avatar: AvatarKey;
  customAvatarUrl?: string;
  status?: PresenceStatus;
  decoration?: DecorationId;
  decorationAccent?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  borderColor?: string;
  showStatus?: boolean;
}> = ({
  avatar,
  customAvatarUrl,
  status = 'online',
  decoration = 'none',
  decorationAccent,
  size = 'md',
  borderColor = 'var(--dc-bg-sidebar)',
  showStatus = true,
}) => {
  const sizeClass =
    size === 'xs'
      ? 'w-6 h-6'
      : size === 'sm'
      ? 'w-8 h-8'
      : size === 'md'
      ? 'w-10 h-10'
      : size === 'lg'
      ? 'w-12 h-12'
      : size === 'xl'
      ? 'w-20 h-20'
      : 'w-28 h-28';

  const statusSize = size === 'xl' || size === '2xl' ? 'lg' : size === 'lg' ? 'md' : size === 'xs' ? 'xs' : 'sm';

  return (
    <div className={`relative inline-flex shrink-0 ${sizeClass}`}>
      <div
        className={`w-full h-full rounded-full overflow-hidden bg-[var(--dc-bg-card)] ${
          !customAvatarUrl && avatar === 'primordial-bot'
            ? 'ring-2 ring-[#c4b5fd]/85 shadow-[0_0_18px_rgba(168,85,247,0.48)]'
            : ''
        }`}
      >
        {customAvatarUrl ? (
          <img
            src={customAvatarUrl}
            alt="Avatar personalizado"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        ) : (
          <AvatarArtwork avatar={avatar} />
        )}
      </div>
      <AvatarDecorationRing decoration={decoration} accentColor={decorationAccent} />
      {showStatus && (
        <span className="absolute -bottom-0.5 -right-0.5 z-20 flex">
          <StatusIndicator status={status} size={statusSize} borderColor={borderColor} />
        </span>
      )}
    </div>
  );
};

export const ServerIconArt: React.FC<{ server: Server; className?: string }> = ({
  server,
  className = 'w-full h-full',
}) => {
  if (server.customIconUrl) {
    return (
      <div className={`${className} bg-[#09090b] relative overflow-hidden`}>
        <SafeImage
          src={server.customIconUrl}
          alt={server.name}
          fallbackGradient="from-[#1e1b4b] via-[#312e81] to-[#0f172a]"
          fallbackLabel={server.shortCode}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 ring-1 ring-inset ring-white/15 pointer-events-none" />
      </div>
    );
  }

  switch (server.iconStyle) {
    case 'jmt':
      return (
        <div className={`${className} bg-gradient-to-br from-[#0d111a] via-[#090b12] to-[#020305] flex flex-col items-center justify-center relative overflow-hidden`}>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(59,130,246,0.42),transparent_68%)]" />
          <div className="absolute inset-y-0 left-2 w-1 bg-gradient-to-b from-white via-sky-200 to-white/40 opacity-85" />
          <div className="absolute inset-y-0 right-2 w-1 bg-gradient-to-b from-white via-sky-200 to-white/40 opacity-85" />
          <span className="z-10 px-1.5 py-0.5 rounded-md bg-gradient-to-br from-blue-500 via-blue-600 to-indigo-700 text-white font-display font-black text-[9.5px] tracking-tighter shadow-[0_2px_10px_rgba(37,99,235,0.8)] border border-white/25">
            JMT
          </span>
        </div>
      );
    case 'hoyoverse':
      return (
        <div className={`${className} bg-gradient-to-br from-pink-200 via-sky-200 to-purple-200 relative overflow-hidden`}>
          <SafeImage
            src={GENERATED_ASSETS.hoyoverseIcon}
            alt="HoYoverse Oficial"
            className="w-full h-full object-cover"
          />
          <span className="absolute bottom-0 inset-x-0 bg-black/75 text-[6px] font-extrabold tracking-wider text-white text-center py-[1px] backdrop-blur-[1px]">
            HOYOVERSE
          </span>
        </div>
      );
    case 'mtg':
      return (
        <div className={`${className} bg-gradient-to-br from-sky-400 via-slate-900 to-orange-600 flex items-center justify-center relative overflow-hidden`}>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.35),transparent_58%)]" />
          <svg viewBox="0 0 24 24" className="w-6 h-6 text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.75)] relative z-10" fill="currentColor">
            <path d="M12 2L9 10l-4-2 3 11h8l3-11-4 2-3-8z" />
          </svg>
        </div>
      );
    case 'zn':
      return (
        <div className={`${className} bg-[#140407] relative overflow-hidden`}>
          <SafeImage
            src={GENERATED_ASSETS.zenithIcon}
            alt={server.name}
            fallbackGradient="from-red-950 via-[#1a050a] to-black"
            fallbackLabel="Zn"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-white/10 pointer-events-none" />
          <div className="absolute inset-0 ring-1 ring-inset ring-red-400/25 pointer-events-none" />
        </div>
      );
    case 'tnu':
      return (
        <div className={`${className} bg-gradient-to-br from-[#0a2342] via-[#051426] to-[#020812] flex items-center justify-center relative overflow-hidden`}>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(56,189,248,0.48),transparent_65%)]" />
          <span className="relative z-10 font-display font-black text-[13px] tracking-tight text-sky-100 drop-shadow-[0_0_12px_rgba(56,189,248,0.95)]">
            TNU
          </span>
          <div className="absolute inset-0 ring-1 ring-inset ring-sky-400/30 pointer-events-none" />
        </div>
      );
    case 'b':
      return (
        <div className={`${className} bg-gradient-to-br from-fuchsia-500 via-amber-400 to-cyan-400 flex items-center justify-center relative overflow-hidden`}>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_20%,rgba(255,255,255,0.4),transparent_55%)]" />
          <span className="relative z-10 font-display font-black text-2xl text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.45)]">
            B
          </span>
        </div>
      );
    case 'imperio':
      return (
        <div className={`${className} bg-gradient-to-br from-[#1b3b82] via-[#0f2454] to-[#060f24] flex flex-col items-center justify-center relative overflow-hidden`}>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(251,191,36,0.22),transparent_60%)]" />
          <svg viewBox="0 0 24 24" className="w-4.5 h-4.5 text-amber-300 drop-shadow-[0_0_8px_rgba(251,191,36,0.85)] relative z-10" fill="currentColor">
            <path d="M3 18h18v2H3v-2zm0-2l2-9 4.5 4L12 5l2.5 6L19 7l2 9H3z" />
          </svg>
          <span className="relative z-10 text-[7px] font-extrabold tracking-wider text-sky-100 mt-0.5">IMPERIO</span>
          <div className="absolute inset-0 ring-1 ring-inset ring-sky-400/30 pointer-events-none" />
        </div>
      );
    case 'fl':
      return (
        <div className={`${className} bg-gradient-to-br from-[#062840] via-[#031525] to-[#010b14] flex items-center justify-center relative overflow-hidden`}>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_25%,rgba(34,211,238,0.45),transparent_65%)]" />
          <span className="relative z-10 font-display font-black text-xl text-cyan-100 drop-shadow-[0_0_12px_rgba(34,211,238,0.95)]">
            FL
          </span>
          <div className="absolute inset-0 ring-1 ring-inset ring-cyan-400/30 pointer-events-none" />
        </div>
      );
    case 'au':
      return (
        <div className={`${className} bg-gradient-to-br from-[#450a0a] via-[#2b0404] to-[#0f0202] flex items-center justify-center relative overflow-hidden`}>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_25%,rgba(248,113,113,0.4),transparent_65%)]" />
          <span className="relative z-10 font-display font-black text-lg text-red-200 tracking-tighter drop-shadow">
            AU
          </span>
          <div className="absolute inset-0 ring-1 ring-inset ring-red-500/30 pointer-events-none" />
        </div>
      );
    case 'zevr':
      return (
        <div className={`${className} bg-gradient-to-br from-sky-400 via-blue-600 to-indigo-900 flex flex-col items-center justify-center relative overflow-hidden`}>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_20%,rgba(255,255,255,0.35),transparent_55%)]" />
          <span className="relative z-10 font-display font-black italic text-[12px] text-white leading-none drop-shadow">ZEVR</span>
          <span className="relative z-10 text-[6px] text-sky-100 uppercase tracking-tight font-bold">Uncopy</span>
        </div>
      );
    case 'slbr':
      return (
        <div className={`${className} bg-gradient-to-br from-fuchsia-600 via-purple-700 to-cyan-500 flex items-center justify-center relative overflow-hidden`}>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_20%,rgba(255,255,255,0.35),transparent_60%)]" />
          <span className="relative z-10 font-display font-black text-[12px] text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.45)]">
            SLBR
          </span>
        </div>
      );
    case 'rebo':
      return (
        <div className={`${className} bg-zinc-900 relative overflow-hidden border border-amber-500/45`}>
          <SafeImage
            src={GENERATED_ASSETS.reboIcon}
            alt="REBO Uncopylocked"
            className="w-full h-full object-cover"
          />
        </div>
      );
    case 'arrow':
      return (
        <div className={`${className} bg-gradient-to-br from-[#14141c] via-[#09090d] to-[#040406] flex items-center justify-center relative overflow-hidden`}>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(255,255,255,0.22),transparent_65%)]" />
          <svg viewBox="0 0 24 24" className="w-6 h-6 text-white drop-shadow-[0_0_8px_rgba(255,255,255,0.6)] relative z-10" fill="currentColor">
            <path d="M12 4L4 19l8-4 8 4L12 4zm0 5.5l2.5 5-2.5-1.2-2.5 1.2 2.5-5z" />
          </svg>
        </div>
      );
    default:
      return (
        <div
          className={`${className} flex items-center justify-center font-display font-bold text-white text-base relative overflow-hidden`}
          style={{
            background: `linear-gradient(135deg, ${server.accentColor || '#5865F2'} 0%, #11121a 100%)`,
          }}
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.28),transparent_60%)]" />
          <span className={`relative z-10 drop-shadow ${server.customEmoji ? 'text-2xl leading-none' : ''}`}>
            {server.customEmoji || server.shortCode}
          </span>
        </div>
      );
  }
};

export const getNameplateArtworkUrl = (nameplate: NameplateId): string | null => {
  switch (nameplate) {
    case 'kintsugi-oro':
    case 'kintsugi-basalto':
      return STUDIO_BANNERS.kintsugi;
    case 'eclipse-plata':
    case 'eclipse-nebula':
      return STUDIO_BANNERS.eclipse;
    case 'sakura-tinta':
    case 'sakura-niebla':
      return STUDIO_BANNERS.sakura;
    case 'chronos-titanio':
      return STUDIO_BANNERS.chronos;
    case 'carmesi-seda':
      return STUDIO_BANNERS.carmesi;
    case 'obsidiana-onix':
    case 'amatista-real':
      return STUDIO_BANNERS.atelier;
    case 'negro-puro':
      return STUDIO_BANNERS.oled;
    case 'zafiro-minimal':
      return STUDIO_BANNERS.zafiro;
    case 'esmeralda-mate':
      return STUDIO_BANNERS.esmeralda;
    case 'plata-suiza':
      return STUDIO_BANNERS.platino;
    default:
      return null;
  }
};

/* Full seamless studio gradient strip for Collector Nameplates */
export const NameplateStripBackground: React.FC<{
  nameplate: NameplateId;
  accentColor?: string;
}> = ({ nameplate, accentColor }) => {
  if (nameplate === 'none') return null;

  const paletteMap: Record<Exclude<NameplateId, 'none'>, { bg: string; highlight: string }> = {
    'kintsugi-oro': {
      bg: 'linear-gradient(90deg, #13110e 0%, #2b210b 52%, #b45309 100%)',
      highlight: accentColor || 'rgba(251, 191, 36, 0.36)',
    },
    'kintsugi-basalto': {
      bg: 'linear-gradient(90deg, #101012 0%, #26221b 55%, #5c4b23 100%)',
      highlight: accentColor || 'rgba(253, 230, 138, 0.25)',
    },
    'eclipse-plata': {
      bg: 'linear-gradient(90deg, #0b0e1c 0%, #1a224d 55%, #4338ca 100%)',
      highlight: accentColor || 'rgba(165, 180, 252, 0.34)',
    },
    'eclipse-nebula': {
      bg: 'linear-gradient(90deg, #0e0a1d 0%, #2b1654 55%, #6d28d9 100%)',
      highlight: accentColor || 'rgba(192, 132, 252, 0.36)',
    },
    'sakura-tinta': {
      bg: 'linear-gradient(90deg, #130c14 0%, #34162b 58%, #9d174d 100%)',
      highlight: accentColor || 'rgba(244, 114, 182, 0.32)',
    },
    'sakura-niebla': {
      bg: 'linear-gradient(90deg, #fdf2f8 0%, #fbcfe8 55%, #f472b6 100%)',
      highlight: accentColor || 'rgba(255, 255, 255, 0.55)',
    },
    'chronos-titanio': {
      bg: 'linear-gradient(90deg, #0a1018 0%, #112a3e 55%, #0284c7 100%)',
      highlight: accentColor || 'rgba(56, 189, 248, 0.36)',
    },
    'carmesi-seda': {
      bg: 'linear-gradient(90deg, #13070a 0%, #3d0c18 55%, #be123c 100%)',
      highlight: accentColor || 'rgba(251, 113, 133, 0.34)',
    },
    'obsidiana-onix': {
      bg: 'linear-gradient(90deg, #09090c 0%, #18181f 55%, #27272f 100%)',
      highlight: accentColor || 'rgba(228, 228, 231, 0.2)',
    },
    'amatista-real': {
      bg: 'linear-gradient(90deg, #110b1c 0%, #2e1754 55%, #7e22ce 100%)',
      highlight: accentColor || 'rgba(192, 132, 252, 0.32)',
    },
    'negro-puro': {
      bg: 'linear-gradient(90deg, #040406 0%, #0d0d12 60%, #16161d 100%)',
      highlight: accentColor || 'rgba(255, 255, 255, 0.16)',
    },
    'zafiro-minimal': {
      bg: 'linear-gradient(90deg, #061224 0%, #0c2a4d 58%, #0284c7 100%)',
      highlight: accentColor || 'rgba(56, 189, 248, 0.3)',
    },
    'esmeralda-mate': {
      bg: 'linear-gradient(90deg, #05140f 0%, #063024 58%, #059669 100%)',
      highlight: accentColor || 'rgba(52, 211, 153, 0.3)',
    },
    'plata-suiza': {
      bg: 'linear-gradient(90deg, #0f172a 0%, #334155 58%, #64748b 100%)',
      highlight: accentColor || 'rgba(226, 232, 240, 0.32)',
    },
  };

  const spec = paletteMap[nameplate] || {
    bg: 'linear-gradient(90deg, rgba(12,13,18,0.92) 0%, rgba(99,102,241,0.28) 55%, rgba(236,72,153,0.22) 100%)',
    highlight: 'rgba(255,255,255,0.2)',
  };

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      <div className="w-full h-full" style={{ background: spec.bg }} />
      <div
        className="absolute inset-y-0 right-0 w-1/2 opacity-60"
        style={{ background: `radial-gradient(circle at 85% 50%, ${spec.highlight}, transparent 70%)` }}
      />
      <div className="absolute inset-x-0 top-0 h-[1px] bg-white/20" />
    </div>
  );
};

export const NameplateRowDecor: React.FC<{ nameplate: NameplateId }> = ({ nameplate }) => {
  if (nameplate === 'none') return null;

  if (nameplate === 'kintsugi-oro' || nameplate === 'kintsugi-basalto') {
    const tone = nameplate === 'kintsugi-basalto' ? '#fde68a' : '#fbbf24';
    return (
      <svg viewBox="0 0 36 32" className="w-8 h-7 shrink-0 z-10 anim-holo-glow">
        <circle cx="18" cy="16" r="9.5" fill="#181207" stroke={tone} strokeWidth="1.8" />
        <path d="M12 19 L17 15 L20 11 L24 14" fill="none" stroke="#fef08a" strokeWidth="1.5" strokeLinecap="round" />
        <polygon points="18,12 22,16 18,20 14,16" fill={tone} />
      </svg>
    );
  }

  if (nameplate === 'eclipse-plata' || nameplate === 'eclipse-nebula') {
    const tone = nameplate === 'eclipse-nebula' ? '#c084fc' : '#818cf8';
    return (
      <svg viewBox="0 0 36 32" className="w-8 h-7 shrink-0 z-10 anim-float">
        <circle cx="18" cy="16" r="10" fill="none" stroke={tone} strokeWidth="1.4" strokeDasharray="3 3" />
        <path d="M21 9 A7.5 7.5 0 1 0 21 23 A5.8 5.8 0 1 1 21 9 Z" fill="#e0e7ff" />
      </svg>
    );
  }

  if (nameplate === 'sakura-tinta' || nameplate === 'sakura-niebla') {
    const petal = nameplate === 'sakura-niebla' ? '#be185d' : '#f472b6';
    return (
      <svg viewBox="0 0 36 32" className="w-8 h-7 shrink-0 z-10 anim-sway">
        <circle cx="18" cy="10.5" r="3.6" fill={petal} />
        <circle cx="12.5" cy="15.5" r="3.6" fill={petal} />
        <circle cx="23.5" cy="15.5" r="3.6" fill={petal} />
        <circle cx="15" cy="21" r="3.6" fill={petal} />
        <circle cx="21" cy="21" r="3.6" fill={petal} />
        <circle cx="18" cy="16" r="2.2" fill="#fde047" />
      </svg>
    );
  }

  if (nameplate === 'chronos-titanio' || nameplate === 'zafiro-minimal') {
    return (
      <svg viewBox="0 0 36 32" className="w-8 h-7 shrink-0 z-10 anim-holo-glow">
        <polygon points="18,5 28,16 18,27 8,16" fill="#08121f" stroke="#38bdf8" strokeWidth="1.8" />
        <polygon points="18,10 23,16 18,22 13,16" fill="#bae6fd" />
      </svg>
    );
  }

  if (nameplate === 'carmesi-seda') {
    return (
      <svg viewBox="0 0 36 32" className="w-8 h-7 shrink-0 z-10 anim-ember">
        <path d="M9 24 L25 8" stroke="#fda4af" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M12 26 L28 11" stroke="#f43f5e" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="24" cy="10" r="2.4" fill="#ffe4e6" />
      </svg>
    );
  }

  if (nameplate === 'amatista-real') {
    return (
      <svg viewBox="0 0 36 32" className="w-8 h-7 shrink-0 z-10 anim-twinkle">
        <polygon points="18,6 26,16 18,26 10,16" fill="#1e1033" stroke="#c084fc" strokeWidth="1.7" />
        <circle cx="18" cy="16" r="2.6" fill="#f3e8ff" />
      </svg>
    );
  }

  if (nameplate === 'esmeralda-mate') {
    return (
      <svg viewBox="0 0 36 32" className="w-8 h-7 shrink-0 z-10">
        <rect x="11" y="9" width="14" height="14" rx="3" transform="rotate(45 18 16)" fill="#062c22" stroke="#34d399" strokeWidth="1.6" />
        <circle cx="18" cy="16" r="2.4" fill="#a7f3d0" />
      </svg>
    );
  }

  if (nameplate === 'plata-suiza') {
    return (
      <svg viewBox="0 0 36 32" className="w-8 h-7 shrink-0 z-10">
        <circle cx="18" cy="16" r="9" fill="#1e293b" stroke="#e2e8f0" strokeWidth="1.6" />
        <circle cx="18" cy="16" r="3" fill="#f8fafc" />
      </svg>
    );
  }

  if (nameplate === 'negro-puro') {
    return (
      <svg viewBox="0 0 32 32" className="w-7 h-7 shrink-0 z-10">
        <circle cx="16" cy="16" r="8" fill="#09090c" stroke="#71717a" strokeWidth="1.4" />
        <circle cx="16" cy="16" r="2.2" fill="#e4e4e7" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 32 32" className="w-7 h-7 shrink-0 z-10 anim-twinkle">
      <polygon points="16,5 25,16 16,27 7,16" fill="#18181b" stroke="#e4e4e7" strokeWidth="1.6" />
      <circle cx="16" cy="16" r="2.4" fill="#ffffff" />
    </svg>
  );
};

export const PROFILE_EFFECT_META: Record<
  Exclude<ProfileEffectId, 'none'>,
  {
    title: string;
    primary: string;
    secondary: string;
    artUrl?: string;
    particles: 'sparks' | 'slashes' | 'embers' | 'petals' | 'lightning' | 'horror' | 'cyber';
  }
> = {
  sparks: {
    title: 'CHISPAS ESTELARES',
    primary: '#38bdf8',
    secondary: '#fde047',
    particles: 'sparks',
  },
  cyber: {
    title: 'LLUVIA DE TITANIO',
    primary: '#22d3ee',
    secondary: '#818cf8',
    particles: 'cyber',
  },
  crimson: {
    title: 'SEDA CARMESÍ',
    primary: '#ef4444',
    secondary: '#fb7185',
    particles: 'embers',
  },
  'kintsugi-oro': {
    title: 'KINTSUGI LÍQUIDO',
    primary: '#fbbf24',
    secondary: '#fef08a',
    particles: 'sparks',
  },
  'eclipse-corona': {
    title: 'CORONA DEL ECLIPSE',
    primary: '#818cf8',
    secondary: '#c084fc',
    particles: 'sparks',
  },
  'sakura-sumi': {
    title: 'PÉTALOS SUMI-E',
    primary: '#f472b6',
    secondary: '#fbcfe8',
    particles: 'petals',
  },
  'chronos-refraccion': {
    title: 'REFRACCIÓN CHRONOS',
    primary: '#38bdf8',
    secondary: '#bae6fd',
    particles: 'lightning',
  },
  'carmesi-brasas': {
    title: 'FILO Y BRASAS',
    primary: '#f43f5e',
    secondary: '#fb923c',
    particles: 'slashes',
  },
  'aurora-violeta': {
    title: 'AURORA PRIMORDIAL',
    primary: '#c084fc',
    secondary: '#f472b6',
    particles: 'sparks',
  },
  'obsidiana-prisma': {
    title: 'PRISMA DE OBSIDIANA',
    primary: '#e4e4e7',
    secondary: '#71717a',
    particles: 'cyber',
  },
  'brisa-jade': {
    title: 'BRISA DE JADE',
    primary: '#34d399',
    secondary: '#a7f3d0',
    particles: 'petals',
  },
  'lluvia-estelar': {
    title: 'LLUVIA ESTELAR',
    primary: '#e2e8f0',
    secondary: '#818cf8',
    particles: 'sparks',
  },
  'pulso-blurple': {
    title: 'PULSO BLURPLE',
    primary: '#5865F2',
    secondary: '#c7d2fe',
    particles: 'cyber',
  },
  'destello-platino': {
    title: 'DESTELLO PLATINO',
    primary: '#f8fafc',
    secondary: '#94a3b8',
    particles: 'sparks',
  },
};

export const ProfileEffectAnimationOverlay: React.FC<{
  effect?: ProfileEffectId;
  playKey?: number | string;
  className?: string;
  fullscreen?: boolean;
}> = ({ effect, playKey = 0, className = '', fullscreen = false }) => {
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!effect || effect === 'none') {
      setPlaying(false);
      return;
    }
    setPlaying(true);
    const timer = setTimeout(() => {
      setPlaying(false);
    }, 3550);
    return () => clearTimeout(timer);
  }, [effect, playKey]);

  if (!effect || effect === 'none') return null;
  const meta = PROFILE_EFFECT_META[effect];
  if (!meta) return null;

  const particlesList = fullscreen
    ? [
        { left: '14%', top: '18%', size: 22, delay: 0.05, rot: 12 },
        { left: '28%', top: '68%', size: 24, delay: 0.18, rot: -18 },
        { left: '44%', top: '24%', size: 20, delay: 0.12, rot: 25 },
        { left: '62%', top: '16%', size: 26, delay: 0.0, rot: 14 },
        { left: '78%', top: '34%', size: 28, delay: 0.15, rot: -22 },
        { left: '88%', top: '22%', size: 22, delay: 0.3, rot: 35 },
        { left: '54%', top: '52%', size: 24, delay: 0.4, rot: -15 },
        { left: '72%', top: '68%', size: 26, delay: 0.2, rot: 28 },
        { left: '91%', top: '58%', size: 21, delay: 0.45, rot: -30 },
        { left: '18%', top: '42%', size: 23, delay: 0.28, rot: 18 },
        { left: '36%', top: '82%', size: 20, delay: 0.36, rot: -24 },
        { left: '84%', top: '80%', size: 24, delay: 0.25, rot: 20 },
      ]
    : [
        { left: '62%', top: '18%', size: 13, delay: 0, rot: 14 },
        { left: '78%', top: '34%', size: 15, delay: 0.15, rot: -22 },
        { left: '88%', top: '22%', size: 11, delay: 0.3, rot: 35 },
        { left: '54%', top: '44%', size: 12, delay: 0.45, rot: -15 },
        { left: '72%', top: '56%', size: 14, delay: 0.2, rot: 28 },
        { left: '91%', top: '48%', size: 11, delay: 0.5, rot: -30 },
        { left: '44%', top: '24%', size: 10, delay: 0.35, rot: 10 },
      ];

  const overlayContent = (
    <AnimatePresence>
      {playing && (
        <motion.div
          key={`${effect}-${playKey}`}
          initial={{ opacity: 0, scale: fullscreen ? 1.02 : 0.96 }}
          animate={{
            opacity: [0, 1, 1, 0],
            scale: fullscreen ? [1.02, 1, 1.01, 1.03] : [0.96, 1, 1.01, 1.04],
          }}
          exit={{ opacity: 0 }}
          transition={{
            duration: 3.45,
            times: [0, 0.13, 0.74, 1],
            ease: 'easeInOut',
          }}
          className={
            fullscreen
              ? `fixed inset-0 pointer-events-none overflow-hidden z-[120] ${className}`
              : `absolute inset-0 pointer-events-none overflow-hidden z-20 ${className}`
          }
        >
          {/* Ambient theme radial glow */}
          <div
            className="absolute inset-0"
            style={{
              background: fullscreen
                ? `radial-gradient(circle at 50% 42%, ${meta.primary}62 0%, ${meta.secondary}3c 44%, rgba(6,7,11,0.35) 100%)`
                : `radial-gradient(circle at 76% 24%, ${meta.primary}48 0%, ${meta.secondary}26 42%, transparent 78%)`,
            }}
          />

          {/* Studio artwork entrance sweep */}
          {meta.artUrl && (
            <motion.img
              src={meta.artUrl}
              alt=""
              referrerPolicy="no-referrer"
              initial={{ x: fullscreen ? 40 : 26, scale: 1.15, opacity: 0 }}
              animate={{
                x: fullscreen ? [40, 0, -10] : [26, 0, -6],
                scale: [1.16, 1.14, 1.18],
                opacity: fullscreen ? [0, 0.85, 0.7] : [0, 0.88, 0.78],
              }}
              transition={{ duration: 2.6, ease: 'easeOut' }}
              className="absolute inset-0 w-full h-full object-cover object-center mix-blend-screen"
              style={{
                maskImage: fullscreen
                  ? 'radial-gradient(ellipse 92% 90% at 50% 46%, black 28%, rgba(0,0,0,0.55) 68%, transparent 96%)'
                  : 'radial-gradient(ellipse 80% 85% at 78% 35%, black 22%, rgba(0,0,0,0.45) 58%, transparent 88%)',
                WebkitMaskImage: fullscreen
                  ? 'radial-gradient(ellipse 92% 90% at 50% 46%, black 28%, rgba(0,0,0,0.55) 68%, transparent 96%)'
                  : 'radial-gradient(ellipse 80% 85% at 78% 35%, black 22%, rgba(0,0,0,0.45) 58%, transparent 88%)',
              }}
            />
          )}

          {/* Diagonal energy slash / beam flash on entry */}
          <motion.div
            initial={{ x: '-120%', opacity: 0 }}
            animate={{ x: ['-120%', '135%'], opacity: [0, 0.85, 0] }}
            transition={{ duration: 1.15, ease: 'easeOut' }}
            className="absolute inset-y-0 w-1/2 -skew-x-12"
            style={{
              background: `linear-gradient(90deg, transparent, ${meta.primary}55, #ffffff70, ${meta.secondary}45, transparent)`,
            }}
          />

          {/* Kinetic particle system matching effect style */}
          {meta.particles === 'slashes' && (
            <svg
              viewBox="0 0 400 260"
              preserveAspectRatio={fullscreen ? 'none' : 'xMidYMid meet'}
              className="absolute inset-0 w-full h-full"
            >
              <motion.path
                d="M 40 210 Q 190 105 390 25"
                fill="none"
                stroke={meta.primary}
                strokeWidth="6"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: [0, 1, 1], opacity: [0, 1, 0] }}
                transition={{ duration: 1.5, times: [0, 0.35, 1] }}
              />
              <motion.path
                d="M 85 240 Q 245 140 395 75"
                fill="none"
                stroke="#ffffff"
                strokeWidth="3"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: [0, 1, 1], opacity: [0, 0.95, 0] }}
                transition={{ duration: 1.5, delay: 0.14, times: [0, 0.35, 1] }}
              />
              <motion.path
                d="M 10 130 Q 180 45 360 12"
                fill="none"
                stroke={meta.secondary}
                strokeWidth="4"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: [0, 1, 1], opacity: [0, 0.9, 0] }}
                transition={{ duration: 1.4, delay: 0.25, times: [0, 0.35, 1] }}
              />
            </svg>
          )}

          {meta.particles === 'lightning' && (
            <svg
              viewBox="0 0 400 260"
              preserveAspectRatio={fullscreen ? 'none' : 'xMidYMid meet'}
              className="absolute inset-0 w-full h-full"
            >
              <motion.path
                d="M 290 8 L 255 72 L 288 86 L 235 162"
                fill="none"
                stroke={meta.primary}
                strokeWidth="4.5"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: [0, 1, 1], opacity: [0, 1, 0] }}
                transition={{ duration: 1.2, repeat: 1, repeatDelay: 0.25 }}
              />
              <motion.path
                d="M 140 16 L 105 92 L 136 108 L 86 214"
                fill="none"
                stroke={meta.secondary}
                strokeWidth="4"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: [0, 1, 1], opacity: [0, 0.95, 0] }}
                transition={{ duration: 1.15, delay: 0.18, repeat: 1, repeatDelay: 0.25 }}
              />
              <motion.circle
                cx={fullscreen ? '200' : '315'}
                cy={fullscreen ? '120' : '70'}
                r={fullscreen ? '38' : '26'}
                fill={meta.primary}
                initial={{ scale: 0.4, opacity: 0.7 }}
                animate={{ scale: [0.4, 1.5, 2.2], opacity: [0.7, 0.35, 0] }}
                transition={{ duration: 1.4, repeat: 1 }}
              />
            </svg>
          )}

          {(meta.particles === 'embers' ||
            meta.particles === 'sparks' ||
            meta.particles === 'petals' ||
            meta.particles === 'cyber' ||
            meta.particles === 'horror') && (
            <div className="absolute inset-0 pointer-events-none">
              {particlesList.map((dot, idx) => {
                const tone = idx % 2 === 0 ? meta.primary : meta.secondary;
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 16, scale: 0.4, rotate: dot.rot }}
                    animate={{
                      opacity: [0, 1, 0.9, 0],
                      y: meta.particles === 'petals' ? [0, 48, 96] : [22, -24, -64],
                      x: meta.particles === 'petals' ? [0, -18, -36] : [0, 8, -6],
                      scale: [0.4, 1.2, 0.72],
                      rotate:
                        meta.particles === 'petals'
                          ? [dot.rot, dot.rot + 45, dot.rot + 95]
                          : [0, 15, 0],
                    }}
                    transition={{ duration: 2.45, delay: dot.delay, ease: 'easeOut' }}
                    className="absolute"
                    style={{
                      left: dot.left,
                      top: dot.top,
                      filter: `drop-shadow(0 0 10px ${tone})`,
                    }}
                  >
                    {meta.particles === 'petals' ? (
                      <svg width={dot.size} height={dot.size} viewBox="0 0 20 20">
                        <path d="M10 1 C15 5 17 13 10 19 C3 13 5 5 10 1 Z" fill={tone} />
                      </svg>
                    ) : meta.particles === 'sparks' ? (
                      <svg width={dot.size} height={dot.size} viewBox="0 0 20 20">
                        <path
                          d="M10 0 L12.5 7.5 L20 10 L12.5 12.5 L10 20 L7.5 12.5 L0 10 L7.5 7.5 Z"
                          fill={tone}
                        />
                      </svg>
                    ) : meta.particles === 'horror' ? (
                      <svg width={dot.size + 4} height={dot.size} viewBox="0 0 24 16">
                        <ellipse
                          cx="12"
                          cy="8"
                          rx="10"
                          ry="5"
                          fill="#ffffff"
                          stroke="#09090b"
                          strokeWidth="1.2"
                        />
                        <circle cx="12" cy="8" r="2.8" fill="#09090b" />
                      </svg>
                    ) : meta.particles === 'cyber' ? (
                      <span
                        className="block rounded-full"
                        style={{
                          width: fullscreen ? 3.5 : 2.5,
                          height: dot.size * 1.9,
                          background: `linear-gradient(180deg, #ffffff, ${tone}, transparent)`,
                        }}
                      />
                    ) : (
                      <svg width={dot.size} height={dot.size + 4} viewBox="0 0 16 20">
                        <path d="M8 1 Q14 9 8 19 Q2 9 8 1 Z" fill={tone} />
                        <circle cx="8" cy="12" r="2.2" fill="#ffffff" />
                      </svg>
                    )}
                  </motion.div>
                );
              })}
            </div>
          )}

          {/* Stylized Effect Title Signature */}
          <motion.div
            initial={{ opacity: 0, x: 18 }}
            animate={{ opacity: [0, 0.95, 0.9, 0], x: [18, 0, -4, -10] }}
            transition={{ duration: 2.8, times: [0, 0.16, 0.72, 1], ease: 'easeOut' }}
            className={
              fullscreen
                ? 'absolute top-12 inset-x-6 z-10 text-center'
                : 'absolute top-3.5 right-4 z-10 text-right'
            }
          >
            <span
              className={
                fullscreen
                  ? 'inline-block font-display font-black text-2xl sm:text-4xl tracking-widest uppercase drop-shadow-[0_4px_18px_rgba(0,0,0,0.95)]'
                  : 'inline-block font-display font-black text-base sm:text-xl tracking-wider uppercase drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)]'
              }
              style={{
                color: '#ffffff',
                textShadow: `0 0 22px ${meta.primary}, 0 3px 10px rgba(0,0,0,0.95)`,
              }}
            >
              {meta.title}
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  if (fullscreen && typeof document !== 'undefined') {
    return createPortal(overlayContent, document.body);
  }
  return overlayContent;
};

export const WumpusNitroFly: React.FC = () => (
  <svg viewBox="0 0 140 120" className="w-28 h-24 shrink-0 anim-float" aria-hidden="true">
    <path d="M12 36 Q26 24 44 34 Q58 24 70 36 Z" fill="#a855f7" opacity="0.35" />
    <path d="M62 85 Q76 74 96 84 Q108 75 120 86 Z" fill="#a855f7" opacity="0.3" />
    <path d="M84 44 L126 16 L112 44 L132 48 L96 62 Z" fill="#e2e8f0" />
    <path d="M84 48 L118 28 L108 46 Z" fill="#cbd5e1" />
    <ellipse cx="66" cy="64" rx="22" ry="26" fill="#7c93e6" />
    <path d="M46 46 Q66 26 86 46 L86 58 Q66 64 46 58 Z" fill="#ffffff" />
    <rect x="44" y="42" width="32" height="16" rx="8" fill="#1e293b" />
    <circle cx="54" cy="50" r="2.5" fill="#38bdf8" />
    <circle cx="67" cy="50" r="2.5" fill="#38bdf8" />
    <ellipse cx="52" cy="62" rx="11" ry="8" fill="#a5b4fc" />
    <circle cx="48" cy="62" r="2" fill="#4338ca" />
    <circle cx="55" cy="62" r="2" fill="#4338ca" />
    <path d="M84 68 L108 82 L88 86 Z" fill="#fb923c" />
  </svg>
);

export const WumpusScooter: React.FC = () => (
  <svg viewBox="0 0 140 120" className="w-28 h-24 shrink-0 anim-float" aria-hidden="true">
    <path d="M18 32 Q36 22 52 34 Z" fill="#1d4ed8" opacity="0.35" />
    <circle cx="48" cy="94" r="14" fill="#1e293b" stroke="#94a3b8" strokeWidth="4" />
    <circle cx="94" cy="94" r="12" fill="#1e293b" stroke="#94a3b8" strokeWidth="4" />
    <path d="M44 74 Q68 68 88 88 L46 88 Z" fill="#f97316" />
    <line x1="56" y1="42" x2="48" y2="80" stroke="#e2e8f0" strokeWidth="5" strokeLinecap="round" />
    <ellipse cx="76" cy="58" rx="18" ry="20" fill="#7c93e6" />
    <path d="M58 44 Q76 24 94 44 Z" fill="#f8fafc" />
    <ellipse cx="64" cy="52" rx="10" ry="7" fill="#a5b4fc" />
    <circle cx="60" cy="52" r="1.8" fill="#4338ca" />
    <circle cx="67" cy="52" r="1.8" fill="#4338ca" />
    <line x1="102" y1="62" x2="102" y2="88" stroke="#e2e8f0" strokeWidth="2.5" />
    <polygon points="102,62 120,68 102,74" fill="#fb923c" />
  </svg>
);
