import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  Check,
  ChevronRight,
  Crown,
  Eye,
  Gift,
  Heart,
  Image as ImageIcon,
  Layers,
  Lock,
  Menu,
  RotateCcw,
  Search,
  Sparkles,
  Store,
  Volume2,
  X,
} from 'lucide-react';
import { BadgeArtwork } from './BadgesView';
import { playVoiceEntryEffect } from '../utils/soundEffects';
import {
  DirectMessageThread,
  NameplateId,
  ProfileFrameId,
  ShopBundle,
  ShopCollectionId,
  UserProfile,
} from '../types/discord';
import {
  AvatarDecorationRing,
  CollectorAvatarCore,
  GENERATED_ASSETS,
  NameplateRowDecor,
  NameplateStripBackground,
  OrbsCrystalIcon,
  ProfileEffectAnimationOverlay,
  ProfileFrameArtwork,
  SafeImage,
  UserAvatar,
} from './DiscordArt';
import { STUDIO_BANNERS } from '../data/discordData';

interface ShopViewProps {
  user: UserProfile;
  bundles: ShopBundle[];
  dms: DirectMessageThread[];
  wishlistIds: string[];
  ownedBundleIds: string[];
  selectedBundle: ShopBundle | null;
  onSelectBundle: (bundle: ShopBundle | null) => void;
  onToggleWishlist: (bundleId: string) => void;
  onBuyBundle: (bundle: ShopBundle, useOrbs: boolean) => void;
  onEquipBundle: (bundle: ShopBundle) => void;
  onGiftBundle: (bundle: ShopBundle, recipientId: string, recipientName: string) => void;
  onBack: () => void;
  isOwner?: boolean;
  onOpenOwnerPanel?: () => void;
}

const getBundleArtUrl = (variant: ShopBundle['artVariant']): string | null => {
  switch (variant) {
    case 'atelier':
      return STUDIO_BANNERS.atelier;
    case 'kintsugi':
      return STUDIO_BANNERS.kintsugi;
    case 'eclipse':
      return STUDIO_BANNERS.eclipse;
    case 'sakura':
      return STUDIO_BANNERS.sakura;
    case 'chronos':
      return STUDIO_BANNERS.chronos;
    case 'carmesi':
    case 'studio-carmesi':
      return STUDIO_BANNERS.carmesi;
    case 'studio-oled':
      return STUDIO_BANNERS.oled;
    case 'studio-dusk':
      return STUDIO_BANNERS.dusk;
    case 'studio-titanio':
      return STUDIO_BANNERS.titanio;
    case 'studio-zafiro':
      return STUDIO_BANNERS.zafiro;
    case 'studio-esmeralda':
      return STUDIO_BANNERS.esmeralda;
    case 'studio-arena':
      return STUDIO_BANNERS.arena;
    case 'studio-platino':
      return STUDIO_BANNERS.platino;
    default:
      return null;
  }
};

const needsEdgeCrop = (_url: string | null) => false;

interface BundleThemeMeta {
  gradient: string;
  glow: string;
  stageBg: string;
}

const getBundleTheme = (variant: ShopBundle['artVariant']): BundleThemeMeta => {
  switch (variant) {
    case 'atelier':
      return {
        gradient: 'from-[#181228] via-[#0e0f17] to-[#08080c]',
        glow: 'rgba(192, 132, 252, 0.36)',
        stageBg: '#0b0b12',
      };
    case 'kintsugi':
      return {
        gradient: 'from-[#221909] via-[#12100d] to-[#090807]',
        glow: 'rgba(245, 208, 97, 0.38)',
        stageBg: '#0d0b08',
      };
    case 'eclipse':
      return {
        gradient: 'from-[#121530] via-[#0c0e1c] to-[#07080d]',
        glow: 'rgba(129, 140, 248, 0.4)',
        stageBg: '#090a14',
      };
    case 'sakura':
      return {
        gradient: 'from-[#25131e] via-[#140e15] to-[#09080c]',
        glow: 'rgba(244, 114, 182, 0.34)',
        stageBg: '#100b10',
      };
    case 'chronos':
      return {
        gradient: 'from-[#091c28] via-[#0b131c] to-[#07090d]',
        glow: 'rgba(56, 189, 248, 0.4)',
        stageBg: '#070e15',
      };
    case 'carmesi':
      return {
        gradient: 'from-[#280b12] via-[#160a0e] to-[#080507]',
        glow: 'rgba(244, 63, 94, 0.42)',
        stageBg: '#100609',
      };
    case 'tema-cyber':
    case 'voz-warp':
      return {
        gradient: 'from-[#071f2e] via-[#0c1524] to-[#060b14]',
        glow: 'rgba(6, 182, 212, 0.42)',
        stageBg: '#08101c',
      };
    case 'tema-emerald':
      return {
        gradient: 'from-[#092419] via-[#0e1c16] to-[#060e0a]',
        glow: 'rgba(16, 185, 129, 0.4)',
        stageBg: '#0a1611',
      };
    case 'tema-crimson':
    case 'voz-bass':
      return {
        gradient: 'from-[#2e0b14] via-[#1e0f14] to-[#0c0608]',
        glow: 'rgba(225, 29, 72, 0.42)',
        stageBg: '#160a0e',
      };
    case 'voz-arcade':
      return {
        gradient: 'from-[#291a06] via-[#1a1207] to-[#0d0905]',
        glow: 'rgba(245, 158, 11, 0.42)',
        stageBg: '#120c05',
      };
    case 'voz-aurora':
    case 'insignia-pionero':
      return {
        gradient: 'from-[#1f1038] via-[#140d26] to-[#0a0814]',
        glow: 'rgba(168, 85, 247, 0.4)',
        stageBg: '#0f0a1c',
      };
    case 'studio-oled':
      return {
        gradient: 'from-[#141418] via-[#0a0a0d] to-[#040406]',
        glow: 'rgba(228, 228, 231, 0.24)',
        stageBg: '#070709',
      };
    case 'studio-dusk':
      return {
        gradient: 'from-[#312e81] via-[#171936] to-[#090a12]',
        glow: 'rgba(129, 140, 248, 0.36)',
        stageBg: '#0d0e1a',
      };
    case 'studio-titanio':
    case 'studio-platino':
      return {
        gradient: 'from-[#334155] via-[#1e293b] to-[#0a0d14]',
        glow: 'rgba(203, 213, 225, 0.32)',
        stageBg: '#0d111a',
      };
    case 'studio-zafiro':
      return {
        gradient: 'from-[#0c2a4d] via-[#0a1b33] to-[#060c18]',
        glow: 'rgba(56, 189, 248, 0.36)',
        stageBg: '#071222',
      };
    case 'studio-esmeralda':
      return {
        gradient: 'from-[#062c22] via-[#061d17] to-[#040c09]',
        glow: 'rgba(52, 211, 153, 0.34)',
        stageBg: '#061510',
      };
    case 'studio-arena':
      return {
        gradient: 'from-[#2e2318] via-[#1c1610] to-[#0d0a08]',
        glow: 'rgba(251, 191, 36, 0.3)',
        stageBg: '#14100b',
      };
    case 'studio-carmesi':
      return {
        gradient: 'from-[#3b0d17] via-[#1d080d] to-[#080405]',
        glow: 'rgba(244, 63, 94, 0.36)',
        stageBg: '#120609',
      };
    default:
      return {
        gradient: 'from-[#13141c] via-[#0c0d13] to-[#07080b]',
        glow: 'rgba(129, 140, 248, 0.28)',
        stageBg: '#0a0b10',
      };
  }
};

const getCategoryLabel = (category: ShopBundle['category']): string => {
  switch (category) {
    case 'destacado':
      return 'Edición Atelier';
    case 'marcos':
      return 'Marcos arquitectónicos';
    case 'decoraciones':
      return 'Decoraciones';
    case 'efectos':
      return 'Efectos de perfil';
    case 'placas':
      return 'Placas';
    case 'banners':
      return 'Banners de estudio';
    case 'personalizacion':
      return 'Personalización';
    default:
      return 'Atelier';
  }
};

interface CollectionMeta {
  id: ShopCollectionId;
  title: string;
  subtitle: string;
  backdropUrl: string;
  accentGradient: string;
  titleStyleClass: string;
}

const COLLECTION_META: Record<ShopCollectionId, CollectionMeta> = {
  kintsugi: {
    id: 'kintsugi',
    title: 'KINTSUGI IMPERIAL',
    subtitle: 'Laca urushi negra con vetas fundidas de oro de 24 quilates y marcos tallados.',
    backdropUrl: STUDIO_BANNERS.kintsugi,
    accentGradient: 'from-[#241a08]/95 via-[#110e09]/82 to-[#070709]/98',
    titleStyleClass:
      'font-display font-bold tracking-[0.08em] uppercase text-amber-200 drop-shadow-[0_2px_12px_rgba(245,208,97,0.35)]',
  },
  eclipse: {
    id: 'eclipse',
    title: 'ECLIPSE ASTRAL',
    subtitle: 'Astrolabios en plata lunar, órbitas índigo y marcos celestes de alta precisión.',
    backdropUrl: STUDIO_BANNERS.eclipse,
    accentGradient: 'from-[#101430]/95 via-[#0b0d1b]/82 to-[#07080c]/98',
    titleStyleClass:
      'font-display font-bold tracking-[0.08em] uppercase text-indigo-100 drop-shadow-[0_2px_12px_rgba(129,140,248,0.4)]',
  },
  sakura: {
    id: 'sakura',
    title: 'SAKURA SUMI-E',
    subtitle: 'Tinta japonesa, papel de arroz y pétalos rosados en trazos minimalistas.',
    backdropUrl: STUDIO_BANNERS.sakura,
    accentGradient: 'from-[#26111c]/95 via-[#130c12]/82 to-[#08070a]/98',
    titleStyleClass:
      'font-display font-bold tracking-[0.06em] uppercase text-pink-100 drop-shadow-[0_2px_12px_rgba(244,114,182,0.35)]',
  },
  chronos: {
    id: 'chronos',
    title: 'CHRONOS TITANIO',
    subtitle: 'Titanio cepillado, cristal prismático y visores de refracción cian.',
    backdropUrl: STUDIO_BANNERS.chronos,
    accentGradient: 'from-[#091d2b]/95 via-[#0b121c]/82 to-[#07080b]/98',
    titleStyleClass:
      'font-display font-bold tracking-[0.08em] uppercase text-sky-100 drop-shadow-[0_2px_12px_rgba(56,189,248,0.4)]',
  },
  carmesi: {
    id: 'carmesi',
    title: 'CARMESÍ DAMASCO',
    subtitle: 'Acero damasco forjado, seda carmesí y filos escarlata de colección.',
    backdropUrl: STUDIO_BANNERS.carmesi,
    accentGradient: 'from-[#2b0910]/95 via-[#17090d]/82 to-[#080608]/98',
    titleStyleClass:
      'font-display font-bold tracking-[0.08em] uppercase text-rose-100 drop-shadow-[0_2px_12px_rgba(244,63,94,0.42)]',
  },
  personalizacion: {
    id: 'personalizacion',
    title: 'INTERFAZ Y SONIDO',
    subtitle: 'Temas cromáticos globales, entradas de voz sintetizadas e insignias exclusivas.',
    backdropUrl: STUDIO_BANNERS.atelier,
    accentGradient: 'from-[#1a1130]/95 via-[#0e0c18]/82 to-[#07080b]/98',
    titleStyleClass: 'font-display font-bold tracking-tight uppercase text-white',
  },
  banners: {
    id: 'banners',
    title: 'BANNERS DE ESTUDIO',
    subtitle: 'Degradados limpios y superficies minimalistas para la cabecera de tu perfil.',
    backdropUrl: STUDIO_BANNERS.oled,
    accentGradient: 'from-[#141422]/95 via-[#0d0e15]/82 to-[#07080b]/98',
    titleStyleClass: 'font-display font-bold tracking-tight uppercase text-white',
  },
};

const ThematicBundleArtwork: React.FC<{
  variant: ShopBundle['artVariant'];
  accentHex?: string;
}> = ({ variant, accentHex }) => {
  const artUrl = getBundleArtUrl(variant);
  const theme = getBundleTheme(variant);
  if (artUrl) {
    return (
      <SafeImage
        src={artUrl}
        alt=""
        fallbackGradient={theme.gradient}
        className={`w-full h-full object-cover ${needsEdgeCrop(artUrl) ? 'scale-[1.14]' : ''}`}
      />
    );
  }

  return (
    <div
      className={`w-full h-full bg-gradient-to-br ${theme.gradient}`}
      style={accentHex ? { backgroundColor: accentHex } : undefined}
    />
  );
};

/* Architectural Museum Collectible Stage (4:3 uniform) */
const CollectibleCardStage: React.FC<{
  bundle: ShopBundle;
  activeSwatch?: string;
}> = ({ bundle, activeSwatch }) => {
  const artUrl = getBundleArtUrl(bundle.artVariant);
  const theme = getBundleTheme(bundle.artVariant);
  const firstDeco = bundle.items.find((i) => i.decorationId)?.decorationId;
  const nameplateItem = bundle.items.find((i) => i.nameplateId);
  const frameItem = bundle.items.find((i) => i.profileFrameId);
  const effectItem = bundle.items.find((i) => i.profileEffectId);
  const glowColor = activeSwatch ? `${activeSwatch}55` : theme.glow;
  const cropClass = needsEdgeCrop(artUrl) ? 'scale-[1.14]' : '';

  /* 1. Standalone Profile Banner Stage */
  if (bundle.category === 'banners' && artUrl) {
    return (
      <div className="relative w-full aspect-[4/3] overflow-hidden bg-[#08090d]">
        <img
          src={artUrl}
          alt={bundle.title}
          referrerPolicy="no-referrer"
          className={`w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.18] ${cropClass}`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0b0c11] via-black/20 to-black/10" />
        <div className="absolute bottom-3 left-3 right-3 flex items-center gap-2.5 z-10">
          <div className="w-9 h-9 rounded-full bg-[#0c0d12] p-0.5 border border-white/30 shrink-0 relative shadow-lg">
            <div className="w-full h-full rounded-full overflow-hidden">
              <CollectorAvatarCore
                variant={bundle.artVariant}
                accentColor={activeSwatch}
                fallbackArtUrl={artUrl}
              />
            </div>
            <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-[#23a55a] border-2 border-[#0c0d12]" />
          </div>
          <div className="min-w-0">
            <div className="h-2 w-18 rounded-full bg-white/85" />
            <div className="h-1.5 w-11 rounded-full bg-white/45 mt-1" />
          </div>
        </div>
      </div>
    );
  }

  /* 2. Standalone Profile Frame ("Marco de perfil") Stage */
  if (bundle.items.length === 1 && frameItem?.profileFrameId) {
    return (
      <div
        className={`relative w-full aspect-[4/3] overflow-hidden bg-gradient-to-br ${theme.gradient} flex items-center justify-center px-5 py-4`}
      >
        <div
          className="absolute inset-0 pointer-events-none opacity-80"
          style={{
            background: `radial-gradient(circle at 50% 42%, ${glowColor} 0%, rgba(10,11,16,0.78) 62%, rgba(6,7,10,0.98) 100%)`,
          }}
        />
        <div className="relative w-[78%] h-[84%] rounded-xl bg-gradient-to-b from-[#171923] to-[#0f1016] border border-white/15 shadow-2xl transition-transform duration-300 group-hover:scale-[1.03]">
          <div className="h-[42%] w-full rounded-t-xl bg-[#1d202b] border-b border-white/10 overflow-hidden relative">
            {artUrl && (
              <img
                src={artUrl}
                alt=""
                referrerPolicy="no-referrer"
                className={`w-full h-full object-cover opacity-65 ${cropClass}`}
              />
            )}
          </div>
          <div className="px-2.5 -mt-4 relative z-10 flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-[#15161e] border-2 border-[#15161e] relative">
              <div className="w-full h-full rounded-full overflow-hidden">
                <CollectorAvatarCore
                  variant={bundle.artVariant}
                  accentColor={activeSwatch}
                  fallbackArtUrl={artUrl}
                />
              </div>
              <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-[#23a55a] border-2 border-[#15161e]" />
            </div>
          </div>
          <div className="px-2.5 pt-1.5 space-y-1.5">
            <div className="h-2 w-14 rounded-full bg-white/25" />
            <div className="h-1.5 w-20 rounded-full bg-white/12" />
          </div>
          <ProfileFrameArtwork frame={frameItem.profileFrameId} accentColor={activeSwatch} />
        </div>
      </div>
    );
  }

  /* 3. Authentic Member-List Nameplate Stage */
  if (bundle.items.length === 1 && nameplateItem?.nameplateId) {
    const plateId: NameplateId = nameplateItem.nameplateId;
    const isLightPlate = plateId === 'sakura-niebla';
    return (
      <div className="relative w-full aspect-[4/3] overflow-hidden p-3.5 flex flex-col justify-center gap-2.5 bg-[#0c0d13]">
        <div
          className="absolute inset-0 pointer-events-none opacity-65"
          style={{
            background: `radial-gradient(circle at 60% 50%, ${glowColor}, transparent 70%)`,
          }}
        />
        <div className="relative z-10 flex items-center gap-2 opacity-25 px-2">
          <div className="w-5 h-5 rounded-full bg-zinc-700 shrink-0" />
          <span className="h-2 w-16 rounded-full bg-white/30" />
        </div>

        <div className="relative z-10 h-13.5 rounded-xl overflow-hidden border border-white/20 shadow-xl flex items-center justify-between px-2.5 bg-[#151620] anim-shimmer group-hover:scale-[1.02] transition-transform duration-300">
          <NameplateStripBackground nameplate={plateId} accentColor={activeSwatch} />
          <div className="relative z-10 flex items-center gap-2 min-w-0">
            <span className="w-6.5 h-6.5 rounded-full bg-black/55 border border-white/40 shrink-0 relative">
              <span className="block w-full h-full rounded-full overflow-hidden">
                <CollectorAvatarCore
                  variant={bundle.artVariant}
                  accentColor={activeSwatch}
                  fallbackArtUrl={artUrl}
                />
              </span>
              <span className="absolute -bottom-0.5 -right-0.5 w-2 h-2 rounded-full bg-[#23a55a] border border-black" />
            </span>
            <span
              className={`h-2 w-14 rounded-full ${
                isLightPlate ? 'bg-zinc-900/65' : 'bg-white/80'
              }`}
            />
          </div>
          <NameplateRowDecor nameplate={plateId} />
        </div>

        <div className="relative z-10 flex items-center gap-2 opacity-25 px-2">
          <div className="w-5 h-5 rounded-full bg-zinc-700 shrink-0" />
          <span className="h-2 w-12 rounded-full bg-white/25" />
        </div>
      </div>
    );
  }

  /* 4. Centered Studio Avatar Decoration Pedestal Stage */
  if (bundle.items.length === 1 && firstDeco) {
    return (
      <div
        className={`relative w-full aspect-[4/3] overflow-hidden bg-gradient-to-br ${theme.gradient} flex items-center justify-center`}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `radial-gradient(circle at 50% 46%, ${glowColor} 0%, rgba(10,11,16,0.72) 56%, rgba(5,5,8,0.98) 100%)`,
          }}
        />
        <div className="absolute w-36 h-36 rounded-full border border-white/[0.08] pointer-events-none transition-transform duration-500 group-hover:scale-110" />
        <div
          className="absolute w-32 h-32 rounded-full blur-2xl opacity-45 transition-all duration-300 group-hover:opacity-70 pointer-events-none"
          style={{ backgroundColor: activeSwatch || theme.glow }}
        />

        <div className="relative z-10 flex items-center justify-center transition-transform duration-300 ease-out group-hover:scale-108">
          <div className="w-[78px] h-[78px] rounded-full border border-white/25 shadow-[0_14px_34px_rgba(0,0,0,0.92)] overflow-hidden relative bg-[#0c0d13]">
            <CollectorAvatarCore
              variant={bundle.artVariant}
              accentColor={activeSwatch}
              fallbackArtUrl={artUrl}
            />
          </div>
          <AvatarDecorationRing decoration={firstDeco} accentColor={activeSwatch} />
        </div>
      </div>
    );
  }

  /* 5. Single Profile Effect Showcase Stage */
  if (bundle.items.length === 1 && effectItem) {
    return (
      <div className="relative w-full aspect-[4/3] overflow-hidden bg-[#0a0a0e]">
        <div className="w-full h-full transition-transform duration-500 ease-out group-hover:scale-105">
          <ThematicBundleArtwork variant={bundle.artVariant} accentHex={activeSwatch} />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#090a0f] via-black/25 to-black/15" />
        <div className="absolute inset-x-3 bottom-3 top-7 rounded-xl border border-white/15 bg-black/30 backdrop-blur-[1.5px] pointer-events-none flex flex-col justify-end p-2.5">
          <div className="w-8 h-8 rounded-full bg-[#1e1f27]/90 border border-white/30 mb-1.5 relative">
            <div className="w-full h-full rounded-full overflow-hidden">
              <CollectorAvatarCore
                variant={bundle.artVariant}
                accentColor={activeSwatch}
                fallbackArtUrl={artUrl}
              />
            </div>
            <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-[#23a55a] border-2 border-[#1e1f27]" />
          </div>
          <div className="h-1.5 w-16 rounded-full bg-white/35" />
          <div className="h-1 w-22 rounded-full bg-white/18 mt-1" />
        </div>
      </div>
    );
  }

  /* 6. UI Interface Theme Stage */
  const themeItem = bundle.items.find((i) => i.kind === 'Tema de interfaz' && i.uiThemeId);
  if (bundle.items.length === 1 && themeItem?.uiThemeId) {
    const accent = activeSwatch || '#06b6d4';
    return (
      <div
        className={`relative w-full aspect-[4/3] overflow-hidden bg-gradient-to-br ${theme.gradient} p-3 flex items-center justify-center`}
      >
        <div
          className="w-full h-[84%] rounded-xl border border-white/20 overflow-hidden shadow-2xl flex transition-transform duration-300 group-hover:scale-[1.03]"
          style={{ backgroundColor: theme.stageBg }}
        >
          <div className="w-7 h-full bg-black/45 border-r border-white/10 flex flex-col items-center py-2 gap-1.5">
            <span className="w-4 h-4 rounded-lg" style={{ backgroundColor: accent }} />
            <span className="w-3.5 h-3.5 rounded-full bg-white/20" />
            <span className="w-3.5 h-3.5 rounded-full bg-white/12" />
          </div>
          <div className="w-16 h-full bg-black/25 border-r border-white/10 p-1.5 space-y-1.5">
            <div className="h-2 w-10 rounded bg-white/25" />
            <div className="h-2 w-12 rounded bg-white/15" />
            <div className="h-2 w-8 rounded bg-white/12" />
          </div>
          <div className="flex-1 p-2 flex flex-col justify-between">
            <div className="space-y-1.5">
              <div className="h-2.5 w-16 rounded-full" style={{ backgroundColor: accent }} />
              <div className="h-1.5 w-20 rounded bg-white/25" />
            </div>
            <div className="h-5 rounded-lg bg-white/10 border border-white/10" />
          </div>
        </div>
      </div>
    );
  }

  /* 7. Voice Entry Effect Stage */
  const voiceItem = bundle.items.find(
    (i) => i.kind === 'Efecto de entrada de voz' && i.voiceEntryEffectId
  );
  if (bundle.items.length === 1 && voiceItem) {
    const accent = activeSwatch || '#a855f7';
    return (
      <div
        className={`relative w-full aspect-[4/3] overflow-hidden bg-gradient-to-br ${theme.gradient} flex flex-col items-center justify-center gap-2.5`}
      >
        <div
          className="w-14 h-14 rounded-2xl border border-white/25 flex items-center justify-center shadow-xl transition-transform duration-300 group-hover:scale-110"
          style={{ backgroundColor: `${accent}30`, boxShadow: `0 0 28px ${accent}55` }}
        >
          <Volume2 className="w-7 h-7 text-white" />
        </div>
        <div className="flex items-end gap-1 h-5">
          {[35, 70, 100, 60, 90, 45, 75].map((pct, idx) => (
            <span
              key={idx}
              className="w-1.5 rounded-full"
              style={{ height: `${pct}%`, backgroundColor: accent }}
            />
          ))}
        </div>
      </div>
    );
  }

  /* 8. Exclusive Shop Badge Stage */
  const badgeItem = bundle.items.find(
    (i) => i.kind === 'Insignia exclusiva' && i.exclusiveBadgeId
  );
  if (bundle.items.length === 1 && badgeItem?.exclusiveBadgeId) {
    return (
      <div
        className={`relative w-full aspect-[4/3] overflow-hidden bg-gradient-to-br ${theme.gradient} flex items-center justify-center`}
      >
        <div
          className="absolute w-28 h-28 rounded-full blur-2xl opacity-55"
          style={{ backgroundColor: activeSwatch || '#a855f7' }}
        />
        <div className="relative z-10 transition-transform duration-300 group-hover:scale-110">
          <BadgeArtwork badgeId={badgeItem.exclusiveBadgeId} unlocked size="hero" />
        </div>
      </div>
    );
  }

  /* 9. Multi-Item Collector Bundle Collage */
  return (
    <div
      className={`relative w-full aspect-[4/3] overflow-hidden bg-gradient-to-br ${theme.gradient}`}
    >
      <div
        className="absolute inset-0 pointer-events-none opacity-95 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: `radial-gradient(circle at 28% 36%, ${glowColor} 0%, transparent 58%), radial-gradient(circle at 80% 72%, rgba(255,255,255,0.06) 0%, transparent 60%)`,
        }}
      />

      {/* Right Framed Profile Card Preview */}
      <div className="absolute right-3 top-3 bottom-3 w-[57%] rounded-xl border border-white/20 shadow-[0_18px_36px_-6px_rgba(0,0,0,0.95)] transform rotate-1.5 group-hover:rotate-0 transition-transform duration-300 ease-out bg-[#101118]">
        <div className="w-full h-full rounded-xl overflow-hidden relative">
          <ThematicBundleArtwork variant={bundle.artVariant} />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-black/10" />
          <div className="absolute top-2.5 left-2.5 w-7 h-7 rounded-full bg-[#12131b] border border-white/35 overflow-hidden shadow-md">
            <CollectorAvatarCore
              variant={bundle.artVariant}
              accentColor={activeSwatch}
              fallbackArtUrl={artUrl}
            />
          </div>
          <div className="absolute bottom-2.5 left-2.5 right-2.5 space-y-1">
            <div className="h-1.5 w-14 rounded-full bg-white/85" />
            <div className="h-1 w-18 rounded-full bg-white/45" />
          </div>
        </div>
        {frameItem?.profileFrameId && (
          <ProfileFrameArtwork frame={frameItem.profileFrameId} accentColor={activeSwatch} />
        )}
      </div>

      {/* Bottom-Left Nameplate Strip */}
      {nameplateItem && (
        <div className="absolute left-2.5 bottom-3 w-[62%] h-8 rounded-lg bg-[#14151c] border border-white/25 shadow-[0_12px_24px_rgba(0,0,0,0.88)] transform -rotate-2 group-hover:rotate-0 transition-transform duration-300 flex items-center justify-between px-2 z-10 overflow-hidden">
          <NameplateStripBackground
            nameplate={nameplateItem.nameplateId || 'none'}
            accentColor={activeSwatch}
          />
          <span className="relative z-10 w-5 h-5 rounded-full bg-black/65 border border-white/45 overflow-hidden shrink-0">
            <CollectorAvatarCore
              variant={bundle.artVariant}
              accentColor={activeSwatch}
              fallbackArtUrl={artUrl}
            />
          </span>
          <NameplateRowDecor nameplate={nameplateItem.nameplateId || 'none'} />
        </div>
      )}

      {/* Top-Left Hero Avatar Medallion */}
      {firstDeco && (
        <div className="absolute top-3 left-3 z-20 w-[68px] h-[68px] flex items-center justify-center transition-transform duration-300 ease-out group-hover:scale-108">
          <div
            className="absolute inset-0 rounded-full blur-lg opacity-50 pointer-events-none"
            style={{ backgroundColor: activeSwatch || theme.glow }}
          />
          <div className="w-[54px] h-[54px] rounded-full bg-[#111218] border border-white/35 overflow-hidden relative z-10 shadow-[0_14px_28px_rgba(0,0,0,0.95)]">
            <CollectorAvatarCore
              variant={bundle.artVariant}
              accentColor={activeSwatch}
              fallbackArtUrl={artUrl}
            />
          </div>
          <AvatarDecorationRing decoration={firstDeco} accentColor={activeSwatch} />
        </div>
      )}
    </div>
  );
};

const ProfileFrameShowcase: React.FC<{
  frameId: ProfileFrameId;
  bundle: ShopBundle;
  user: UserProfile;
  accentColor?: string;
}> = ({ frameId, bundle, user, accentColor }) => {
  const theme = getBundleTheme(bundle.artVariant);
  return (
    <div className="my-4 mx-auto w-[304px] rounded-2xl border border-white/20 bg-gradient-to-b from-[#13151d] to-[#0b0c11] shadow-[0_24px_56px_-12px_rgba(0,0,0,0.9)] relative">
      <div
        className="absolute -inset-3 rounded-3xl blur-2xl opacity-35 pointer-events-none"
        style={{ backgroundColor: accentColor || theme.glow }}
      />
      <div
        className="h-24 w-full rounded-t-2xl overflow-hidden relative z-10"
        style={{ backgroundColor: user.bannerColor }}
      >
        {user.bannerImage ? (
          <img
            src={user.bannerImage}
            alt=""
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-[#232530] via-[#161820] to-[#0e0f14]" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
      </div>

      <div className="px-4 pb-5 -mt-10 relative z-10">
        <div className="inline-block p-1 rounded-full bg-[#0e0f14] shadow-lg">
          <UserAvatar
            avatar={user.avatar}
            customAvatarUrl={user.customAvatarUrl}
            decoration={bundle.items.find((i) => i.decorationId)?.decorationId || user.decoration}
            size="lg"
            showStatus={false}
          />
        </div>
        <p className="font-display font-extrabold text-lg text-white mt-1">
          {user.displayName}
        </p>
        <p className="text-xs text-zinc-400">{user.username}</p>
        <p className="text-[11px] text-[#a5b4fc] font-semibold mt-2.5">
          Marco arquitectónico de perfil · Proporción intacta en cualquier tarjeta
        </p>
      </div>

      <ProfileFrameArtwork frame={frameId} accentColor={accentColor} />
    </div>
  );
};

const ProfileEffectShowcase: React.FC<{
  bundle: ShopBundle;
  user: UserProfile;
  playKey: number;
  showFullBundle?: boolean;
}> = ({ bundle, user, playKey, showFullBundle = false }) => {
  const effectId = bundle.items.find((i) => i.profileEffectId)?.profileEffectId;
  const decoId =
    bundle.items.find((i) => i.decorationId)?.decorationId ||
    (showFullBundle ? user.decoration : 'none');
  const nameplateId = bundle.items.find((i) => i.nameplateId)?.nameplateId || 'none';
  const frameId = showFullBundle
    ? bundle.items.find((i) => i.profileFrameId)?.profileFrameId
    : undefined;
  const theme = getBundleTheme(bundle.artVariant);

  return (
    <div className="my-3 mx-auto w-[304px] rounded-2xl border border-white/20 bg-gradient-to-b from-[#13151d] to-[#0b0c11] shadow-[0_24px_56px_-12px_rgba(0,0,0,0.9)] relative">
      <div
        className="absolute -inset-3 rounded-3xl blur-2xl opacity-35 pointer-events-none"
        style={{ backgroundColor: theme.glow }}
      />
      <div className="overflow-hidden rounded-2xl relative z-10">
        <div
          className="h-24 w-full relative overflow-hidden"
          style={{ backgroundColor: user.bannerColor }}
        >
          {user.bannerImage && (
            <img
              src={user.bannerImage}
              alt=""
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        </div>

        <div className="px-4 pb-5 -mt-10 relative z-10">
          <div className="inline-block p-1 rounded-full bg-[#0e0f14] shadow-lg">
            <UserAvatar
              avatar={user.avatar}
              customAvatarUrl={user.customAvatarUrl}
              decoration={decoId}
              size="lg"
              showStatus={false}
            />
          </div>
          <p className="font-display font-extrabold text-lg text-white mt-1">
            {user.displayName}
          </p>
          <p className="text-xs text-zinc-400">{user.username}</p>

          {nameplateId !== 'none' && (
            <div className="mt-2.5 h-9 rounded-xl overflow-hidden border border-white/20 relative flex items-center px-2.5 bg-[#15161e] shadow-md">
              <NameplateStripBackground nameplate={nameplateId} />
              <span className="relative z-10 text-xs font-display font-bold text-white drop-shadow">
                {user.displayName}
              </span>
            </div>
          )}

          <p className="text-[11px] text-zinc-400 mt-3 tabular-nums">
            Miembro desde · {user.memberSince}
          </p>
        </div>

        <ProfileEffectAnimationOverlay effect={effectId} playKey={playKey} />
      </div>
      {frameId && <ProfileFrameArtwork frame={frameId} />}
    </div>
  );
};

const BannerProfilePreview: React.FC<{
  bannerUrl: string;
  bundle: ShopBundle;
  user: UserProfile;
  showFullBundle?: boolean;
}> = ({ bannerUrl, bundle, user, showFullBundle = false }) => {
  const deco = showFullBundle
    ? bundle.items.find((i) => i.decorationId)?.decorationId || user.decoration
    : user.decoration;
  const effectId = showFullBundle
    ? bundle.items.find((i) => i.profileEffectId)?.profileEffectId
    : undefined;
  const frameId = showFullBundle
    ? bundle.items.find((i) => i.profileFrameId)?.profileFrameId
    : undefined;
  const theme = getBundleTheme(bundle.artVariant);

  return (
    <div className="my-3 mx-auto w-[304px] rounded-2xl border border-white/20 bg-gradient-to-b from-[#13151d] to-[#0b0c11] shadow-[0_24px_56px_-12px_rgba(0,0,0,0.9)] relative">
      <div
        className="absolute -inset-3 rounded-3xl blur-2xl opacity-35 pointer-events-none"
        style={{ backgroundColor: theme.glow }}
      />
      <div className="overflow-hidden rounded-2xl relative z-10">
        <div className="h-28 w-full relative overflow-hidden anim-shimmer">
          <img
            src={bannerUrl}
            alt={bundle.title}
            referrerPolicy="no-referrer"
            className={`w-full h-full object-cover object-center ${
              needsEdgeCrop(bannerUrl) ? 'scale-[1.14]' : ''
            }`}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
        </div>
        <div className="px-4 pb-4 -mt-10 relative z-10">
          <div className="inline-block p-1 rounded-full bg-[#0e0f14] shadow-lg">
            <UserAvatar
              avatar={user.avatar}
              customAvatarUrl={user.customAvatarUrl}
              decoration={deco}
              size="lg"
              showStatus={false}
            />
          </div>
          <p className="font-display font-extrabold text-lg text-white mt-1">
            {user.displayName}
          </p>
          <p className="text-xs text-zinc-400">{user.username}</p>
          <p className="text-[11px] text-[#a5b4fc] font-semibold mt-2">
            {showFullBundle
              ? 'Vista previa completa del lote equipado'
              : 'Así lucirá este banner en tu perfil'}
          </p>
        </div>
        {effectId && <ProfileEffectAnimationOverlay effect={effectId} playKey={bundle.id} />}
      </div>
      {frameId && <ProfileFrameArtwork frame={frameId} />}
    </div>
  );
};

/* Clean Luxury Collector Card — Zero Pill Noise */
const BundleCard: React.FC<{
  bundle: ShopBundle;
  wishlisted: boolean;
  owned: boolean;
  onSelect: (activeSwatch?: string) => void;
  onToggleWishlist: (e: React.MouseEvent) => void;
}> = ({ bundle, wishlisted, owned, onSelect, onToggleWishlist }) => {
  const [selectedSwatch, setSelectedSwatch] = useState<string | undefined>(
    bundle.colorSwatches?.[0]
  );

  const singleKindLabel =
    bundle.items.length === 1
      ? bundle.items[0]?.kind === 'Decoración de avatar'
        ? 'Decoración'
        : bundle.items[0]?.kind === 'Placa de identificación'
        ? 'Placa'
        : bundle.items[0]?.kind === 'Efecto de perfil'
        ? 'Efecto'
        : bundle.items[0]?.kind === 'Marco de perfil'
        ? 'Marco arquitectónico'
        : bundle.items[0]?.kind === 'Tema de interfaz'
        ? 'Tema de interfaz'
        : bundle.items[0]?.kind === 'Efecto de entrada de voz'
        ? 'Efecto de voz'
        : bundle.items[0]?.kind === 'Insignia exclusiva'
        ? 'Insignia exclusiva'
        : 'Banner'
      : `${bundle.items.length} piezas · ${getCategoryLabel(bundle.category)}`;

  return (
    <motion.div
      whileHover={{ y: -3 }}
      whileTap={{ scale: 0.985 }}
      transition={{ duration: 0.16, ease: 'easeOut' }}
      onClick={() => onSelect(selectedSwatch)}
      className="group rounded-2xl bg-[#0c0d12] border border-white/[0.08] hover:border-white/[0.22] overflow-hidden relative cursor-pointer transition-all shadow-[0_12px_30px_-14px_rgba(0,0,0,0.85)] hover:shadow-[0_18px_38px_-12px_rgba(0,0,0,0.95)] flex flex-col"
    >
      <button
        type="button"
        onClick={onToggleWishlist}
        aria-label="Añadir a lista de deseos"
        className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-black/60 hover:bg-black/85 border border-white/15 backdrop-blur-xs flex items-center justify-center z-20 cursor-pointer transition-transform active:scale-90"
      >
        <Heart
          className={`w-4 h-4 transition-transform ${
            wishlisted ? 'text-rose-500 fill-rose-500 scale-110' : 'text-white/85'
          }`}
        />
      </button>

      <CollectibleCardStage bundle={bundle} activeSwatch={selectedSwatch} />

      <div className="px-3.5 py-3 flex-1 flex flex-col justify-between gap-2.5 bg-[#0c0d12] border-t border-white/[0.06]">
        <div>
          <p className="text-[11px] font-medium text-zinc-400 truncate">
            {singleKindLabel}
          </p>
          <h3 className="font-display font-bold text-[14px] sm:text-[15px] text-white truncate leading-snug mt-0.5">
            {bundle.shortTitle || bundle.title}
          </h3>
        </div>

        <div className="flex items-center justify-between gap-2 pt-0.5">
          {owned ? (
            <span className="inline-flex items-center gap-1 text-[12px] font-semibold text-emerald-400 tabular-nums">
              <Check className="w-3.5 h-3.5 shrink-0" />
              <span>En propiedad</span>
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 text-[13px] font-bold text-white tabular-nums">
              <OrbsCrystalIcon className="w-3.5 h-3.5 text-[#818cf8] shrink-0" />
              <span>{bundle.priceOrbs.toLocaleString('es-ES')}</span>
            </span>
          )}

          {bundle.colorSwatches && bundle.colorSwatches.length > 0 ? (
            <div
              onClick={(e) => e.stopPropagation()}
              className="flex items-center gap-1.5 shrink-0"
            >
              {bundle.colorSwatches.slice(0, 4).map((hex) => (
                <button
                  key={hex}
                  type="button"
                  onClick={() => setSelectedSwatch(hex)}
                  aria-label={`Color ${hex}`}
                  style={{ backgroundColor: hex }}
                  className={`w-3.5 h-3.5 rounded-full border cursor-pointer transition-transform ${
                    selectedSwatch === hex
                      ? 'border-white scale-120 shadow'
                      : 'border-black/70 opacity-75 hover:opacity-100'
                  }`}
                />
              ))}
            </div>
          ) : (
            <span className="text-[11px] font-medium text-zinc-500 tabular-nums">
              {bundle.priceUsd}
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
};

const CollectionPromoBanner: React.FC<{
  title: string;
  subtitle?: string;
  metaText?: string;
  imageUrl: string;
  titleClass?: string;
  gradientClass?: string;
  onClick: () => void;
}> = ({
  title,
  subtitle,
  metaText,
  imageUrl,
  titleClass = 'font-display font-bold text-xl sm:text-2xl text-white',
  gradientClass = 'from-black/90 via-black/55 to-black/15',
  onClick,
}) => (
  <motion.button
    type="button"
    whileHover={{ y: -2 }}
    whileTap={{ scale: 0.99 }}
    onClick={onClick}
    className="w-full h-28 sm:h-32 rounded-2xl overflow-hidden relative text-left border border-white/10 hover:border-white/24 px-5 py-4 flex items-center justify-between gap-4 cursor-pointer group shadow-[0_14px_34px_-12px_rgba(0,0,0,0.85)] anim-shimmer transition-colors"
  >
    <img
      src={imageUrl}
      alt={title}
      referrerPolicy="no-referrer"
      className={`absolute inset-0 w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105 ${
        needsEdgeCrop(imageUrl) ? 'scale-[1.14]' : ''
      }`}
    />
    <div className={`absolute inset-0 bg-gradient-to-r ${gradientClass}`} />

    <div className="relative z-10 min-w-0">
      {metaText && (
        <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-300/90 mb-1">
          {metaText}
        </span>
      )}
      <div className={`${titleClass} truncate leading-tight`}>{title}</div>
      {subtitle && (
        <p className="text-xs text-zinc-300 mt-0.5 line-clamp-1">{subtitle}</p>
      )}
    </div>

    <div className="relative z-10 w-10 h-10 rounded-full bg-black/60 group-hover:bg-black/85 border border-white/25 backdrop-blur-xs flex items-center justify-center shrink-0 transition-transform group-hover:translate-x-0.5">
      <ChevronRight className="w-5 h-5 text-white" />
    </div>
  </motion.button>
);

const CATEGORIES = [
  { id: 'all', label: 'Todo' },
  { id: 'destacado', label: 'Edición Atelier' },
  { id: 'marcos', label: 'Marcos' },
  { id: 'decoraciones', label: 'Decoraciones' },
  { id: 'efectos', label: 'Efectos' },
  { id: 'placas', label: 'Placas' },
  { id: 'banners', label: 'Banners' },
  { id: 'personalizacion', label: 'Personalización' },
];

export const ShopView: React.FC<ShopViewProps> = ({
  user,
  bundles,
  dms,
  wishlistIds,
  ownedBundleIds,
  selectedBundle,
  onSelectBundle,
  onToggleWishlist,
  onBuyBundle,
  onEquipBundle,
  onGiftBundle,
  onBack,
  isOwner = false,
  onOpenOwnerPanel,
}) => {
  const [selectedItemIndex, setSelectedItemIndex] = useState(0);
  const [modalSwatch, setModalSwatch] = useState<string | undefined>(undefined);
  const [filterWishlistOnly, setFilterWishlistOnly] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [activeCollection, setActiveCollection] = useState<ShopCollectionId | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [showMenuSheet, setShowMenuSheet] = useState(false);
  const [giftSentToast, setGiftSentToast] = useState<string | null>(null);
  const [justBoughtId, setJustBoughtId] = useState<string | null>(null);
  const [showGiftModal, setShowGiftModal] = useState(false);
  const [previewKey, setPreviewKey] = useState(1);
  const [fullPreviewMode, setFullPreviewMode] = useState(false);
  const boughtTimerRef = useRef<number | null>(null);
  const giftTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (boughtTimerRef.current !== null) window.clearTimeout(boughtTimerRef.current);
      if (giftTimerRef.current !== null) window.clearTimeout(giftTimerRef.current);
    };
  }, []);

  const openBundleModal = (bundle: ShopBundle, swatch?: string) => {
    setSelectedItemIndex(0);
    setModalSwatch(swatch ?? bundle.colorSwatches?.[0]);
    setFullPreviewMode(false);
    setPreviewKey((k) => k + 1);
    onSelectBundle(bundle);
  };

  const openCollectionPage = (collectionId: ShopCollectionId) => {
    setActiveCollection(collectionId);
    setFilterWishlistOnly(false);
  };

  const visibleBundles = bundles.filter((b) => {
    if (filterWishlistOnly && !wishlistIds.includes(b.id)) return false;
    if (activeCategory !== 'all' && b.category !== activeCategory) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      if (
        !b.title.toLowerCase().includes(q) &&
        !b.shortTitle.toLowerCase().includes(q) &&
        !getCategoryLabel(b.category).toLowerCase().includes(q) &&
        !b.items.some((i) => i.name.toLowerCase().includes(q))
      ) {
        return false;
      }
    }
    return true;
  });

  // Atelier Curated Groups
  const flagshipEditions = bundles.filter((b) => b.category === 'destacado');
  const architecturalFrames = bundles.filter((b) => b.category === 'marcos');
  const soloDecoEffectPlate = bundles.filter(
    (b) => b.category === 'decoraciones' || b.category === 'efectos' || b.category === 'placas'
  );
  const bannerBundles = bundles.filter((b) => b.category === 'banners');
  const personalizacionBundles = bundles.filter((b) => b.category === 'personalizacion');

  const activeCollectionMeta = activeCollection ? COLLECTION_META[activeCollection] : null;
  const collectionItems = activeCollection
    ? bundles.filter((b) => b.collectionId === activeCollection)
    : [];

  const colMultiBundles = collectionItems.filter((b) => b.items.length > 1);
  const colFrames = collectionItems.filter(
    (b) => b.items.length === 1 && b.items[0]?.kind === 'Marco de perfil'
  );
  const colDecos = collectionItems.filter(
    (b) => b.items.length === 1 && b.items[0]?.kind === 'Decoración de avatar'
  );
  const colPlates = collectionItems.filter(
    (b) => b.items.length === 1 && b.items[0]?.kind === 'Placa de identificación'
  );
  const colEffects = collectionItems.filter(
    (b) => b.items.length === 1 && b.items[0]?.kind === 'Efecto de perfil'
  );
  const colBanners = collectionItems.filter(
    (b) => b.items.length === 1 && b.items[0]?.kind === 'Banner de perfil'
  );
  const colCustom = collectionItems.filter(
    (b) =>
      b.items.length === 1 &&
      (b.items[0]?.kind === 'Tema de interfaz' ||
        b.items[0]?.kind === 'Efecto de entrada de voz' ||
        b.items[0]?.kind === 'Insignia exclusiva')
  );

  const activeModalItem = selectedBundle
    ? selectedBundle.items[selectedItemIndex] || selectedBundle.items[0]
    : null;
  const isSelectedOwned = selectedBundle ? ownedBundleIds.includes(selectedBundle.id) : false;
  const isSelectedWishlisted = selectedBundle ? wishlistIds.includes(selectedBundle.id) : false;
  const modalTheme = selectedBundle ? getBundleTheme(selectedBundle.artVariant) : null;
  const modalBannerUrl = selectedBundle
    ? selectedBundle.items.find((i) => i.bannerUrl)?.bannerUrl ||
      getBundleArtUrl(selectedBundle.artVariant)
    : null;

  return (
    <div className="flex-1 flex flex-col h-full bg-[#07080b] text-[var(--dc-text-primary)] relative overflow-hidden">
      {activeCollection && activeCollectionMeta ? (
        <div className="flex-1 flex flex-col h-full relative overflow-hidden">
          <img
            src={activeCollectionMeta.backdropUrl}
            alt=""
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover scale-125 blur-2xl opacity-30 pointer-events-none"
          />
          <div
            className={`absolute inset-0 bg-gradient-to-b ${activeCollectionMeta.accentGradient} pointer-events-none`}
          />

          <header className="relative z-20 h-14 px-3 md:px-6 flex items-center justify-between gap-2 bg-black/50 backdrop-blur-md border-b border-white/[0.08] shrink-0">
            <button
              onClick={() => setActiveCollection(null)}
              aria-label="Volver a tienda"
              className="w-10 h-10 rounded-full hover:bg-white/10 flex items-center justify-center text-white cursor-pointer"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>

            <h1 className={`${activeCollectionMeta.titleStyleClass} text-sm sm:text-lg truncate text-center px-2`}>
              {activeCollectionMeta.title}
            </h1>

            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/55 border border-white/12 text-white text-xs font-bold tabular-nums shrink-0">
              <OrbsCrystalIcon className="w-3.5 h-3.5 text-indigo-400" />
              <span>{user.orbs.toLocaleString('es-ES')}</span>
            </div>
          </header>

          <div className="relative z-10 flex-1 overflow-y-auto pb-16">
            <div className="max-w-5xl mx-auto px-4 pt-5 space-y-6">
              <p className="text-center text-xs sm:text-sm text-zinc-300 max-w-xl mx-auto">
                {activeCollectionMeta.subtitle}
              </p>

              {[
                { label: 'Ediciones completas', items: colMultiBundles },
                { label: 'Marcos arquitectónicos', items: colFrames },
                { label: 'Decoraciones de avatar', items: colDecos },
                { label: 'Placas de identificación', items: colPlates },
                { label: 'Efectos de perfil', items: colEffects },
                { label: 'Banners de estudio', items: colBanners },
                { label: 'Interfaz, voz e insignia', items: colCustom },
              ]
                .filter((group) => group.items.length > 0)
                .map((group) => (
                  <section key={group.label} className="space-y-3">
                    <div className="flex items-center justify-between px-0.5">
                      <h2 className="font-display font-bold text-xs uppercase tracking-[0.12em] text-zinc-300 tabular-nums">
                        {group.label} ({group.items.length})
                      </h2>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5">
                      {group.items.map((b) => (
                        <BundleCard
                          key={b.id}
                          bundle={b}
                          wishlisted={wishlistIds.includes(b.id)}
                          owned={ownedBundleIds.includes(b.id)}
                          onSelect={(swatch) => openBundleModal(b, swatch)}
                          onToggleWishlist={(e) => {
                            e.stopPropagation();
                            onToggleWishlist(b.id);
                          }}
                        />
                      ))}
                    </div>
                  </section>
                ))}
            </div>
          </div>
        </div>
      ) : (
        <>
          <header className="h-14 px-3 md:px-6 flex items-center justify-between gap-2 bg-[#0a0b0f]/95 backdrop-blur-md border-b border-white/[0.08] shrink-0">
            <div className="flex items-center gap-2">
              <button
                onClick={onBack}
                aria-label="Cerrar tienda"
                className="w-10 h-10 rounded-full hover:bg-white/10 flex items-center justify-center text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <Store className="w-5 h-5 text-white ml-0.5" />
              <h1 className="font-display font-bold text-[18px] text-white tracking-tight">
                Atelier Primordial
              </h1>
            </div>

            <div className="flex items-center gap-2">
              {isOwner && onOpenOwnerPanel && (
                <button
                  type="button"
                  onClick={onOpenOwnerPanel}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white text-[#09090d] hover:bg-zinc-200 text-xs font-bold cursor-pointer shadow shrink-0"
                >
                  <Crown className="w-3.5 h-3.5 stroke-[2.2]" />
                  <span>Owner</span>
                </button>
              )}
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#13141b] border border-white/12 text-white text-xs sm:text-sm font-bold tabular-nums whitespace-nowrap">
                <OrbsCrystalIcon className="w-4 h-4 text-indigo-400 shrink-0" />
                <span>{user.orbs.toLocaleString('es-ES')}</span>
              </div>

              <button
                onClick={() => setFilterWishlistOnly((w) => !w)}
                aria-label="Lista de deseos"
                className={`w-10 h-10 rounded-full flex items-center justify-center cursor-pointer transition-colors ${
                  filterWishlistOnly ? 'dc-btn-danger' : 'hover:bg-white/10 text-white'
                }`}
              >
                <Heart className={`w-5 h-5 ${filterWishlistOnly ? 'fill-white text-white' : ''}`} />
              </button>

              <button
                onClick={() => setShowMenuSheet(true)}
                aria-label="Buscar y explorar categorías"
                className="w-10 h-10 rounded-full hover:bg-white/10 flex items-center justify-center text-white cursor-pointer"
              >
                <Search className="w-5 h-5" />
              </button>

              <button
                onClick={() => setShowMenuSheet(true)}
                aria-label="Categorías de tienda"
                className="w-10 h-10 rounded-full hover:bg-white/10 flex items-center justify-center text-white cursor-pointer md:hidden"
              >
                <Menu className="w-5 h-5" />
              </button>
            </div>
          </header>

          {/* Clean Category Filter Strip */}
          <div className="px-3 md:px-6 py-2.5 border-b border-white/[0.06] bg-[#090a0e] shrink-0">
            <div className="max-w-5xl mx-auto flex items-center gap-2 overflow-x-auto no-scrollbar">
              {CATEGORIES.map((cat) => {
                const active = activeCategory === cat.id && !filterWishlistOnly;
                return (
                  <button
                    key={cat.id}
                    onClick={() => {
                      setActiveCategory(cat.id);
                      setFilterWishlistOnly(false);
                    }}
                    className={`h-9 px-4 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-all ${
                      active
                        ? 'bg-white text-[#09090d] shadow'
                        : 'bg-[#12131a] hover:bg-[#191b24] text-zinc-300 border border-white/[0.07]'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex-1 overflow-y-auto pb-16">
            <div className="max-w-5xl mx-auto">
              {filterWishlistOnly || activeCategory !== 'all' || searchQuery.trim() ? (
                <div className="px-4 pt-5 space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="font-display font-bold text-lg text-white tabular-nums">
                      {filterWishlistOnly
                        ? `Tu lista de deseos (${visibleBundles.length})`
                        : `${
                            CATEGORIES.find((c) => c.id === activeCategory)?.label || 'Resultados'
                          } (${visibleBundles.length})`}
                    </h2>
                    {searchQuery && (
                      <button
                        onClick={() => setSearchQuery('')}
                        className="text-xs text-[#a5b4fc] font-semibold cursor-pointer"
                      >
                        Limpiar búsqueda
                      </button>
                    )}
                  </div>

                  {visibleBundles.length === 0 ? (
                    <div className="text-center py-16 px-4 rounded-2xl bg-[#0d0e13] border border-white/10">
                      <Heart className="w-10 h-10 text-zinc-500 mx-auto mb-2" />
                      <p className="text-white font-semibold">No se encontraron artículos</p>
                    </div>
                  ) : (
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5">
                      {visibleBundles.map((b) => (
                        <BundleCard
                          key={b.id}
                          bundle={b}
                          wishlisted={wishlistIds.includes(b.id)}
                          owned={ownedBundleIds.includes(b.id)}
                          onSelect={(swatch) => openBundleModal(b, swatch)}
                          onToggleWishlist={(e) => {
                            e.stopPropagation();
                            onToggleWishlist(b.id);
                          }}
                        />
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <div className="px-4 pt-5 space-y-10">
                  {/* Clean Minimalist Studio Hero Banner (Zero Heavy AI Imagery) */}
                  <section className="relative rounded-3xl overflow-hidden border border-white/[0.1] bg-gradient-to-br from-[#141624] via-[#0d0e16] to-[#08090d] shadow-[0_24px_60px_-20px_rgba(0,0,0,0.95)]">
                    <div className="relative p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                      <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-indigo-500/12 blur-3xl pointer-events-none" />
                      <div className="relative z-10 max-w-xl">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-indigo-300 mb-1.5">
                          Tienda Primordial · {bundles.length} artículos
                        </p>
                        <h2 className="font-display font-bold text-2xl sm:text-3xl text-white tracking-tight leading-tight">
                          Marcos, decoraciones, placas y banners limpios para tu perfil
                        </h2>
                        <p className="text-xs sm:text-sm text-zinc-400 mt-2 max-w-md leading-relaxed">
                          Personaliza tu cuenta con degradados de estudio, anillos minimalistas, placas sin ruido y efectos sutiles.
                        </p>
                        <div className="flex flex-wrap items-center gap-2.5 mt-4">
                          <button
                            type="button"
                            onClick={() => setActiveCategory('banners')}
                            className="h-10 px-4 rounded-xl bg-[#5865F2] hover:bg-[#4752C4] text-white text-xs font-bold cursor-pointer transition-colors"
                          >
                            Ver Banners ({bannerBundles.length})
                          </button>
                          <button
                            type="button"
                            onClick={() => setActiveCategory('marcos')}
                            className="h-10 px-4 rounded-xl bg-white/10 hover:bg-white/16 border border-white/15 text-white text-xs font-semibold cursor-pointer transition-colors"
                          >
                            Explorar Marcos ({architecturalFrames.length})
                          </button>
                        </div>
                      </div>
                      <div className="hidden sm:grid grid-cols-2 gap-2.5 shrink-0 w-48 relative z-10">
                        <div className="h-20 rounded-2xl border border-white/12 bg-gradient-to-br from-[#312e81] to-[#111827] p-3 flex flex-col justify-end">
                          <span className="h-1.5 w-10 rounded-full bg-white/80" />
                          <span className="h-1 w-14 rounded-full bg-white/35 mt-1" />
                        </div>
                        <div className="h-20 rounded-2xl border border-white/12 bg-gradient-to-br from-[#062c22] to-[#050e0b] p-3 flex flex-col justify-end">
                          <span className="h-1.5 w-10 rounded-full bg-emerald-300/80" />
                          <span className="h-1 w-12 rounded-full bg-white/30 mt-1" />
                        </div>
                        <div className="h-20 rounded-2xl border border-white/12 bg-gradient-to-br from-[#280b12] to-[#090608] p-3 flex flex-col justify-end">
                          <span className="h-1.5 w-10 rounded-full bg-rose-300/80" />
                          <span className="h-1 w-14 rounded-full bg-white/30 mt-1" />
                        </div>
                        <div className="h-20 rounded-2xl border border-white/12 bg-gradient-to-br from-[#27272a] to-[#09090b] p-3 flex flex-col justify-end">
                          <span className="h-1.5 w-10 rounded-full bg-zinc-200/80" />
                          <span className="h-1 w-12 rounded-full bg-white/30 mt-1" />
                        </div>
                      </div>
                    </div>
                  </section>

                  {/* 1. EDICIONES INSIGNIA (ATELIER LOTES) */}
                  <section className="space-y-3.5">
                    <div className="flex items-center justify-between gap-2">
                      <div>
                        <h2 className="font-display font-bold text-[18px] text-white">
                          Ediciones Atelier Completas
                        </h2>
                        <p className="text-xs text-zinc-400">
                          Lotes integrales con decoración, marco arquitectónico, placa, efecto y banner
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setActiveCategory('destacado')}
                        className="text-xs font-semibold text-zinc-300 hover:text-white cursor-pointer shrink-0"
                      >
                        Ver todos
                      </button>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5">
                      {flagshipEditions.map((b) => (
                        <BundleCard
                          key={b.id}
                          bundle={b}
                          wishlisted={wishlistIds.includes(b.id)}
                          owned={ownedBundleIds.includes(b.id)}
                          onSelect={(swatch) => openBundleModal(b, swatch)}
                          onToggleWishlist={(e) => {
                            e.stopPropagation();
                            onToggleWishlist(b.id);
                          }}
                        />
                      ))}
                    </div>
                  </section>

                  {/* 2. COLECCIONES CURADAS */}
                  <section className="space-y-3">
                    <h2 className="font-display font-bold text-[18px] text-white">
                      Colecciones por Serie
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <CollectionPromoBanner
                        title="KINTSUGI IMPERIAL"
                        subtitle="Laca negra y oro de 24k"
                        metaText="Serie 01"
                        imageUrl={STUDIO_BANNERS.kintsugi}
                        titleClass="font-display font-bold text-xl tracking-[0.06em] text-amber-200"
                        gradientClass="from-[#1e1506]/95 via-[#120e08]/65 to-transparent"
                        onClick={() => openCollectionPage('kintsugi')}
                      />
                      <CollectionPromoBanner
                        title="ECLIPSE ASTRAL"
                        subtitle="Astrolabios en plata e índigo"
                        metaText="Serie 02"
                        imageUrl={STUDIO_BANNERS.eclipse}
                        titleClass="font-display font-bold text-xl tracking-[0.06em] text-indigo-100"
                        gradientClass="from-[#0e122b]/95 via-[#0a0c18]/65 to-transparent"
                        onClick={() => openCollectionPage('eclipse')}
                      />
                      <CollectionPromoBanner
                        title="SAKURA SUMI-E"
                        subtitle="Tinta japonesa y papel washi"
                        metaText="Serie 03"
                        imageUrl={STUDIO_BANNERS.sakura}
                        titleClass="font-display font-bold text-xl tracking-[0.06em] text-pink-100"
                        gradientClass="from-[#24101a]/95 via-[#130c12]/65 to-transparent"
                        onClick={() => openCollectionPage('sakura')}
                      />
                      <CollectionPromoBanner
                        title="CHRONOS TITANIO"
                        subtitle="Cristal prismático y acero frío"
                        metaText="Serie 04"
                        imageUrl={STUDIO_BANNERS.chronos}
                        titleClass="font-display font-bold text-xl tracking-[0.06em] text-sky-100"
                        gradientClass="from-[#081a28]/95 via-[#0a121b]/65 to-transparent"
                        onClick={() => openCollectionPage('chronos')}
                      />
                    </div>
                    <CollectionPromoBanner
                      title="CARMESÍ DAMASCO"
                      subtitle="Acero damasco forjado y seda escarlata"
                      metaText="Serie 05"
                      imageUrl={STUDIO_BANNERS.carmesi}
                      titleClass="font-display font-bold text-xl sm:text-2xl tracking-[0.06em] text-rose-100"
                      gradientClass="from-[#280910]/95 via-[#15080b]/65 to-transparent"
                      onClick={() => openCollectionPage('carmesi')}
                    />
                  </section>

                  {/* 3. MARCOS ARQUITECTÓNICOS */}
                  {architecturalFrames.length > 0 && (
                    <section className="space-y-3.5">
                      <div className="flex items-center justify-between gap-2">
                        <div>
                          <h2 className="font-display font-bold text-[18px] text-white">
                            Marcos Arquitectónicos
                          </h2>
                          <p className="text-xs text-zinc-400">
                            Esquineras grabadas y crestas metálicas sin distorsión
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => setActiveCategory('marcos')}
                          className="text-xs font-semibold text-zinc-300 hover:text-white cursor-pointer shrink-0"
                        >
                          Ver todos ({architecturalFrames.length})
                        </button>
                      </div>
                      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5">
                        {architecturalFrames.map((b) => (
                          <BundleCard
                            key={b.id}
                            bundle={b}
                            wishlisted={wishlistIds.includes(b.id)}
                            owned={ownedBundleIds.includes(b.id)}
                            onSelect={(swatch) => openBundleModal(b, swatch)}
                            onToggleWishlist={(e) => {
                              e.stopPropagation();
                              onToggleWishlist(b.id);
                            }}
                          />
                        ))}
                      </div>
                    </section>
                  )}

                  {/* 4. PIEZAS INDIVIDUALES (DECORACIONES, EFECTOS Y PLACAS) */}
                  {soloDecoEffectPlate.length > 0 && (
                    <section className="space-y-3.5">
                      <div>
                        <h2 className="font-display font-bold text-[18px] text-white">
                          Decoraciones, Efectos y Placas
                        </h2>
                        <p className="text-xs text-zinc-400">
                          Piezas independientes combinables con cualquier marco
                        </p>
                      </div>
                      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5">
                        {soloDecoEffectPlate.map((b) => (
                          <BundleCard
                            key={b.id}
                            bundle={b}
                            wishlisted={wishlistIds.includes(b.id)}
                            owned={ownedBundleIds.includes(b.id)}
                            onSelect={(swatch) => openBundleModal(b, swatch)}
                            onToggleWishlist={(e) => {
                              e.stopPropagation();
                              onToggleWishlist(b.id);
                            }}
                          />
                        ))}
                      </div>
                    </section>
                  )}

                  {/* 5. PERSONALIZACIÓN DE INTERFAZ Y VOZ */}
                  {personalizacionBundles.length > 0 && (
                    <section className="space-y-3.5">
                      <div className="flex items-center justify-between">
                        <div>
                          <h2 className="font-display font-bold text-[18px] text-white">
                            Interfaz, Voz e Insignia
                          </h2>
                          <p className="text-xs text-zinc-400">
                            Temas globales de la app, chimes de voz e insignia exclusiva
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => setActiveCategory('personalizacion')}
                          className="text-xs font-semibold text-zinc-300 hover:text-white cursor-pointer shrink-0"
                        >
                          Ver todos ({personalizacionBundles.length})
                        </button>
                      </div>
                      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5">
                        {personalizacionBundles.map((b) => (
                          <BundleCard
                            key={b.id}
                            bundle={b}
                            wishlisted={wishlistIds.includes(b.id)}
                            owned={ownedBundleIds.includes(b.id)}
                            onSelect={(swatch) => openBundleModal(b, swatch)}
                            onToggleWishlist={(e) => {
                              e.stopPropagation();
                              onToggleWishlist(b.id);
                            }}
                          />
                        ))}
                      </div>
                    </section>
                  )}

                  {/* 6. BANNERS DE ESTUDIO */}
                  {bannerBundles.length > 0 && (
                    <section className="space-y-3.5">
                      <div className="flex items-center justify-between">
                        <h2 className="font-display font-bold text-[18px] text-white flex items-center gap-2">
                          <ImageIcon className="w-5 h-5 text-indigo-400" />
                          <span>Banners de Estudio</span>
                        </h2>
                      </div>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5">
                        {bannerBundles.map((b) => (
                          <BundleCard
                            key={b.id}
                            bundle={b}
                            wishlisted={wishlistIds.includes(b.id)}
                            owned={ownedBundleIds.includes(b.id)}
                            onSelect={(swatch) => openBundleModal(b, swatch)}
                            onToggleWishlist={(e) => {
                              e.stopPropagation();
                              onToggleWishlist(b.id);
                            }}
                          />
                        ))}
                      </div>
                    </section>
                  )}
                </div>
              )}
            </div>
          </div>
        </>
      )}

      {/* Gift Toast Notification */}
      <AnimatePresence>
        {giftSentToast && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            className="fixed bottom-20 left-1/2 -translate-x-1/2 z-[70] px-4 py-2.5 rounded-full bg-[#23a55a] text-white text-xs font-bold shadow-2xl border border-white/20 whitespace-nowrap"
          >
            {giftSentToast}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Category & Search Sheet Modal */}
      {showMenuSheet && (
        <div
          onClick={() => setShowMenuSheet(false)}
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-end md:items-center justify-center p-0 md:p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-[#0e0f14] rounded-t-3xl md:rounded-3xl border border-white/10 p-5 space-y-4 shadow-2xl max-h-[85vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-display font-bold text-base text-white">Explorar Atelier</h3>
              <button
                onClick={() => setShowMenuSheet(false)}
                className="w-9 h-9 rounded-full dc-btn-icon flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="relative">
              <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setActiveCollection(null);
                }}
                placeholder="Buscar marcos, aros, placas, efectos..."
                className="w-full h-11 rounded-xl bg-[#07080a] border border-white/10 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-white/40"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => {
                    setActiveCategory(cat.id);
                    setActiveCollection(null);
                    setFilterWishlistOnly(false);
                    setShowMenuSheet(false);
                  }}
                  className={`px-3.5 py-2.5 rounded-xl text-xs font-semibold text-left cursor-pointer border ${
                    activeCategory === cat.id
                      ? 'bg-white text-[#09090d] border-white'
                      : 'bg-[#14151b] border-white/10 text-zinc-300'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Bundle Inspection & Live Try-On Modal */}
      <AnimatePresence>
        {selectedBundle && activeModalItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => onSelectBundle(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-end md:items-center justify-center"
          >
            <motion.div
              initial={{ y: 48, opacity: 0, scale: 0.97 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 36, opacity: 0, scale: 0.97 }}
              transition={{ type: 'spring', damping: 26, stiffness: 320 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md bg-[#0e0f14] rounded-t-3xl md:rounded-3xl border border-white/12 p-5 pb-6 shadow-2xl max-h-[92vh] overflow-y-auto flex flex-col"
            >
              <div className="w-10 h-1 bg-white/25 rounded-full mx-auto mb-3 shrink-0" />

              <div className="flex items-center justify-between gap-2 shrink-0 mb-2">
                <span className="text-xs font-semibold text-zinc-400">
                  {isSelectedOwned ? 'En tu inventario de perfil' : 'Probador en vivo'}
                </span>
                <div className="flex items-center gap-2">
                  {selectedBundle.items.length > 1 && (
                    <button
                      onClick={() => {
                        setFullPreviewMode((v) => !v);
                        setPreviewKey((k) => k + 1);
                      }}
                      title="Probar todo el lote combinado"
                      className={`h-8 px-2.5 rounded-full text-[11px] font-semibold inline-flex items-center gap-1 cursor-pointer whitespace-nowrap ${
                        fullPreviewMode ? 'dc-btn-primary' : 'dc-btn-secondary'
                      }`}
                    >
                      <Layers className="w-3.5 h-3.5" />
                      <span>Conjunto</span>
                    </button>
                  )}
                  <button
                    onClick={() => {
                      if (isSelectedOwned && !fullPreviewMode) {
                        onEquipBundle(selectedBundle);
                      } else {
                        setPreviewKey((k) => k + 1);
                      }
                    }}
                    title="Repetir animación de vista previa"
                    className="w-8 h-8 rounded-full dc-btn-icon flex items-center justify-center cursor-pointer"
                  >
                    {isSelectedOwned ? <Eye className="w-4 h-4" /> : <RotateCcw className="w-4 h-4" />}
                  </button>
                  <button
                    onClick={() => onToggleWishlist(selectedBundle.id)}
                    aria-label="Favorito"
                    className="w-8 h-8 rounded-full dc-btn-icon flex items-center justify-center cursor-pointer"
                  >
                    <Heart
                      className={`w-4 h-4 ${
                        isSelectedWishlisted ? 'text-rose-500 fill-rose-500' : 'text-white'
                      }`}
                    />
                  </button>
                </div>
              </div>

              <AnimatePresence mode="wait">
                {fullPreviewMode ? (
                  modalBannerUrl && selectedBundle.items.some((i) => i.bannerUrl) ? (
                    <motion.div
                      key={`full-banner-${selectedBundle.id}-${previewKey}`}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                    >
                      <BannerProfilePreview
                        bannerUrl={modalBannerUrl}
                        bundle={selectedBundle}
                        user={user}
                        showFullBundle
                      />
                    </motion.div>
                  ) : (
                    <motion.div
                      key={`full-effect-${selectedBundle.id}-${previewKey}`}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                    >
                      <ProfileEffectShowcase
                        bundle={selectedBundle}
                        user={user}
                        playKey={previewKey}
                        showFullBundle
                      />
                    </motion.div>
                  )
                ) : activeModalItem.kind === 'Marco de perfil' && activeModalItem.profileFrameId ? (
                  <motion.div
                    key={`frame-${selectedBundle.id}-${activeModalItem.id}-${previewKey}`}
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.94 }}
                  >
                    <ProfileFrameShowcase
                      frameId={activeModalItem.profileFrameId}
                      bundle={selectedBundle}
                      user={user}
                      accentColor={modalSwatch}
                    />
                  </motion.div>
                ) : activeModalItem.kind === 'Banner de perfil' && activeModalItem.bannerUrl ? (
                  <motion.div
                    key={`banner-${selectedBundle.id}-${activeModalItem.id}-${previewKey}`}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                  >
                    <BannerProfilePreview
                      bannerUrl={activeModalItem.bannerUrl}
                      bundle={selectedBundle}
                      user={user}
                    />
                  </motion.div>
                ) : activeModalItem.kind === 'Placa de identificación' ? (
                  <motion.div
                    key={`plate-${selectedBundle.id}-${previewKey}`}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    className="my-2 space-y-2"
                  >
                    <p className="text-xs font-semibold text-zinc-400 px-1">
                      Vista previa en lista de miembros
                    </p>
                    <div className="rounded-2xl bg-[#13141a] border border-white/10 overflow-hidden divide-y divide-white/[0.06]">
                      <div className="px-3 py-2 flex items-center gap-3 opacity-55">
                        <UserAvatar avatar="phibi" size="md" showStatus={false} />
                        <span className="text-sm font-semibold text-white">Phibi</span>
                      </div>

                      <div className="px-3 py-2.5 flex items-center justify-between relative overflow-hidden anim-shimmer bg-[#16171f]">
                        <NameplateStripBackground
                          nameplate={activeModalItem.nameplateId || 'kintsugi-oro'}
                          accentColor={modalSwatch}
                        />
                        <div className="flex items-center gap-3 z-10">
                          <UserAvatar
                            avatar={user.avatar}
                            customAvatarUrl={user.customAvatarUrl}
                            decoration={selectedBundle.items[0]?.decorationId || 'none'}
                            decorationAccent={modalSwatch}
                            size="md"
                            showStatus={false}
                          />
                          <span
                            className={`font-display font-extrabold text-[15px] drop-shadow ${
                              activeModalItem.nameplateId === 'sakura-niebla'
                                ? 'text-zinc-900'
                                : 'text-white'
                            }`}
                          >
                            {user.displayName}
                          </span>
                        </div>
                        <NameplateRowDecor
                          nameplate={activeModalItem.nameplateId || 'kintsugi-oro'}
                        />
                      </div>

                      <div className="px-3 py-2 flex items-center gap-3 opacity-55">
                        <UserAvatar avatar="locke" size="md" showStatus={false} />
                        <span className="text-sm font-semibold text-white">Locke</span>
                      </div>
                    </div>
                  </motion.div>
                ) : activeModalItem.kind === 'Efecto de perfil' ? (
                  <motion.div
                    key={`effect-${selectedBundle.id}-${previewKey}`}
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.94 }}
                  >
                    <ProfileEffectShowcase
                      bundle={selectedBundle}
                      user={user}
                      playKey={previewKey}
                    />
                  </motion.div>
                ) : activeModalItem.kind === 'Tema de interfaz' ? (
                  <motion.div
                    key={`theme-${selectedBundle.id}-${previewKey}`}
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.94 }}
                    className={`my-2 h-52 rounded-2xl overflow-hidden relative flex items-center justify-center p-4 bg-gradient-to-br ${
                      modalTheme?.gradient || 'from-slate-900 to-zinc-950'
                    } border border-white/15`}
                  >
                    <div
                      className="w-full max-w-xs h-36 rounded-xl border border-white/20 overflow-hidden shadow-2xl flex"
                      style={{ backgroundColor: modalTheme?.stageBg || '#08101c' }}
                    >
                      <div className="w-9 bg-black/45 border-r border-white/10 p-2 flex flex-col items-center gap-2">
                        <span
                          className="w-5 h-5 rounded-lg"
                          style={{ backgroundColor: modalSwatch || '#06b6d4' }}
                        />
                        <span className="w-4 h-4 rounded-full bg-white/20" />
                        <span className="w-4 h-4 rounded-full bg-white/15" />
                      </div>
                      <div className="w-20 bg-black/25 border-r border-white/10 p-2 space-y-2">
                        <div className="h-2.5 w-14 rounded bg-white/30" />
                        <div className="h-2 w-12 rounded bg-white/15" />
                        <div className="h-2 w-10 rounded bg-white/10" />
                      </div>
                      <div className="flex-1 p-3 flex flex-col justify-between">
                        <div className="space-y-1.5">
                          <div
                            className="h-3 w-24 rounded-full"
                            style={{ backgroundColor: modalSwatch || '#06b6d4' }}
                          />
                          <div className="h-2 w-28 rounded bg-white/25" />
                        </div>
                        <div className="h-7 rounded-lg bg-white/10 border border-white/10 flex items-center px-2">
                          <span className="text-[10px] text-white/70">Tema aplicado a toda la app</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ) : activeModalItem.kind === 'Efecto de entrada de voz' ? (
                  <motion.div
                    key={`voice-${selectedBundle.id}-${previewKey}`}
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.94 }}
                    className={`my-2 h-52 rounded-2xl overflow-hidden relative flex flex-col items-center justify-center gap-3 bg-gradient-to-br ${
                      modalTheme?.gradient || 'from-slate-900 to-zinc-950'
                    } border border-white/15`}
                  >
                    <div
                      className="w-16 h-16 rounded-2xl border border-white/25 flex items-center justify-center shadow-xl"
                      style={{
                        backgroundColor: `${modalSwatch || '#a855f7'}35`,
                        boxShadow: `0 0 32px ${modalSwatch || '#a855f7'}60`,
                      }}
                    >
                      <Volume2 className="w-8 h-8 text-white" />
                    </div>
                    <button
                      type="button"
                      onClick={() => playVoiceEntryEffect(activeModalItem.voiceEntryEffectId, true)}
                      className="px-4 py-2 rounded-full bg-white/15 hover:bg-white/25 border border-white/25 text-xs font-bold text-white flex items-center gap-2 cursor-pointer"
                    >
                      <Volume2 className="w-4 h-4" />
                      <span>Probar efecto de sonido</span>
                    </button>
                  </motion.div>
                ) : activeModalItem.kind === 'Insignia exclusiva' && activeModalItem.exclusiveBadgeId ? (
                  <motion.div
                    key={`badge-${selectedBundle.id}-${previewKey}`}
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.94 }}
                    className={`my-2 h-52 rounded-2xl overflow-hidden relative flex flex-col items-center justify-center gap-2 bg-gradient-to-br ${
                      modalTheme?.gradient || 'from-slate-900 to-zinc-950'
                    } border border-white/15`}
                  >
                    <BadgeArtwork badgeId={activeModalItem.exclusiveBadgeId} unlocked size="hero" />
                    <span className="text-xs font-semibold text-purple-200">
                      Se añade y equipa en tu barra de insignias
                    </span>
                  </motion.div>
                ) : (
                  <motion.div
                    key={`deco-${selectedBundle.id}-${activeModalItem.id}-${previewKey}`}
                    initial={{ opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.92 }}
                    className={`my-2 h-52 rounded-2xl overflow-hidden relative flex items-center justify-center bg-gradient-to-br ${
                      modalTheme?.gradient || 'from-slate-900 to-zinc-950'
                    } border border-white/15`}
                  >
                    <div
                      className="absolute inset-0 pointer-events-none"
                      style={{
                        background: `radial-gradient(circle at 50% 50%, ${
                          modalSwatch ? `${modalSwatch}55` : modalTheme?.glow || 'rgba(88,101,242,0.35)'
                        } 0%, rgba(8,9,13,0.85) 75%)`,
                      }}
                    />
                    <div className="relative z-10">
                      <UserAvatar
                        avatar={user.avatar}
                        customAvatarUrl={user.customAvatarUrl}
                        decoration={activeModalItem.decorationId || 'none'}
                        decorationAccent={modalSwatch}
                        size="2xl"
                        showStatus={false}
                      />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="mt-2">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h2 className="font-display font-bold text-[21px] text-white leading-tight">
                      {selectedBundle.title}
                    </h2>
                    <p className="text-[13px] text-zinc-400 mt-0.5">
                      {fullPreviewMode
                        ? `${selectedBundle.items.length} artículos combinados · ${getCategoryLabel(
                            selectedBundle.category
                          )}`
                        : `${activeModalItem.name} · ${activeModalItem.kind}`}
                    </p>
                  </div>
                  {selectedBundle.colorSwatches && selectedBundle.colorSwatches.length > 0 && (
                    <div className="flex items-center gap-1.5 pt-1">
                      {selectedBundle.colorSwatches.map((hex) => (
                        <button
                          key={hex}
                          type="button"
                          onClick={() => setModalSwatch(hex)}
                          aria-label={`Color ${hex}`}
                          style={{ backgroundColor: hex }}
                          className={`w-5 h-5 rounded-full border-2 cursor-pointer transition-transform ${
                            modalSwatch === hex
                              ? 'border-white scale-115 shadow-lg'
                              : 'border-black/60 opacity-75 hover:opacity-100'
                          }`}
                        />
                      ))}
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-2.5 mt-3.5 overflow-x-auto no-scrollbar py-0.5">
                  {selectedBundle.items.map((item, idx) => {
                    const selected = !fullPreviewMode && idx === selectedItemIndex;
                    return (
                      <motion.button
                        key={item.id}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.94 }}
                        onClick={() => {
                          setFullPreviewMode(false);
                          setSelectedItemIndex(idx);
                          setPreviewKey((k) => k + 1);
                        }}
                        className={`w-16 h-16 shrink-0 rounded-2xl bg-[#14151b] border flex items-center justify-center relative overflow-hidden cursor-pointer transition-all ${
                          selected
                            ? 'ring-2 ring-white border-transparent shadow-md'
                            : 'border-white/10 opacity-75 hover:opacity-100'
                        }`}
                      >
                        {item.kind === 'Decoración de avatar' && item.decorationId ? (
                          <div className="w-10 h-10 relative flex items-center justify-center">
                            <div className="w-9 h-9 rounded-full overflow-hidden border border-white/25 bg-[#0e0f15]">
                              <CollectorAvatarCore
                                variant={selectedBundle.artVariant}
                                accentColor={modalSwatch}
                                fallbackArtUrl={getBundleArtUrl(selectedBundle.artVariant)}
                              />
                            </div>
                            <AvatarDecorationRing
                              decoration={item.decorationId}
                              accentColor={modalSwatch}
                            />
                          </div>
                        ) : item.kind === 'Marco de perfil' && item.profileFrameId ? (
                          <div className="w-10 h-11 rounded-lg bg-[#22242e] border border-white/25 relative flex items-center justify-center">
                            <ProfileFrameArtwork
                              frame={item.profileFrameId}
                              accentColor={modalSwatch}
                            />
                            <span className="relative z-10 text-[9px] font-bold text-white bg-black/75 px-1 py-0.5 rounded">
                              Marco
                            </span>
                          </div>
                        ) : item.kind === 'Banner de perfil' && item.bannerUrl ? (
                          <div className="w-full h-full relative flex items-center justify-center bg-zinc-900">
                            <img
                              src={item.bannerUrl}
                              alt=""
                              referrerPolicy="no-referrer"
                              className={`absolute inset-0 w-full h-full object-cover ${
                                needsEdgeCrop(item.bannerUrl) ? 'scale-[1.14]' : ''
                              }`}
                            />
                            <span className="relative z-10 text-[10px] font-bold text-white bg-black/70 px-1.5 py-0.5 rounded">
                              Banner
                            </span>
                          </div>
                        ) : item.kind === 'Placa de identificación' && item.nameplateId ? (
                          <div className="w-full h-full relative flex items-center justify-center bg-zinc-900">
                            <NameplateStripBackground
                              nameplate={item.nameplateId}
                              accentColor={modalSwatch}
                            />
                            <span className="relative z-10 text-[10px] font-bold text-white bg-black/70 px-1.5 py-0.5 rounded">
                              Placa
                            </span>
                          </div>
                        ) : item.kind === 'Tema de interfaz' ? (
                          <div className="w-full h-full relative flex flex-col items-center justify-center bg-[#0f172a] gap-1">
                            <span
                              className="w-5 h-5 rounded-full border border-white/40"
                              style={{ backgroundColor: modalSwatch || '#06b6d4' }}
                            />
                            <span className="text-[9.5px] font-bold text-white">Tema</span>
                          </div>
                        ) : item.kind === 'Efecto de entrada de voz' ? (
                          <div className="w-full h-full relative flex flex-col items-center justify-center bg-[#18122b] gap-1">
                            <Volume2 className="w-4 h-4 text-purple-300" />
                            <span className="text-[9.5px] font-bold text-white">Voz</span>
                          </div>
                        ) : item.kind === 'Insignia exclusiva' && item.exclusiveBadgeId ? (
                          <div className="w-full h-full relative flex items-center justify-center bg-[#18122b]">
                            <BadgeArtwork badgeId={item.exclusiveBadgeId} unlocked size="md" />
                          </div>
                        ) : (
                          <div className="w-full h-full relative flex items-center justify-center bg-zinc-900">
                            <div className="absolute inset-0 opacity-85">
                              <ThematicBundleArtwork variant={selectedBundle.artVariant} />
                            </div>
                            <span className="relative z-10 text-[10px] font-bold text-white bg-black/70 px-1.5 py-0.5 rounded">
                              Efecto
                            </span>
                          </div>
                        )}
                      </motion.button>
                    );
                  })}
                </div>

                <div className="mt-3.5 px-3.5 py-2.5 rounded-xl bg-[#14151b] border border-white/10 flex items-center justify-between">
                  <span className="text-xs font-semibold text-zinc-400">Precio del lote</span>
                  <span className="text-sm font-bold text-white tabular-nums">
                    ◈ {selectedBundle.priceOrbs.toLocaleString('es-ES')} Orbs · {selectedBundle.priceUsd}
                  </span>
                </div>
              </div>

              <div className="mt-4 space-y-2.5">
                <div className="flex items-center gap-2.5">
                  {isSelectedOwned ? (
                    <motion.button
                      whileTap={{ scale: 0.97 }}
                      onClick={() => {
                        onEquipBundle(selectedBundle);
                        onSelectBundle(null);
                      }}
                      className="flex-1 h-12 rounded-full dc-btn-success font-bold text-[15px] flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
                    >
                      <Check className="w-4 h-4" />
                      <span>Equipar en tu perfil</span>
                    </motion.button>
                  ) : user.orbs >= selectedBundle.priceOrbs ? (
                    <motion.button
                      whileTap={{ scale: 0.97 }}
                      onClick={() => {
                        onBuyBundle(selectedBundle, true);
                        setJustBoughtId(selectedBundle.id);
                        if (boughtTimerRef.current !== null) window.clearTimeout(boughtTimerRef.current);
                        boughtTimerRef.current = window.setTimeout(() => setJustBoughtId(null), 1600);
                      }}
                      className="flex-1 h-12 rounded-full dc-btn-primary font-bold text-[15px] cursor-pointer flex items-center justify-center gap-2 whitespace-nowrap"
                    >
                      {justBoughtId === selectedBundle.id && (
                        <Sparkles className="w-4 h-4 animate-spin" />
                      )}
                      <span>
                        Comprar lote (◈ {selectedBundle.priceOrbs.toLocaleString('es-ES')})
                      </span>
                    </motion.button>
                  ) : isOwner ? (
                    <motion.button
                      whileTap={{ scale: 0.97 }}
                      onClick={() => {
                        onBuyBundle(selectedBundle, false);
                        setJustBoughtId(selectedBundle.id);
                        if (boughtTimerRef.current !== null) window.clearTimeout(boughtTimerRef.current);
                        boughtTimerRef.current = window.setTimeout(() => setJustBoughtId(null), 1600);
                      }}
                      className="flex-1 h-12 rounded-full bg-white text-[#09090d] hover:bg-zinc-200 font-bold text-[15px] cursor-pointer flex items-center justify-center gap-2 whitespace-nowrap shadow-lg"
                    >
                      <Crown className="w-4 h-4" />
                      <span>Obtener gratis (Owner)</span>
                    </motion.button>
                  ) : (
                    <button
                      type="button"
                      disabled
                      className="flex-1 h-12 rounded-full bg-[#1b1d24] border border-white/10 text-zinc-400 font-bold text-[13px] cursor-not-allowed flex items-center justify-center gap-2 px-4 whitespace-nowrap"
                    >
                      <Lock className="w-4 h-4 shrink-0 text-amber-400" />
                      <span className="truncate">
                        Faltan ◈ {(selectedBundle.priceOrbs - user.orbs).toLocaleString('es-ES')} Orbs ({selectedBundle.priceUsd})
                      </span>
                    </button>
                  )}

                  <motion.button
                    whileTap={user.orbs >= selectedBundle.priceOrbs ? { scale: 0.94 } : undefined}
                    onClick={() => {
                      if (user.orbs < selectedBundle.priceOrbs) return;
                      setShowGiftModal(true);
                    }}
                    disabled={user.orbs < selectedBundle.priceOrbs}
                    aria-label="Regalar lote"
                    title={
                      user.orbs >= selectedBundle.priceOrbs
                        ? 'Enviar regalo (desbloquea insignia Hacer regalos)'
                        : 'Necesitas suficientes Orbs para regalar este lote'
                    }
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${
                      user.orbs >= selectedBundle.priceOrbs
                        ? 'dc-btn-primary cursor-pointer'
                        : 'bg-[#1b1d24] border border-white/10 text-zinc-500 cursor-not-allowed'
                    }`}
                  >
                    <Gift className="w-5 h-5" />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Gift Recipient Modal */}
      <AnimatePresence>
        {showGiftModal && selectedBundle && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowGiftModal(false)}
            className="fixed inset-0 z-[60] bg-black/75 backdrop-blur-xs flex items-end md:items-center justify-center p-0 md:p-4"
          >
            <motion.div
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 30, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-sm bg-[#0e0f14] rounded-t-3xl md:rounded-3xl border border-white/10 p-5 space-y-4 shadow-2xl"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Gift className="w-5 h-5 text-indigo-400" />
                  <h3 className="font-display font-bold text-base text-white">Enviar regalo</h3>
                </div>
                <button
                  onClick={() => setShowGiftModal(false)}
                  className="w-8 h-8 rounded-full dc-btn-icon flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <p className="text-xs text-zinc-400">
                Elige a un amigo para regalarle <strong className="text-white">{selectedBundle.title}</strong> (◈{' '}
                {selectedBundle.priceOrbs} Orbs). Desbloquearás o subirás la insignia{' '}
                <strong className="text-white">Hacer regalos</strong>.
              </p>

              <div className="space-y-1.5 max-h-60 overflow-y-auto">
                {(() => {
                  const giftableFriends = dms.filter((d) => !d.isGroup && !d.isBot);
                  if (giftableFriends.length === 0) {
                    return (
                      <div className="p-4 rounded-2xl bg-[#14151b] border border-white/10 text-center text-xs text-zinc-400">
                        No hay amigos disponibles en tus mensajes directos para enviar este regalo.
                      </div>
                    );
                  }
                  return giftableFriends.map((friend) => (
                    <button
                      key={friend.id}
                      onClick={() => {
                        onGiftBundle(selectedBundle, friend.id, friend.name);
                        setShowGiftModal(false);
                        setGiftSentToast(`Regalo enviado a ${friend.name}`);
                        if (giftTimerRef.current !== null) window.clearTimeout(giftTimerRef.current);
                        giftTimerRef.current = window.setTimeout(() => setGiftSentToast(null), 2800);
                      }}
                      className="w-full p-2.5 rounded-2xl bg-[#14151b] hover:bg-[#1c1e26] border border-white/10 flex items-center justify-between gap-3 cursor-pointer transition-colors"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <UserAvatar
                          avatar={friend.avatar}
                          status={friend.status}
                          size="sm"
                          borderColor="#14151b"
                        />
                        <span className="text-sm font-bold text-white truncate">
                          {friend.name}
                        </span>
                      </div>
                      <span className="px-3 py-1 rounded-full dc-btn-primary text-xs font-bold shrink-0">
                        Regalar
                      </span>
                    </button>
                  ));
                })()}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
