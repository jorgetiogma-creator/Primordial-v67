import {
  BadgeDefinition,
  ChatMessage,
  DirectMessageThread,
  DropInVoiceRoom,
  FriendActivity,
  NotificationItem,
  PublicUserProfile,
  Quest,
  Server,
  ShopBundle,
  ThemeMode,
  UserProfile,
} from '../types/discord';
import bannerAtelierAurora from '../assets/images/banner_atelier_aurora_1795875490026.jpg';
import bannerKintsugiObsidian from '../assets/images/banner_kintsugi_obsidian_1795875491079.jpg';
import bannerEclipseCosmos from '../assets/images/banner_eclipse_cosmos_1795875491619.jpg';
import bannerSakuraTwilight from '../assets/images/banner_sakura_twilight_1795875492653.jpg';
import bannerChronosHorizon from '../assets/images/banner_chronos_horizon_1795875492224.jpg';
import bannerCarmesiDusk from '../assets/images/banner_carmesi_dusk_1795875491288.jpg';

export const INITIAL_USER: UserProfile = {
  id: 'guest',
  displayName: 'Usuario',
  username: 'usuario',
  pronouns: '',
  displayNameStyle: 'default',
  status: 'online',
  customStatus: '',
  bio: 'Miembro de Primordial.',
  bannerColor: '#5865F2',
  avatar: 'discord-blurple',
  decoration: 'none',
  profileEffect: 'none',
  profileFrame: 'none',
  nameplate: 'none',
  orbs: 1200,
  memberSince: 'Noviembre 2026',
  note: '',
  nitroTier: 'none',
  serverTag: '',
  unlockedBadgeIds: ['hypesquad'],
  equippedBadgeIds: ['hypesquad'],
  boostsGiven: 0,
  boostStreakMonths: 0,
  giftsSent: 0,
  streamHours: 0,
  gamesPlayedCount: 0,
  accountYears: 0,
  betaTestsCount: 0,
  perServerProfiles: {},
};

export const INITIAL_ACTIVITIES: FriendActivity[] = [];

export const INITIAL_DMS: DirectMessageThread[] = [];

export const INITIAL_SERVERS: Server[] = [];

export interface DiscoverableCommunity {
  name: string;
  category: string;
  members: string;
  online: string;
  desc: string;
  thumb: string;
}

export const DISCOVERABLE_COMMUNITIES: DiscoverableCommunity[] = [];

export interface SearchableFriendEntry {
  id: string;
  displayName: string;
  username: string;
  avatar: PublicUserProfile['avatar'];
  status: PublicUserProfile['status'];
  bio: string;
  customStatus?: string;
}

export const FRIEND_DIRECTORY: SearchableFriendEntry[] = [];

export const PRIMORDIAL_BOT_DM_ID = 'dm-primordial-bot';

export const EPHEMERAL_STATUS_PRESETS: {
  id: string;
  emoji: string;
  label: string;
  text: string;
}[] = [
  { id: 'playing', emoji: '🎮', label: 'Jugando', text: '🎮 Jugando con el squad' },
  { id: 'music', emoji: '🎧', label: 'Escuchando música', text: '🎧 Escuchando música lo-fi' },
  { id: 'chill', emoji: '☕', label: 'Chill', text: '☕ De chill, escribe para hablar' },
  { id: 'available', emoji: '💬', label: 'Disponible', text: '💬 Disponible para chatear' },
  { id: 'study', emoji: '⚡', label: 'En foco', text: '⚡ En modo estudio / proyecto' },
];

export const INITIAL_DROPIN_ROOMS: DropInVoiceRoom[] = [
  {
    id: 'dropin-cafe',
    name: 'Café Primordial',
    topic: 'Entra y sal libremente para charlar un rato',
    category: 'Social',
    accentColor: '#8b5cf6',
    emoji: '☕',
    participants: [
      { id: 'bot-host-1', name: 'Primordial Bot', avatar: 'primordial-bot', speaking: false, muted: false },
    ],
  },
  {
    id: 'dropin-gaming',
    name: 'Gaming Drop-in',
    topic: 'Arma partida rápida sin llamada formal',
    category: 'Gaming',
    accentColor: '#22c55e',
    emoji: '🎮',
    participants: [],
  },
  {
    id: 'dropin-lofi',
    name: 'Música & Focus',
    topic: 'Sala abierta para escuchar beats o estudiar',
    category: 'Música',
    accentColor: '#06b6d4',
    emoji: '🎧',
    participants: [],
  },
];

export const CURATED_PUBLIC_SERVERS: Server[] = [
  {
    id: 'srv-public-lounge',
    name: 'Primordial Lounge',
    shortCode: 'PL',
    iconStyle: 'custom',
    customEmoji: '✨',
    accentColor: '#8b5cf6',
    bannerColor: '#3b1d7a',
    description: 'Sala principal de bienvenida, presentaciones y charlas rápidas con la comunidad.',
    memberCount: 1420,
    memberCountDisplay: '1.4k',
    onlineCount: 184,
    boostLevel: 2,
    boostCount: 7,
    isDiscoverable: true,
    communityEnabled: true,
    activeServerTag: 'PL',
    channels: [
      {
        id: 'ch-lounge-general',
        name: 'general',
        type: 'text',
        category: 'BIENVENIDA',
        topic: 'Preséntate, comparte tu nota rápida o conversa con la comunidad.',
        messages: [
          {
            id: 'msg-pub-lounge-1',
            authorId: 'primordial-bot',
            authorName: 'Primordial Bot',
            authorAvatar: 'primordial-bot',
            authorIsBot: true,
            authorTag: 'APP',
            timestamp: 'Hoy',
            content:
              '¡Bienvenido a **Primordial Lounge**! Puedes saludar aquí, probar salas Drop-in de voz o ganar Orbs gratis con cada mensaje.',
            reactions: [
              { emoji: '👋', count: 18, reacted: false },
              { emoji: '💜', count: 12, reacted: false },
            ],
          },
        ],
      },
      {
        id: 'ch-lounge-presentaciones',
        name: 'presentaciones',
        type: 'text',
        category: 'BIENVENIDA',
        topic: 'Cuenta qué te gusta hacer y encuentra gente con gustos similares.',
        messages: [
          {
            id: 'msg-pub-lounge-2',
            authorId: 'primordial-bot',
            authorName: 'Primordial Bot',
            authorAvatar: 'primordial-bot',
            authorIsBot: true,
            authorTag: 'APP',
            timestamp: 'Hoy',
            content: '¿Qué juegas o escuchas últimamente? Deja tu saludo para romper el hielo.',
            reactions: [{ emoji: '🔥', count: 7, reacted: false }],
          },
        ],
      },
      {
        id: 'ch-lounge-voz',
        name: 'Café Drop-in',
        type: 'voice',
        category: 'VOZ ABIERTA',
        topic: 'Entrada rápida sin llamada formal',
        voiceParticipants: [],
        messages: [],
      },
    ],
  },
  {
    id: 'srv-public-gaming',
    name: 'Gaming & Squads',
    shortCode: 'GS',
    iconStyle: 'custom',
    customEmoji: '🎮',
    accentColor: '#22c55e',
    bannerColor: '#0f3d26',
    description: 'Encuentra dúo o squad para Valorant, Minecraft, Fortnite, ZZZ y juegos cooperativos.',
    memberCount: 2850,
    memberCountDisplay: '2.8k',
    onlineCount: 312,
    boostLevel: 3,
    boostCount: 14,
    isDiscoverable: true,
    communityEnabled: true,
    activeServerTag: 'GG',
    channels: [
      {
        id: 'ch-gaming-lfg',
        name: 'buscar-equipo',
        type: 'text',
        category: 'SQUADS',
        topic: 'Di tu juego y región para armar partida al instante.',
        messages: [
          {
            id: 'msg-pub-gaming-1',
            authorId: 'primordial-bot',
            authorName: 'Primordial Bot',
            authorAvatar: 'primordial-bot',
            authorIsBot: true,
            authorTag: 'APP',
            timestamp: 'Hoy',
            content: '¿Buscas equipo? Escribe el juego y únete directo al canal **Voz Squad**.',
            reactions: [{ emoji: '🎮', count: 21, reacted: false }],
          },
        ],
      },
      {
        id: 'ch-gaming-clips',
        name: 'clips-y-logros',
        type: 'text',
        category: 'SQUADS',
        topic: 'Comparte capturas y mejores momentos.',
        messages: [],
      },
      {
        id: 'ch-gaming-voz',
        name: 'Voz Squad Drop-in',
        type: 'voice',
        category: 'VOZ ABIERTA',
        topic: 'Salta directo a jugar',
        voiceParticipants: [],
        messages: [],
      },
    ],
  },
  {
    id: 'srv-public-music',
    name: 'Música & Lo-Fi',
    shortCode: 'ML',
    iconStyle: 'custom',
    customEmoji: '🎧',
    accentColor: '#06b6d4',
    bannerColor: '#0d3647',
    description: 'Playlists compartidas, sesiones lo-fi, recomendaciones musicales y salas de escucha.',
    memberCount: 980,
    memberCountDisplay: '980',
    onlineCount: 95,
    boostLevel: 1,
    boostCount: 4,
    isDiscoverable: true,
    communityEnabled: true,
    activeServerTag: 'FM',
    channels: [
      {
        id: 'ch-music-now',
        name: 'que-escuchas',
        type: 'text',
        category: 'SONIDO',
        topic: 'Comparte el tema que tienes en bucle hoy.',
        messages: [
          {
            id: 'msg-pub-music-1',
            authorId: 'primordial-bot',
            authorName: 'Primordial Bot',
            authorAvatar: 'primordial-bot',
            authorIsBot: true,
            authorTag: 'APP',
            timestamp: 'Hoy',
            content: 'Deja aquí tu canción del día o entra a **Radio Lo-Fi** mientras chateas.',
            reactions: [{ emoji: '🎵', count: 14, reacted: false }],
          },
        ],
      },
      {
        id: 'ch-music-voz',
        name: 'Radio Lo-Fi Drop-in',
        type: 'voice',
        category: 'VOZ ABIERTA',
        topic: 'Sala relajada de audio abierto',
        voiceParticipants: [],
        messages: [],
      },
    ],
  },
  {
    id: 'srv-public-art',
    name: 'Arte, Diseño & Tech',
    shortCode: 'AT',
    iconStyle: 'custom',
    customEmoji: '🎨',
    accentColor: '#ec4899',
    bannerColor: '#4c1138',
    description: 'Espacio para ilustradores, desarrolladores, editores y creadores digitales.',
    memberCount: 1140,
    memberCountDisplay: '1.1k',
    onlineCount: 118,
    boostLevel: 2,
    boostCount: 6,
    isDiscoverable: true,
    communityEnabled: true,
    activeServerTag: 'ART',
    channels: [
      {
        id: 'ch-art-showcase',
        name: 'galeria-y-proyectos',
        type: 'text',
        category: 'ESTUDIO',
        topic: 'Muestra diseños, avatares, código o ideas en progreso.',
        messages: [
          {
            id: 'msg-pub-art-1',
            authorId: 'primordial-bot',
            authorName: 'Primordial Bot',
            authorAvatar: 'primordial-bot',
            authorIsBot: true,
            authorTag: 'APP',
            timestamp: 'Hoy',
            content: 'Comparte tu último proyecto o pide feedback de diseño y desarrollo.',
            reactions: [{ emoji: '✨', count: 15, reacted: false }],
          },
        ],
      },
      {
        id: 'ch-art-voz',
        name: 'Mesa Creativa',
        type: 'voice',
        category: 'VOZ ABIERTA',
        topic: 'Charla abierta mientras creas',
        voiceParticipants: [],
        messages: [],
      },
    ],
  },
  {
    id: 'srv-public-anime',
    name: 'Anime & Cultura',
    shortCode: 'AC',
    iconStyle: 'custom',
    customEmoji: '🌙',
    accentColor: '#f59e0b',
    bannerColor: '#4a260a',
    description: 'Debates de estrenos, manga, bandas sonoras y recomendaciones sin spoilers.',
    memberCount: 1760,
    memberCountDisplay: '1.7k',
    onlineCount: 204,
    boostLevel: 2,
    boostCount: 9,
    isDiscoverable: true,
    communityEnabled: true,
    activeServerTag: 'ANI',
    channels: [
      {
        id: 'ch-anime-general',
        name: 'estrenos-y-manga',
        type: 'text',
        category: 'CULTURA',
        topic: 'Habla de tus series favoritas y pide recomendaciones.',
        messages: [
          {
            id: 'msg-pub-anime-1',
            authorId: 'primordial-bot',
            authorName: 'Primordial Bot',
            authorAvatar: 'primordial-bot',
            authorIsBot: true,
            authorTag: 'APP',
            timestamp: 'Hoy',
            content: '¿Qué serie o manga recomiendas para ver este fin de semana?',
            reactions: [{ emoji: '🍿', count: 19, reacted: false }],
          },
        ],
      },
      {
        id: 'ch-anime-voz',
        name: 'Watchparty Drop-in',
        type: 'voice',
        category: 'VOZ ABIERTA',
        topic: 'Sala rápida de comentarios',
        voiceParticipants: [],
        messages: [],
      },
    ],
  },
];

export function createWelcomeBotThread(displayName?: string): DirectMessageThread {
  const safeName = displayName && displayName !== 'Usuario' ? displayName : 'viajero';
  return {
    id: PRIMORDIAL_BOT_DM_ID,
    name: 'Primordial Bot',
    username: 'primordial.bot',
    avatar: 'primordial-bot',
    isBot: true,
    pinned: true,
    favorite: true,
    status: 'online',
    serverTag: 'APP',
    lastMessagePreview: '👋 ¡Bienvenido! Prueba /ayuda o personaliza tu perfil.',
    lastTimestamp: 'Fijado',
    messages: [
      {
        id: 'bot-welcome-1',
        authorId: 'primordial-bot',
        authorName: 'Primordial Bot',
        authorAvatar: 'primordial-bot',
        authorIsBot: true,
        authorTag: 'APP',
        timestamp: 'Hoy',
        pinned: true,
        content:
          `¡Hola **${safeName}**! Soy **Primordial Bot**, tu guía interactivo.\n\nDesde aquí puedes configurar tu perfil, probar comandos como **/ayuda**, **/orbs**, **/tema**, **/voz** o descubrir comunidades activas con un clic.`,
        reactions: [{ emoji: '💜', count: 1, reacted: true }],
        quickReplies: [
          { id: 'qr-help', label: '⚡ Probar /ayuda', command: '/ayuda' },
          { id: 'qr-orbs', label: '💎 ¿Cómo gano Orbs?', command: '/orbs' },
          { id: 'qr-profile', label: '🎨 Configurar perfil', navigateTo: 'tu' },
          { id: 'qr-discover', label: '🧭 Explorar servidores', navigateTo: 'discover' },
          { id: 'qr-shop', label: '🛍️ Ir a Tienda', navigateTo: 'tienda' },
        ],
      },
    ],
  };
}

export function generateBotReply(
  rawInput: string,
  user: UserProfile,
  currentTheme: ThemeMode
): ChatMessage {
  const clean = rawInput.trim().toLowerCase();
  let content = '';
  let quickReplies: ChatMessage['quickReplies'] = [
    { id: 'qr-cmd-ayuda', label: '📜 Ver comandos', command: '/ayuda' },
    { id: 'qr-cmd-orbs', label: '💎 Ver mis Orbs', command: '/orbs' },
    { id: 'qr-nav-tienda', label: '🛍️ Tienda', navigateTo: 'tienda' },
  ];

  if (clean.startsWith('/ayuda') || clean === 'ayuda' || clean === 'help') {
    content =
      '✨ **Comandos disponibles de Primordial Bot**\n' +
      '• **/perfil** — Revisa tu perfil, insignia y personalización\n' +
      '• **/orbs** — Consulta tu saldo y cómo ganar Orbs gratis\n' +
      '• **/tema** — Opciones de temas de interfaz de la Tienda\n' +
      '• **/voz** — Salas Drop-in y efectos de entrada de voz\n' +
      '• **/estado** — Cómo publicar notas rápidas efímeras\n' +
      '• **/amigos** — Genera tu enlace directo para invitar amigos';
    quickReplies = [
      { id: 'qr-1', label: '💎 /orbs', command: '/orbs' },
      { id: 'qr-2', label: '🎨 /perfil', command: '/perfil' },
      { id: 'qr-3', label: '🎙️ /voz', command: '/voz' },
      { id: 'qr-4', label: '🔗 /amigos', command: '/amigos' },
    ];
  } else if (clean.startsWith('/orbs') || clean.includes('orb')) {
    content =
      `💎 Tienes **${user.orbs.toLocaleString('es-ES')} Orbs** en tu cuenta.\n\n` +
      'Ganas **Orbs gratis por tu actividad**:\n' +
      '• **+15 Orbs** al enviar mensajes en chats y servidores\n' +
      '• **+25 Orbs** al publicar una nota o estado rápido\n' +
      '• **+30 Orbs** al entrar a una sala de voz Drop-in o comunidad\n' +
      '• **+100 Orbs** al compartir o abrir un enlace de invitación';
    quickReplies = [
      { id: 'qr-shop-orbs', label: '🛍️ Canjear en Tienda', navigateTo: 'tienda' },
      { id: 'qr-quests-orbs', label: '🏆 Ver Misiones', navigateTo: 'misiones' },
      { id: 'qr-voice-orbs', label: '🎙️ Probar sala Drop-in', navigateTo: 'voice' },
    ];
  } else if (clean.startsWith('/perfil')) {
    content =
      `🪪 **Resumen de tu perfil**: **${user.displayName}** (@${user.username})\n` +
      `• Marco activo: **${user.profileFrame || 'none'}**\n` +
      `• Insignias equipadas: **${user.equippedBadgeIds.length}**\n\n` +
      'Toca el botón de abajo para editar tu biografía, foto, color del nombre o marco.';
    quickReplies = [
      { id: 'qr-edit-prof', label: '✏️ Abrir Mi Perfil', navigateTo: 'tu' },
      { id: 'qr-shop-prof', label: '✨ Marcos y Temas', navigateTo: 'tienda' },
    ];
  } else if (clean.startsWith('/tema')) {
    content =
      `🎨 Tu tema actual de interfaz es **${currentTheme}**.\n` +
      'En la **Tienda** puedes desbloquear los temas **Cyber Neón**, **Esmeralda** y **Carmesí Nocturno** usando tus Orbs ganados por actividad.';
    quickReplies = [
      { id: 'qr-open-shop-theme', label: '🎨 Ver Temas en Tienda', navigateTo: 'tienda' },
    ];
  } else if (clean.startsWith('/voz')) {
    content =
      '🎙️ Las **Salas Drop-in** te permiten entrar y salir de voz con un toque, sin llamadas formales.\n' +
      `Tu efecto de entrada actual es: **${user.voiceEntryEffect || 'Estándar'}**. ¡Consigue sonidos Arcade, Cyber Warp o Aurora en la Tienda!`;
    quickReplies = [
      { id: 'qr-join-dropin', label: '🔊 Entrar a Café Primordial', navigateTo: 'voice' },
      { id: 'qr-shop-voice', label: '🎵 Ver Efectos de Voz', navigateTo: 'tienda' },
    ];
  } else if (clean.startsWith('/estado') || clean.startsWith('/nota')) {
    content =
      '📝 En la parte superior de **Mensajes**, toca **"+ Tu nota"** para compartir qué estás jugando, escuchando música o si estás disponible. ¡Además te da **+25 Orbs**!';
    quickReplies = [
      { id: 'qr-friends-note', label: '👥 Invitar amigos', command: '/amigos' },
    ];
  } else if (clean.startsWith('/amigos') || clean.startsWith('/invitar')) {
    content =
      '🔗 Desde **Añadir amigo** puedes copiar tu **enlace de invitación directo** o enviarlo por **WhatsApp** con un clic para sumar amigos externos y ganar **+100 Orbs**.';
    quickReplies = [
      { id: 'qr-open-friends', label: '🔗 Abrir Invitaciones', navigateTo: 'amigos' },
    ];
  } else if (clean.startsWith('/tienda')) {
    content =
      '🛍️ En la **Tienda** encontrarás marcos desde **60 Orbs**, temas completos para la app, efectos de entrada en salas de voz e insignias exclusivas.';
    quickReplies = [{ id: 'qr-go-tienda', label: '🛍️ Ir a Tienda ahora', navigateTo: 'tienda' }];
  } else {
    content =
      `¡Recibido, **${user.displayName}**! 😊 Puedes escribir **/ayuda** para ver todos mis comandos o elegir una acción rápida debajo:`;
    quickReplies = [
      { id: 'qr-f-1', label: '⚡ /ayuda', command: '/ayuda' },
      { id: 'qr-f-2', label: '🧭 Descubrir comunidades', navigateTo: 'discover' },
      { id: 'qr-f-3', label: '🎙️ Sala Drop-in', navigateTo: 'voice' },
      { id: 'qr-f-4', label: '🔗 Invitar amigos', navigateTo: 'amigos' },
    ];
  }

  return {
    id: `bot-reply-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    authorId: 'primordial-bot',
    authorName: 'Primordial Bot',
    authorAvatar: 'primordial-bot',
    authorIsBot: true,
    authorTag: 'APP',
    timestamp: new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' }),
    createdAtMs: Date.now(),
    content,
    reactions: [],
    quickReplies,
  };
}

export const INITIAL_QUESTS: Quest[] = [
  {
    id: 'q-dune',
    title: 'MISIÓN DUNE: PART THREE',
    sponsor: 'Warner Bros. Pictures',
    endsAt: 'Acaba el 27/11',
    rewardOrbs: 200,
    nitroMultiplier: 'Desbloquea x1,2',
    description: '¡Ve el vídeo para ganar 200 Orbs!',
    ctaLabel: 'Ver 3 min',
    secondaryLabel: 'Unirse al servid...',
    durationSeconds: 180,
    artVariant: 'dune',
    claimed: false,
  },
  {
    id: 'q-badges',
    title: 'MISIÓN BADGES 2.0',
    sponsor: 'Discord',
    endsAt: 'Acaba el 30/11',
    rewardOrbs: 200,
    nitroMultiplier: 'Desbloquea x1,2',
    description: '¡Ve el vídeo para ganar 200 Orbs!',
    ctaLabel: 'Ver 50 s',
    secondaryLabel: 'Más información',
    durationSeconds: 50,
    artVariant: 'badges',
    claimed: false,
  },
  {
    id: 'q-exterminauts',
    title: 'MISIÓN EXTERMINAUTS TRAILER',
    sponsor: 'Level Infinite',
    endsAt: 'Acaba el 16/12',
    rewardOrbs: 200,
    nitroMultiplier: 'Desbloquea x1,2',
    description: '¡Ve el vídeo para ganar 200 Orbs!',
    ctaLabel: 'Ver 1 min',
    secondaryLabel: 'Más información',
    durationSeconds: 60,
    artVariant: 'exterminauts',
    claimed: false,
  },
  {
    id: 'q-dec4-01',
    title: 'ANUNCIO CYBERPUNK 2077: PHANTOM LIBERTY',
    sponsor: 'CD PROJEKT RED',
    endsAt: 'Acaba el 4/12',
    rewardOrbs: 250,
    nitroMultiplier: 'Máx. 300 Orbs',
    description: 'Ve el anuncio de Dogtown para conseguir 250 Orbs.',
    ctaLabel: 'Ver 30 s',
    secondaryLabel: 'Detalles',
    durationSeconds: 30,
    artVariant: 'ad',
    isLimitedTime: true,
    category: 'Videojuego',
    adBrand: 'CYBERPUNK 2077',
    adTagline: 'Edición Definitiva · Dogtown te espera',
    bannerGradient: ['#b91c1c', '#18181b', '#eab308'],
    claimed: false,
  },
  {
    id: 'q-dec4-02',
    title: 'ANUNCIO VALORANT: ACTO INVIERNO',
    sponsor: 'Riot Games',
    endsAt: 'Acaba el 4/12',
    rewardOrbs: 300,
    nitroMultiplier: 'Máx. 300 Orbs',
    description: 'Mira el tráiler del nuevo pase de batalla por 300 Orbs.',
    ctaLabel: 'Ver 45 s',
    secondaryLabel: 'Detalles',
    durationSeconds: 45,
    artVariant: 'ad',
    isLimitedTime: true,
    category: 'Esports',
    adBrand: 'VALORANT',
    adTagline: 'Nuevo mapa y colección Nocturnum',
    bannerGradient: ['#e11d48', '#0f172a', '#38bdf8'],
    claimed: false,
  },
  {
    id: 'q-dec4-03',
    title: 'ANUNCIO SPOTIFY WRAPPED EN DIRECTO',
    sponsor: 'Spotify',
    endsAt: 'Acaba el 4/12',
    rewardOrbs: 200,
    nitroMultiplier: 'Máx. 300 Orbs',
    description: 'Descubre el anuncio musical del año y gana 200 Orbs.',
    ctaLabel: 'Ver 20 s',
    secondaryLabel: 'Detalles',
    durationSeconds: 20,
    artVariant: 'ad',
    isLimitedTime: true,
    category: 'Música',
    adBrand: 'SPOTIFY',
    adTagline: 'Tu banda sonora de todo el año',
    bannerGradient: ['#16a34a', '#052e16', '#18181b'],
    claimed: false,
  },
  {
    id: 'q-dec4-04',
    title: 'ANUNCIO MONSTER HUNTER WILDS',
    sponsor: 'Capcom',
    endsAt: 'Acaba el 4/12',
    rewardOrbs: 280,
    nitroMultiplier: 'Máx. 300 Orbs',
    description: 'Explora las Tierras Prohibidas en este anuncio por 280 Orbs.',
    ctaLabel: 'Ver 40 s',
    secondaryLabel: 'Detalles',
    durationSeconds: 40,
    artVariant: 'ad',
    isLimitedTime: true,
    category: 'Videojuego',
    adBrand: 'MONSTER HUNTER',
    adTagline: 'Caza cooperativa de nueva generación',
    bannerGradient: ['#b45309', '#1c1917', '#dc2626'],
    claimed: false,
  },
  {
    id: 'q-dec4-05',
    title: 'ANUNCIO NVIDIA GEFORCE RTX SERIE 50',
    sponsor: 'NVIDIA GeForce',
    endsAt: 'Acaba el 4/12',
    rewardOrbs: 300,
    nitroMultiplier: 'Máx. 300 Orbs',
    description: 'Ve la presentación de DLSS Ray Reconstruction y gana 300 Orbs.',
    ctaLabel: 'Ver 45 s',
    secondaryLabel: 'Detalles',
    durationSeconds: 45,
    artVariant: 'ad',
    isLimitedTime: true,
    category: 'Hardware',
    adBrand: 'NVIDIA RTX',
    adTagline: 'Trazado de rayos completo e IA local',
    bannerGradient: ['#65a30d', '#09090b', '#1e293b'],
    claimed: false,
  },
];

export function createStudioBannerDataUrl(
  c1: string,
  c2: string,
  accent: string = '#ffffff',
  style: 'gradient' | 'horizon' | 'split' = 'gradient'
): string {
  const stars =
    "<circle cx='115' cy='62' r='1.3' fill='#ffffff' fill-opacity='0.48'/><circle cx='264' cy='96' r='1' fill='#ffffff' fill-opacity='0.35'/><circle cx='492' cy='48' r='1.4' fill='#ffffff' fill-opacity='0.45'/><circle cx='668' cy='84' r='1.1' fill='#ffffff' fill-opacity='0.4'/><circle cx='814' cy='58' r='1.5' fill='#ffffff' fill-opacity='0.5'/>";

  const artwork =
    style === 'horizon'
      ? `<ellipse cx='670' cy='115' rx='360' ry='150' fill='${accent}' fill-opacity='0.18'/><path d='M0 248 Q220 198 440 228 T900 202 L900 320 L0 320 Z' fill='${c2}' fill-opacity='0.82'/><path d='M0 274 Q290 232 560 258 T900 242 L900 320 L0 320 Z' fill='#040508' fill-opacity='0.65'/><path d='M0 248 Q220 198 440 228 T900 202' fill='none' stroke='${accent}' stroke-opacity='0.34' stroke-width='1.5'/>`
      : style === 'split'
      ? `<circle cx='710' cy='96' r='185' fill='${accent}' fill-opacity='0.16'/><circle cx='710' cy='96' r='92' fill='none' stroke='${accent}' stroke-opacity='0.28' stroke-width='1.2'/><path d='M-20 320 C190 200 380 265 610 175 C750 120 845 140 920 105 L920 320 Z' fill='${accent}' fill-opacity='0.09'/><path d='M0 320 C240 240 460 290 900 185 L900 320 Z' fill='#040508' fill-opacity='0.62'/>`
      : `<ellipse cx='740' cy='60' rx='340' ry='210' fill='${accent}' fill-opacity='0.2'/><ellipse cx='190' cy='280' rx='320' ry='180' fill='${accent}' fill-opacity='0.12'/><path d='M0 242 C180 182 390 282 610 218 C750 178 835 198 900 176' fill='none' stroke='${accent}' stroke-opacity='0.26' stroke-width='1.5'/><path d='M0 268 C220 212 430 302 650 240 C770 206 845 224 900 206 L900 320 L0 320 Z' fill='#040508' fill-opacity='0.58'/>`;

  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 900 320' preserveAspectRatio='xMidYMid slice'><defs><linearGradient id='g' x1='0%' y1='0%' x2='100%' y2='100%'><stop offset='0%' stop-color='${c1}'/><stop offset='52%' stop-color='${c2}'/><stop offset='100%' stop-color='#05060a'/></linearGradient><linearGradient id='gloss' x1='0%' y1='0%' x2='0%' y2='100%'><stop offset='0%' stop-color='#ffffff' stop-opacity='0.09'/><stop offset='40%' stop-color='#ffffff' stop-opacity='0'/></linearGradient></defs><rect width='900' height='320' fill='url(#g)'/>${stars}${artwork}<rect width='900' height='320' fill='url(#gloss)'/></svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export const STUDIO_BANNERS = {
  atelier: bannerAtelierAurora,
  kintsugi: bannerKintsugiObsidian,
  eclipse: bannerEclipseCosmos,
  sakura: bannerSakuraTwilight,
  chronos: bannerChronosHorizon,
  carmesi: bannerCarmesiDusk,
  oled: createStudioBannerDataUrl('#111218', '#050507', '#a1a1aa', 'horizon'),
  dusk: createStudioBannerDataUrl('#2e286b', '#0d1024', '#818cf8', 'gradient'),
  titanio: createStudioBannerDataUrl('#272932', '#0a0b0e', '#e4e4e7', 'horizon'),
  zafiro: createStudioBannerDataUrl('#0d315c', '#060c1a', '#38bdf8', 'gradient'),
  esmeralda: createStudioBannerDataUrl('#08352a', '#040e0b', '#34d399', 'gradient'),
  arena: createStudioBannerDataUrl('#3d2a18', '#110d09', '#fbbf24', 'split'),
  grafito: createStudioBannerDataUrl('#1e2028', '#09090d', '#94a3b8', 'split'),
  platino: createStudioBannerDataUrl('#334155', '#0d1322', '#e2e8f0', 'horizon'),
};

export const CURATED_BANNER_PRESETS: { id: string; name: string; url: string }[] = [
  { id: 'atelier', name: 'Aurora Ártica', url: STUDIO_BANNERS.atelier },
  { id: 'kintsugi', name: 'Obsidiana & Oro', url: STUDIO_BANNERS.kintsugi },
  { id: 'eclipse', name: 'Eclipse Cósmico', url: STUDIO_BANNERS.eclipse },
  { id: 'sakura', name: 'Crepúsculo Sakura', url: STUDIO_BANNERS.sakura },
  { id: 'chronos', name: 'Horizonte Glacial', url: STUDIO_BANNERS.chronos },
  { id: 'carmesi', name: 'Cumbre Carmesí', url: STUDIO_BANNERS.carmesi },
  { id: 'dusk', name: 'Índigo Nocturno', url: STUDIO_BANNERS.dusk },
  { id: 'zafiro', name: 'Zafiro Profundo', url: STUDIO_BANNERS.zafiro },
  { id: 'esmeralda', name: 'Seda Esmeralda', url: STUDIO_BANNERS.esmeralda },
  { id: 'platino', name: 'Acero Platino', url: STUDIO_BANNERS.platino },
];

const BASE_SHOP_BUNDLES: ShopBundle[] = [
  /* ===================================================================== */
  /* COLECCIÓN 1 · ATELIER KINTSUGI (ORO 24K & BASALTO NEGRO)              */
  /* ===================================================================== */
  {
    id: 'bundle-kintsugi-atelier',
    title: 'Atelier Kintsugi Imperial',
    shortTitle: 'Kintsugi Imperial',
    collectionId: 'kintsugi',
    category: 'destacado',
    priceOrbs: 980,
    priceUsd: '9,99 US$',
    colorSwatches: ['#f5d061', '#181512', '#c8962e'],
    artVariant: 'kintsugi',
    items: [
      {
        id: 'kintsugi-corona-deco',
        name: 'Corona Kintsugi',
        kind: 'Decoración de avatar',
        decorationId: 'kintsugi-corona',
      },
      {
        id: 'kintsugi-marco-item',
        name: 'Marco Kintsugi Imperial',
        kind: 'Marco de perfil',
        profileFrameId: 'kintsugi-imperial',
      },
      {
        id: 'kintsugi-oro-plate',
        name: 'Veta de Oro 24k',
        kind: 'Placa de identificación',
        nameplateId: 'kintsugi-oro',
      },
      {
        id: 'kintsugi-oro-fx',
        name: 'Fulgor Kintsugi',
        kind: 'Efecto de perfil',
        profileEffectId: 'kintsugi-oro',
      },
      {
        id: 'kintsugi-banner-item',
        name: 'Basalto & Oro Minimal',
        kind: 'Banner de perfil',
        bannerUrl: STUDIO_BANNERS.kintsugi,
      },
    ],
  },
  {
    id: 'bundle-kintsugi-sello',
    title: 'Sello de Basalto Dorado',
    shortTitle: 'Sello Basalto',
    collectionId: 'kintsugi',
    category: 'decoraciones',
    priceOrbs: 460,
    priceUsd: '4,99 US$',
    colorSwatches: ['#e8b931', '#141417'],
    artVariant: 'kintsugi',
    items: [
      {
        id: 'kintsugi-sello-deco',
        name: 'Sello Imperial Kintsugi',
        kind: 'Decoración de avatar',
        decorationId: 'kintsugi-sello',
      },
      {
        id: 'kintsugi-basalto-plate',
        name: 'Losa de Basalto',
        kind: 'Placa de identificación',
        nameplateId: 'kintsugi-basalto',
      },
    ],
  },
  {
    id: 'bundle-marco-kintsugi',
    title: 'Marco Kintsugi Imperial',
    shortTitle: 'Marco Kintsugi',
    collectionId: 'kintsugi',
    category: 'marcos',
    priceOrbs: 540,
    priceUsd: '5,99 US$',
    colorSwatches: ['#f5d061', '#1c1810'],
    artVariant: 'kintsugi',
    items: [
      {
        id: 'marco-kintsugi-item',
        name: 'Kintsugi Imperial',
        kind: 'Marco de perfil',
        profileFrameId: 'kintsugi-imperial',
      },
    ],
  },

  /* ===================================================================== */
  /* COLECCIÓN 2 · ECLIPSE ASTRAL (PLATA & ÍNDIGO ESTELAR)                 */
  /* ===================================================================== */
  {
    id: 'bundle-eclipse-atelier',
    title: 'Edición Eclipse Astral',
    shortTitle: 'Eclipse Astral',
    collectionId: 'eclipse',
    category: 'destacado',
    priceOrbs: 960,
    priceUsd: '9,99 US$',
    colorSwatches: ['#a78bfa', '#e2e8f0', '#0b0d1e'],
    artVariant: 'eclipse',
    items: [
      {
        id: 'eclipse-corona-deco',
        name: 'Corona Solar Eclipse',
        kind: 'Decoración de avatar',
        decorationId: 'eclipse-corona',
      },
      {
        id: 'eclipse-astral-frame',
        name: 'Marco Eclipse Astral',
        kind: 'Marco de perfil',
        profileFrameId: 'eclipse-astral',
      },
      {
        id: 'eclipse-plata-plate',
        name: 'Horizonte de Plata',
        kind: 'Placa de identificación',
        nameplateId: 'eclipse-plata',
      },
      {
        id: 'eclipse-corona-fx',
        name: 'Corona de Eclipse',
        kind: 'Efecto de perfil',
        profileEffectId: 'eclipse-corona',
      },
      {
        id: 'eclipse-banner-item',
        name: 'Eclipse de Medianoche',
        kind: 'Banner de perfil',
        bannerUrl: STUDIO_BANNERS.eclipse,
      },
    ],
  },
  {
    id: 'bundle-eclipse-astrolabio',
    title: 'Astrolabio & Nebulosa',
    shortTitle: 'Astrolabio',
    collectionId: 'eclipse',
    category: 'decoraciones',
    priceOrbs: 480,
    priceUsd: '5,49 US$',
    colorSwatches: ['#c4b5fd', '#6366f1'],
    artVariant: 'eclipse',
    items: [
      {
        id: 'eclipse-astrolabio-deco',
        name: 'Astrolabio Celeste',
        kind: 'Decoración de avatar',
        decorationId: 'eclipse-astrolabio',
      },
      {
        id: 'eclipse-nebula-plate',
        name: 'Nebulosa Índigo',
        kind: 'Placa de identificación',
        nameplateId: 'eclipse-nebula',
      },
    ],
  },
  {
    id: 'bundle-marco-eclipse',
    title: 'Marco Eclipse Astral',
    shortTitle: 'Marco Eclipse',
    collectionId: 'eclipse',
    category: 'marcos',
    priceOrbs: 520,
    priceUsd: '5,49 US$',
    colorSwatches: ['#a78bfa', '#e2e8f0'],
    artVariant: 'eclipse',
    items: [
      {
        id: 'marco-eclipse-item',
        name: 'Eclipse Astral',
        kind: 'Marco de perfil',
        profileFrameId: 'eclipse-astral',
      },
    ],
  },

  /* ===================================================================== */
  /* COLECCIÓN 3 · SANTUARIO SAKURA (TINTA SUMI-E & PÉTALOS)               */
  /* ===================================================================== */
  {
    id: 'bundle-sakura-atelier',
    title: 'Colección Santuario Sakura',
    shortTitle: 'Santuario Sakura',
    collectionId: 'sakura',
    category: 'destacado',
    priceOrbs: 920,
    priceUsd: '9,49 US$',
    colorSwatches: ['#f9a8d4', '#18181b', '#fda4af'],
    artVariant: 'sakura',
    items: [
      {
        id: 'sakura-halo-deco',
        name: 'Halo de Sakura',
        kind: 'Decoración de avatar',
        decorationId: 'sakura-halo',
      },
      {
        id: 'sakura-sumi-frame',
        name: 'Marco Sakura Sumi-e',
        kind: 'Marco de perfil',
        profileFrameId: 'sakura-sumi',
      },
      {
        id: 'sakura-tinta-plate',
        name: 'Tinta & Cerezo',
        kind: 'Placa de identificación',
        nameplateId: 'sakura-tinta',
      },
      {
        id: 'sakura-sumi-fx',
        name: 'Brisa Sumi-e',
        kind: 'Efecto de perfil',
        profileEffectId: 'sakura-sumi',
      },
      {
        id: 'sakura-banner-item',
        name: 'Lino & Rosa Suave',
        kind: 'Banner de perfil',
        bannerUrl: STUDIO_BANNERS.sakura,
      },
    ],
  },
  {
    id: 'bundle-sakura-brisas',
    title: 'Brisas de Cerezo',
    shortTitle: 'Brisas Sakura',
    collectionId: 'sakura',
    category: 'placas',
    priceOrbs: 420,
    priceUsd: '4,49 US$',
    colorSwatches: ['#f472b6', '#fce7f3'],
    artVariant: 'sakura',
    items: [
      {
        id: 'sakura-brisas-deco',
        name: 'Rama en Flor',
        kind: 'Decoración de avatar',
        decorationId: 'sakura-brisas',
      },
      {
        id: 'sakura-niebla-plate',
        name: 'Niebla Rosada',
        kind: 'Placa de identificación',
        nameplateId: 'sakura-niebla',
      },
    ],
  },
  {
    id: 'bundle-marco-sakura',
    title: 'Marco Sakura Sumi-e',
    shortTitle: 'Marco Sakura',
    collectionId: 'sakura',
    category: 'marcos',
    priceOrbs: 510,
    priceUsd: '5,49 US$',
    colorSwatches: ['#f9a8d4', '#18181b'],
    artVariant: 'sakura',
    items: [
      {
        id: 'marco-sakura-item',
        name: 'Sakura Sumi-e',
        kind: 'Marco de perfil',
        profileFrameId: 'sakura-sumi',
      },
    ],
  },

  /* ===================================================================== */
  /* COLECCIÓN 4 · PRISMA CHRONOS (TITANIO & CUARZO AHUMADO)               */
  /* ===================================================================== */
  {
    id: 'bundle-chronos-atelier',
    title: 'Edición Prisma Chronos',
    shortTitle: 'Prisma Chronos',
    collectionId: 'chronos',
    category: 'destacado',
    priceOrbs: 940,
    priceUsd: '9,49 US$',
    colorSwatches: ['#38bdf8', '#cbd5e1', '#0c1622'],
    artVariant: 'chronos',
    items: [
      {
        id: 'chronos-prisma-deco',
        name: 'Prisma de Cuarzo',
        kind: 'Decoración de avatar',
        decorationId: 'chronos-prisma',
      },
      {
        id: 'chronos-titanio-frame',
        name: 'Marco Titanio Chronos',
        kind: 'Marco de perfil',
        profileFrameId: 'chronos-titanio',
      },
      {
        id: 'chronos-titanio-plate',
        name: 'Titanio Cepillado',
        kind: 'Placa de identificación',
        nameplateId: 'chronos-titanio',
      },
      {
        id: 'chronos-refraccion-fx',
        name: 'Refracción Prismática',
        kind: 'Efecto de perfil',
        profileEffectId: 'chronos-refraccion',
      },
      {
        id: 'chronos-banner-item',
        name: 'Acero & Cian Minimal',
        kind: 'Banner de perfil',
        bannerUrl: STUDIO_BANNERS.chronos,
      },
    ],
  },
  {
    id: 'bundle-chronos-visor',
    title: 'Visor Óptico Chronos',
    shortTitle: 'Visor Chronos',
    collectionId: 'chronos',
    category: 'decoraciones',
    priceOrbs: 430,
    priceUsd: '4,49 US$',
    colorSwatches: ['#22d3ee', '#94a3b8'],
    artVariant: 'chronos',
    items: [
      {
        id: 'chronos-visor-deco',
        name: 'Visor de Precisión',
        kind: 'Decoración de avatar',
        decorationId: 'chronos-visor',
      },
    ],
  },
  {
    id: 'bundle-marco-chronos',
    title: 'Marco Titanio Chronos',
    shortTitle: 'Marco Chronos',
    collectionId: 'chronos',
    category: 'marcos',
    priceOrbs: 520,
    priceUsd: '5,49 US$',
    colorSwatches: ['#38bdf8', '#94a3b8'],
    artVariant: 'chronos',
    items: [
      {
        id: 'marco-chronos-item',
        name: 'Titanio Chronos',
        kind: 'Marco de perfil',
        profileFrameId: 'chronos-titanio',
      },
    ],
  },

  /* ===================================================================== */
  /* COLECCIÓN 5 · ACERO CARMESÍ (SEDA NEGRA & DAMASCO)                    */
  /* ===================================================================== */
  {
    id: 'bundle-carmesi-atelier',
    title: 'Edición Acero Carmesí',
    shortTitle: 'Acero Carmesí',
    collectionId: 'carmesi',
    category: 'destacado',
    priceOrbs: 960,
    priceUsd: '9,99 US$',
    colorSwatches: ['#f43f5e', '#1a0b10', '#e2e8f0'],
    artVariant: 'carmesi',
    items: [
      {
        id: 'carmesi-filo-deco',
        name: 'Filo de Damasco',
        kind: 'Decoración de avatar',
        decorationId: 'carmesi-filo',
      },
      {
        id: 'carmesi-damasco-frame',
        name: 'Marco Acero Damasco',
        kind: 'Marco de perfil',
        profileFrameId: 'carmesi-damasco',
      },
      {
        id: 'carmesi-seda-plate',
        name: 'Seda & Rubí',
        kind: 'Placa de identificación',
        nameplateId: 'carmesi-seda',
      },
      {
        id: 'carmesi-brasas-fx',
        name: 'Brasas de Acero',
        kind: 'Efecto de perfil',
        profileEffectId: 'carmesi-brasas',
      },
      {
        id: 'carmesi-banner-item',
        name: 'Carmesí Satinado',
        kind: 'Banner de perfil',
        bannerUrl: STUDIO_BANNERS.carmesi,
      },
    ],
  },
  {
    id: 'bundle-carmesi-brasas',
    title: 'Brasas & Ónix',
    shortTitle: 'Brasas & Ónix',
    collectionId: 'carmesi',
    category: 'efectos',
    priceOrbs: 490,
    priceUsd: '4,99 US$',
    colorSwatches: ['#e11d48', '#111116'],
    artVariant: 'carmesi',
    items: [
      {
        id: 'carmesi-brasas-deco',
        name: 'Brasas Carmesí',
        kind: 'Decoración de avatar',
        decorationId: 'carmesi-brasas',
      },
      {
        id: 'obsidiana-onix-plate',
        name: 'Placa Ónix Sellado',
        kind: 'Placa de identificación',
        nameplateId: 'obsidiana-onix',
      },
      {
        id: 'carmesi-solo-fx',
        name: 'Brasas de Acero',
        kind: 'Efecto de perfil',
        profileEffectId: 'carmesi-brasas',
      },
    ],
  },
  {
    id: 'bundle-marco-carmesi',
    title: 'Marco Acero Damasco',
    shortTitle: 'Marco Damasco',
    collectionId: 'carmesi',
    category: 'marcos',
    priceOrbs: 530,
    priceUsd: '5,49 US$',
    colorSwatches: ['#f43f5e', '#1c0b11'],
    artVariant: 'carmesi',
    items: [
      {
        id: 'marco-carmesi-item',
        name: 'Acero Damasco',
        kind: 'Marco de perfil',
        profileFrameId: 'carmesi-damasco',
      },
    ],
  },

  /* ===================================================================== */
  /* MARCOS ARQUITECTÓNICOS EXCLUSIVOS & PIEZAS DE AUTOR                   */
  /* ===================================================================== */
  {
    id: 'bundle-marco-obsidiana-real',
    title: 'Lote Obsidiana Real',
    shortTitle: 'Obsidiana Real',
    collectionId: 'eclipse',
    category: 'marcos',
    priceOrbs: 620,
    priceUsd: '6,49 US$',
    colorSwatches: ['#e4e4e7', '#09090d', '#a1a1aa'],
    artVariant: 'atelier',
    items: [
      {
        id: 'marco-obsidiana-real-item',
        name: 'Obsidiana Real',
        kind: 'Marco de perfil',
        profileFrameId: 'obsidiana-real',
      },
      {
        id: 'deco-obsidiana-real-item',
        name: 'Corona de Ónix',
        kind: 'Decoración de avatar',
        decorationId: 'obsidiana-real',
      },
      {
        id: 'fx-obsidiana-prisma-item',
        name: 'Prisma de Obsidiana',
        kind: 'Efecto de perfil',
        profileEffectId: 'obsidiana-prisma',
      },
    ],
  },
  {
    id: 'bundle-marco-lavanda',
    title: 'Suite Corona Amatista',
    shortTitle: 'Corona Amatista',
    collectionId: 'eclipse',
    category: 'marcos',
    priceOrbs: 580,
    priceUsd: '5,99 US$',
    colorSwatches: ['#c084fc', '#ec4899', '#19112b'],
    artVariant: 'eclipse',
    items: [
      {
        id: 'marco-lavanda-item',
        name: 'Corona Lavanda',
        kind: 'Marco de perfil',
        profileFrameId: 'corona-lavanda',
      },
      {
        id: 'deco-amethyst-orb-item',
        name: 'Orbe Amatista',
        kind: 'Decoración de avatar',
        decorationId: 'amethyst-orb',
      },
      {
        id: 'plate-amatista-real-item',
        name: 'Placa Amatista Real',
        kind: 'Placa de identificación',
        nameplateId: 'amatista-real',
      },
      {
        id: 'fx-aurora-violeta-item',
        name: 'Aurora Violeta',
        kind: 'Efecto de perfil',
        profileEffectId: 'aurora-violeta',
      },
    ],
  },
  {
    id: 'bundle-marco-jade',
    title: 'Suite Celosía de Jade',
    shortTitle: 'Celosía Jade',
    collectionId: 'sakura',
    category: 'marcos',
    priceOrbs: 540,
    priceUsd: '5,49 US$',
    colorSwatches: ['#34d399', '#0a1f18', '#6ee7b7'],
    artVariant: 'chronos',
    items: [
      {
        id: 'marco-jade-item',
        name: 'Celosía de Jade',
        kind: 'Marco de perfil',
        profileFrameId: 'celosia-jade',
      },
      {
        id: 'fx-brisa-jade-item',
        name: 'Brisa de Jade',
        kind: 'Efecto de perfil',
        profileEffectId: 'brisa-jade',
      },
    ],
  },

  /* ===================================================================== */
  /* EFECTOS & PLACAS INDEPENDIENTES                                       */
  /* ===================================================================== */
  {
    id: 'bundle-fx-kintsugi',
    title: 'Efecto Fulgor Kintsugi',
    shortTitle: 'Fulgor Kintsugi',
    collectionId: 'kintsugi',
    category: 'efectos',
    priceOrbs: 440,
    priceUsd: '4,49 US$',
    colorSwatches: ['#f5d061', '#b45309'],
    artVariant: 'kintsugi',
    items: [
      {
        id: 'solo-kintsugi-fx',
        name: 'Fulgor Kintsugi',
        kind: 'Efecto de perfil',
        profileEffectId: 'kintsugi-oro',
      },
    ],
  },
  {
    id: 'bundle-fx-eclipse',
    title: 'Efecto Corona de Eclipse',
    shortTitle: 'Corona Eclipse',
    collectionId: 'eclipse',
    category: 'efectos',
    priceOrbs: 440,
    priceUsd: '4,49 US$',
    colorSwatches: ['#818cf8', '#e2e8f0'],
    artVariant: 'eclipse',
    items: [
      {
        id: 'solo-eclipse-fx',
        name: 'Corona de Eclipse',
        kind: 'Efecto de perfil',
        profileEffectId: 'eclipse-corona',
      },
    ],
  },
  {
    id: 'bundle-fx-sakura',
    title: 'Efecto Brisa Sumi-e',
    shortTitle: 'Brisa Sumi-e',
    collectionId: 'sakura',
    category: 'efectos',
    priceOrbs: 440,
    priceUsd: '4,49 US$',
    colorSwatches: ['#f472b6', '#fda4af'],
    artVariant: 'sakura',
    items: [
      {
        id: 'solo-sakura-fx',
        name: 'Brisa Sumi-e',
        kind: 'Efecto de perfil',
        profileEffectId: 'sakura-sumi',
      },
    ],
  },
  {
    id: 'bundle-fx-chronos',
    title: 'Efecto Refracción Chronos',
    shortTitle: 'Refracción Chronos',
    collectionId: 'chronos',
    category: 'efectos',
    priceOrbs: 440,
    priceUsd: '4,49 US$',
    colorSwatches: ['#38bdf8', '#94a3b8'],
    artVariant: 'chronos',
    items: [
      {
        id: 'solo-chronos-fx',
        name: 'Refracción Prismática',
        kind: 'Efecto de perfil',
        profileEffectId: 'chronos-refraccion',
      },
    ],
  },
  {
    id: 'bundle-plate-kintsugi',
    title: 'Placa Veta de Oro 24k',
    shortTitle: 'Placa Oro 24k',
    collectionId: 'kintsugi',
    category: 'placas',
    priceOrbs: 360,
    priceUsd: '3,99 US$',
    colorSwatches: ['#f5d061', '#181512'],
    artVariant: 'kintsugi',
    items: [
      {
        id: 'solo-kintsugi-plate',
        name: 'Veta de Oro 24k',
        kind: 'Placa de identificación',
        nameplateId: 'kintsugi-oro',
      },
    ],
  },
  {
    id: 'bundle-plate-eclipse',
    title: 'Placa Horizonte de Plata',
    shortTitle: 'Placa Plata',
    collectionId: 'eclipse',
    category: 'placas',
    priceOrbs: 360,
    priceUsd: '3,99 US$',
    colorSwatches: ['#a78bfa', '#e2e8f0'],
    artVariant: 'eclipse',
    items: [
      {
        id: 'solo-eclipse-plate',
        name: 'Horizonte de Plata',
        kind: 'Placa de identificación',
        nameplateId: 'eclipse-plata',
      },
    ],
  },
  {
    id: 'bundle-plate-chronos',
    title: 'Placa Titanio Cepillado',
    shortTitle: 'Placa Titanio',
    collectionId: 'chronos',
    category: 'placas',
    priceOrbs: 360,
    priceUsd: '3,99 US$',
    colorSwatches: ['#38bdf8', '#cbd5e1'],
    artVariant: 'chronos',
    items: [
      {
        id: 'solo-chronos-plate',
        name: 'Titanio Cepillado',
        kind: 'Placa de identificación',
        nameplateId: 'chronos-titanio',
      },
    ],
  },
  {
    id: 'bundle-plate-carmesi',
    title: 'Placa Seda & Rubí',
    shortTitle: 'Placa Seda',
    collectionId: 'carmesi',
    category: 'placas',
    priceOrbs: 360,
    priceUsd: '3,99 US$',
    colorSwatches: ['#f43f5e', '#1a0b10'],
    artVariant: 'carmesi',
    items: [
      {
        id: 'solo-carmesi-plate',
        name: 'Seda & Rubí',
        kind: 'Placa de identificación',
        nameplateId: 'carmesi-seda',
      },
    ],
  },

  /* ===================================================================== */
  /* BANNERS NORMALES Y GRADIENTES DE ESTUDIO                              */
  /* ===================================================================== */
  {
    id: 'bundle-banner-atelier',
    title: 'Banner Violeta Oscuro',
    shortTitle: 'Violeta Oscuro',
    collectionId: 'banners',
    category: 'banners',
    priceOrbs: 220,
    priceUsd: '1,99 US$',
    colorSwatches: ['#8b5cf6', '#11121a'],
    artVariant: 'atelier',
    items: [
      {
        id: 'item-banner-atelier',
        name: 'Degradado Violeta Oscuro',
        kind: 'Banner de perfil',
        bannerUrl: STUDIO_BANNERS.atelier,
      },
    ],
  },
  {
    id: 'bundle-banner-oled',
    title: 'Banner Negro Mate OLED',
    shortTitle: 'Negro Mate OLED',
    collectionId: 'banners',
    category: 'banners',
    priceOrbs: 180,
    priceUsd: '1,49 US$',
    colorSwatches: ['#09090c', '#e4e4e7'],
    artVariant: 'studio-oled',
    items: [
      {
        id: 'item-banner-oled',
        name: 'Negro Mate Minimalista',
        kind: 'Banner de perfil',
        bannerUrl: STUDIO_BANNERS.oled,
      },
    ],
  },
  {
    id: 'bundle-banner-dusk',
    title: 'Banner Gradiente Blurple Dusk',
    shortTitle: 'Blurple Dusk',
    collectionId: 'banners',
    category: 'banners',
    priceOrbs: 200,
    priceUsd: '1,99 US$',
    colorSwatches: ['#5865F2', '#1e1b4b'],
    artVariant: 'studio-dusk',
    items: [
      {
        id: 'item-banner-dusk',
        name: 'Gradiente Índigo Suave',
        kind: 'Banner de perfil',
        bannerUrl: STUDIO_BANNERS.dusk,
      },
    ],
  },
  {
    id: 'bundle-banner-titanio',
    title: 'Banner Gris Titanio Minimal',
    shortTitle: 'Gris Titanio',
    collectionId: 'banners',
    category: 'banners',
    priceOrbs: 210,
    priceUsd: '1,99 US$',
    colorSwatches: ['#52525b', '#18181b'],
    artVariant: 'studio-titanio',
    items: [
      {
        id: 'item-banner-titanio',
        name: 'Superficie Titanio',
        kind: 'Banner de perfil',
        bannerUrl: STUDIO_BANNERS.titanio,
      },
    ],
  },
  {
    id: 'bundle-banner-zafiro',
    title: 'Banner Azul Zafiro Profundo',
    shortTitle: 'Azul Zafiro',
    collectionId: 'banners',
    category: 'banners',
    priceOrbs: 220,
    priceUsd: '1,99 US$',
    colorSwatches: ['#0ea5e9', '#0c2a4d'],
    artVariant: 'studio-zafiro',
    items: [
      {
        id: 'item-banner-zafiro',
        name: 'Azul Zafiro Limpio',
        kind: 'Banner de perfil',
        bannerUrl: STUDIO_BANNERS.zafiro,
      },
    ],
  },
  {
    id: 'bundle-banner-esmeralda',
    title: 'Banner Verde Esmeralda Mate',
    shortTitle: 'Esmeralda Mate',
    collectionId: 'banners',
    category: 'banners',
    priceOrbs: 220,
    priceUsd: '1,99 US$',
    colorSwatches: ['#10b981', '#062c22'],
    artVariant: 'studio-esmeralda',
    items: [
      {
        id: 'item-banner-esmeralda',
        name: 'Esmeralda Minimalista',
        kind: 'Banner de perfil',
        bannerUrl: STUDIO_BANNERS.esmeralda,
      },
    ],
  },
  {
    id: 'bundle-banner-arena',
    title: 'Banner Arena Cálida',
    shortTitle: 'Arena Cálida',
    collectionId: 'banners',
    category: 'banners',
    priceOrbs: 220,
    priceUsd: '1,99 US$',
    colorSwatches: ['#d97706', '#2e2318'],
    artVariant: 'studio-arena',
    items: [
      {
        id: 'item-banner-arena',
        name: 'Degradado Arena Studio',
        kind: 'Banner de perfil',
        bannerUrl: STUDIO_BANNERS.arena,
      },
    ],
  },
  {
    id: 'bundle-banner-platino',
    title: 'Banner Pizarra Platino',
    shortTitle: 'Pizarra Platino',
    collectionId: 'banners',
    category: 'banners',
    priceOrbs: 230,
    priceUsd: '2,29 US$',
    colorSwatches: ['#94a3b8', '#0f172a'],
    artVariant: 'studio-platino',
    items: [
      {
        id: 'item-banner-platino',
        name: 'Pizarra Arquitectónica',
        kind: 'Banner de perfil',
        bannerUrl: STUDIO_BANNERS.platino,
      },
    ],
  },
  {
    id: 'bundle-banner-kintsugi',
    title: 'Banner Ámbar Oscuro',
    shortTitle: 'Ámbar Oscuro',
    collectionId: 'banners',
    category: 'banners',
    priceOrbs: 240,
    priceUsd: '2,49 US$',
    colorSwatches: ['#f5d061', '#141417'],
    artVariant: 'kintsugi',
    items: [
      {
        id: 'item-banner-kintsugi',
        name: 'Ámbar sobre Ónix',
        kind: 'Banner de perfil',
        bannerUrl: STUDIO_BANNERS.kintsugi,
      },
    ],
  },
  {
    id: 'bundle-banner-eclipse',
    title: 'Banner Azul Medianoche',
    shortTitle: 'Azul Medianoche',
    collectionId: 'banners',
    category: 'banners',
    priceOrbs: 240,
    priceUsd: '2,49 US$',
    colorSwatches: ['#818cf8', '#090b18'],
    artVariant: 'eclipse',
    items: [
      {
        id: 'item-banner-eclipse',
        name: 'Gradiente Medianoche',
        kind: 'Banner de perfil',
        bannerUrl: STUDIO_BANNERS.eclipse,
      },
    ],
  },
  {
    id: 'bundle-banner-sakura',
    title: 'Banner Rosa Satinado',
    shortTitle: 'Rosa Satinado',
    collectionId: 'banners',
    category: 'banners',
    priceOrbs: 240,
    priceUsd: '2,49 US$',
    colorSwatches: ['#f9a8d4', '#18181b'],
    artVariant: 'sakura',
    items: [
      {
        id: 'item-banner-sakura',
        name: 'Rosa Suave & Carbón',
        kind: 'Banner de perfil',
        bannerUrl: STUDIO_BANNERS.sakura,
      },
    ],
  },
  {
    id: 'bundle-banner-carmesi',
    title: 'Banner Rojo Satinado',
    shortTitle: 'Rojo Satinado',
    collectionId: 'banners',
    category: 'banners',
    priceOrbs: 240,
    priceUsd: '2,49 US$',
    colorSwatches: ['#f43f5e', '#1a0b10'],
    artVariant: 'studio-carmesi',
    items: [
      {
        id: 'item-banner-carmesi',
        name: 'Carmesí Satinado',
        kind: 'Banner de perfil',
        bannerUrl: STUDIO_BANNERS.carmesi,
      },
    ],
  },

  /* ===================================================================== */
  /* NUEVOS OBJETOS MINIMALISTAS (DECORACIONES, MARCOS, PLACAS, EFECTOS)   */
  /* ===================================================================== */
  {
    id: 'bundle-deco-halo-minimal',
    title: 'Halo Minimalista Blanco',
    shortTitle: 'Halo Minimal',
    collectionId: 'eclipse',
    category: 'decoraciones',
    priceOrbs: 290,
    priceUsd: '2,99 US$',
    colorSwatches: ['#ffffff', '#a1a1aa'],
    artVariant: 'studio-oled',
    items: [
      {
        id: 'solo-halo-minimal-deco',
        name: 'Aro Minimalista Fino',
        kind: 'Decoración de avatar',
        decorationId: 'halo-minimal',
      },
    ],
  },
  {
    id: 'bundle-deco-anillo-platino',
    title: 'Anillo Platino Pulido',
    shortTitle: 'Anillo Platino',
    collectionId: 'chronos',
    category: 'decoraciones',
    priceOrbs: 340,
    priceUsd: '3,49 US$',
    colorSwatches: ['#e2e8f0', '#64748b'],
    artVariant: 'studio-platino',
    items: [
      {
        id: 'solo-anillo-platino-deco',
        name: 'Aro de Platino',
        kind: 'Decoración de avatar',
        decorationId: 'anillo-platino',
      },
    ],
  },
  {
    id: 'bundle-deco-corte-esmeralda',
    title: 'Corte Esmeralda Fino',
    shortTitle: 'Corte Esmeralda',
    collectionId: 'sakura',
    category: 'decoraciones',
    priceOrbs: 340,
    priceUsd: '3,49 US$',
    colorSwatches: ['#34d399', '#065f46'],
    artVariant: 'studio-esmeralda',
    items: [
      {
        id: 'solo-corte-esmeralda-deco',
        name: 'Bisel Esmeralda',
        kind: 'Decoración de avatar',
        decorationId: 'corte-esmeralda',
      },
    ],
  },
  {
    id: 'bundle-deco-orbita-blurple',
    title: 'Órbita Primordial Blurple',
    shortTitle: 'Órbita Blurple',
    collectionId: 'eclipse',
    category: 'decoraciones',
    priceOrbs: 320,
    priceUsd: '3,29 US$',
    colorSwatches: ['#5865F2', '#a5b4fc'],
    artVariant: 'studio-dusk',
    items: [
      {
        id: 'solo-orbita-blurple-deco',
        name: 'Órbita Blurple',
        kind: 'Decoración de avatar',
        decorationId: 'orbita-blurple',
      },
    ],
  },
  {
    id: 'bundle-marco-platino-fino',
    title: 'Marco Platino Fino',
    shortTitle: 'Marco Platino',
    collectionId: 'chronos',
    category: 'marcos',
    priceOrbs: 410,
    priceUsd: '4,29 US$',
    colorSwatches: ['#e2e8f0', '#334155'],
    artVariant: 'studio-platino',
    items: [
      {
        id: 'solo-marco-platino',
        name: 'Platino Fino',
        kind: 'Marco de perfil',
        profileFrameId: 'platino-fino',
      },
    ],
  },
  {
    id: 'bundle-marco-zafiro-minimal',
    title: 'Marco Zafiro Minimal',
    shortTitle: 'Marco Zafiro',
    collectionId: 'eclipse',
    category: 'marcos',
    priceOrbs: 420,
    priceUsd: '4,29 US$',
    colorSwatches: ['#38bdf8', '#0c2a4d'],
    artVariant: 'studio-zafiro',
    items: [
      {
        id: 'solo-marco-zafiro',
        name: 'Zafiro Minimal',
        kind: 'Marco de perfil',
        profileFrameId: 'zafiro-minimal',
      },
    ],
  },
  {
    id: 'bundle-marco-bronce-cepillado',
    title: 'Marco Bronce Cepillado',
    shortTitle: 'Marco Bronce',
    collectionId: 'kintsugi',
    category: 'marcos',
    priceOrbs: 430,
    priceUsd: '4,49 US$',
    colorSwatches: ['#d97706', '#2e2318'],
    artVariant: 'studio-arena',
    items: [
      {
        id: 'solo-marco-bronce',
        name: 'Bronce Cepillado',
        kind: 'Marco de perfil',
        profileFrameId: 'bronce-cepillado',
      },
    ],
  },
  {
    id: 'bundle-plate-negro-puro',
    title: 'Placa Negro Puro OLED',
    shortTitle: 'Placa OLED',
    collectionId: 'banners',
    category: 'placas',
    priceOrbs: 260,
    priceUsd: '2,49 US$',
    colorSwatches: ['#09090c', '#ffffff'],
    artVariant: 'studio-oled',
    items: [
      {
        id: 'solo-negro-puro-plate',
        name: 'Negro Puro OLED',
        kind: 'Placa de identificación',
        nameplateId: 'negro-puro',
      },
    ],
  },
  {
    id: 'bundle-plate-zafiro-minimal',
    title: 'Placa Zafiro Minimal',
    shortTitle: 'Placa Zafiro',
    collectionId: 'chronos',
    category: 'placas',
    priceOrbs: 280,
    priceUsd: '2,79 US$',
    colorSwatches: ['#0ea5e9', '#0c2a4d'],
    artVariant: 'studio-zafiro',
    items: [
      {
        id: 'solo-zafiro-minimal-plate',
        name: 'Zafiro Minimal',
        kind: 'Placa de identificación',
        nameplateId: 'zafiro-minimal',
      },
    ],
  },
  {
    id: 'bundle-plate-esmeralda-mate',
    title: 'Placa Esmeralda Mate',
    shortTitle: 'Placa Esmeralda',
    collectionId: 'sakura',
    category: 'placas',
    priceOrbs: 280,
    priceUsd: '2,79 US$',
    colorSwatches: ['#10b981', '#062c22'],
    artVariant: 'studio-esmeralda',
    items: [
      {
        id: 'solo-esmeralda-mate-plate',
        name: 'Esmeralda Mate',
        kind: 'Placa de identificación',
        nameplateId: 'esmeralda-mate',
      },
    ],
  },
  {
    id: 'bundle-plate-plata-suiza',
    title: 'Placa Plata Suiza',
    shortTitle: 'Placa Suiza',
    collectionId: 'eclipse',
    category: 'placas',
    priceOrbs: 310,
    priceUsd: '2,99 US$',
    colorSwatches: ['#cbd5e1', '#1e293b'],
    artVariant: 'studio-platino',
    items: [
      {
        id: 'solo-plata-suiza-plate',
        name: 'Plata Suiza',
        kind: 'Placa de identificación',
        nameplateId: 'plata-suiza',
      },
    ],
  },
  {
    id: 'bundle-fx-lluvia-estelar',
    title: 'Efecto Lluvia Estelar Minimal',
    shortTitle: 'Lluvia Estelar',
    collectionId: 'eclipse',
    category: 'efectos',
    priceOrbs: 340,
    priceUsd: '3,49 US$',
    colorSwatches: ['#e2e8f0', '#818cf8'],
    artVariant: 'studio-dusk',
    items: [
      {
        id: 'solo-lluvia-estelar-fx',
        name: 'Lluvia Estelar Minimal',
        kind: 'Efecto de perfil',
        profileEffectId: 'lluvia-estelar',
      },
    ],
  },
  {
    id: 'bundle-fx-pulso-blurple',
    title: 'Efecto Pulso Blurple',
    shortTitle: 'Pulso Blurple',
    collectionId: 'personalizacion',
    category: 'efectos',
    priceOrbs: 320,
    priceUsd: '3,29 US$',
    colorSwatches: ['#5865F2', '#c7d2fe'],
    artVariant: 'studio-dusk',
    items: [
      {
        id: 'solo-pulso-blurple-fx',
        name: 'Pulso Blurple Limpio',
        kind: 'Efecto de perfil',
        profileEffectId: 'pulso-blurple',
      },
    ],
  },
  {
    id: 'bundle-fx-destello-platino',
    title: 'Efecto Destello Platino',
    shortTitle: 'Destello Platino',
    collectionId: 'chronos',
    category: 'efectos',
    priceOrbs: 350,
    priceUsd: '3,49 US$',
    colorSwatches: ['#f8fafc', '#94a3b8'],
    artVariant: 'studio-platino',
    items: [
      {
        id: 'solo-destello-platino-fx',
        name: 'Destello Platino',
        kind: 'Efecto de perfil',
        profileEffectId: 'destello-platino',
      },
    ],
  },

  /* ===================================================================== */
  /* PERSONALIZACIÓN DE INTERFAZ, VOZ E INSIGNIA                           */
  /* ===================================================================== */
  {
    id: 'bundle-tema-cyber',
    title: 'Tema Cyber Cian',
    shortTitle: 'Tema Cyber',
    collectionId: 'personalizacion',
    category: 'personalizacion',
    priceOrbs: 180,
    priceUsd: '1,99 US$',
    colorSwatches: ['#06b6d4', '#08101c'],
    artVariant: 'tema-cyber',
    items: [
      {
        id: 'item-tema-cyber',
        name: 'Interfaz Cyber Cian',
        kind: 'Tema de interfaz',
        uiThemeId: 'cyber',
      },
    ],
  },
  {
    id: 'bundle-tema-emerald',
    title: 'Tema Esmeralda Botánica',
    shortTitle: 'Tema Esmeralda',
    collectionId: 'personalizacion',
    category: 'personalizacion',
    priceOrbs: 180,
    priceUsd: '1,99 US$',
    colorSwatches: ['#10b981', '#0a1611'],
    artVariant: 'tema-emerald',
    items: [
      {
        id: 'item-tema-emerald',
        name: 'Interfaz Esmeralda',
        kind: 'Tema de interfaz',
        uiThemeId: 'emerald',
      },
    ],
  },
  {
    id: 'bundle-tema-crimson',
    title: 'Tema Carmesí Nocturno',
    shortTitle: 'Tema Carmesí',
    collectionId: 'personalizacion',
    category: 'personalizacion',
    priceOrbs: 210,
    priceUsd: '2,49 US$',
    colorSwatches: ['#e11d48', '#160a0e'],
    artVariant: 'tema-crimson',
    items: [
      {
        id: 'item-tema-crimson',
        name: 'Interfaz Carmesí Nocturno',
        kind: 'Tema de interfaz',
        uiThemeId: 'crimson',
      },
    ],
  },
  {
    id: 'bundle-voz-arcade',
    title: 'Entrada de Voz: Arcade',
    shortTitle: 'Voz Arcade',
    collectionId: 'personalizacion',
    category: 'personalizacion',
    priceOrbs: 120,
    priceUsd: '0,99 US$',
    colorSwatches: ['#f59e0b', '#fef08a'],
    artVariant: 'voz-arcade',
    items: [
      {
        id: 'item-voz-arcade',
        name: 'Chime Arcade Retro',
        kind: 'Efecto de entrada de voz',
        voiceEntryEffectId: 'arcade-chime',
      },
    ],
  },
  {
    id: 'bundle-voz-warp',
    title: 'Entrada de Voz: Cyber Warp',
    shortTitle: 'Cyber Warp',
    collectionId: 'personalizacion',
    category: 'personalizacion',
    priceOrbs: 150,
    priceUsd: '1,49 US$',
    colorSwatches: ['#06b6d4', '#38bdf8'],
    artVariant: 'voz-warp',
    items: [
      {
        id: 'item-voz-warp',
        name: 'Destello Cyber Warp',
        kind: 'Efecto de entrada de voz',
        voiceEntryEffectId: 'cyber-warp',
      },
    ],
  },
  {
    id: 'bundle-voz-aurora',
    title: 'Entrada de Voz: Aurora Bloom',
    shortTitle: 'Aurora Bloom',
    collectionId: 'personalizacion',
    category: 'personalizacion',
    priceOrbs: 150,
    priceUsd: '1,49 US$',
    colorSwatches: ['#a855f7', '#e9d5ff'],
    artVariant: 'voz-aurora',
    items: [
      {
        id: 'item-voz-aurora',
        name: 'Acorde Aurora Bloom',
        kind: 'Efecto de entrada de voz',
        voiceEntryEffectId: 'aurora-bloom',
      },
    ],
  },
  {
    id: 'bundle-voz-bass',
    title: 'Entrada de Voz: Impacto Bass',
    shortTitle: 'Impacto Bass',
    collectionId: 'personalizacion',
    category: 'personalizacion',
    priceOrbs: 170,
    priceUsd: '1,99 US$',
    colorSwatches: ['#ef4444', '#18181b'],
    artVariant: 'voz-bass',
    items: [
      {
        id: 'item-voz-bass',
        name: 'Pulso Impacto Bass',
        kind: 'Efecto de entrada de voz',
        voiceEntryEffectId: 'bass-drop',
      },
    ],
  },
  {
    id: 'bundle-insignia-pionero',
    title: 'Insignia Exclusiva: Pionero',
    shortTitle: 'Insignia Pionero',
    collectionId: 'personalizacion',
    category: 'personalizacion',
    priceOrbs: 260,
    priceUsd: '2,99 US$',
    colorSwatches: ['#a855f7', '#38bdf8'],
    artVariant: 'insignia-pionero',
    items: [
      {
        id: 'item-insignia-pionero',
        name: 'Emblema Pionero Primordial',
        kind: 'Insignia exclusiva',
        exclusiveBadgeId: 'pionero',
      },
    ],
  },
];

export const INITIAL_SHOP_BUNDLES: ShopBundle[] = BASE_SHOP_BUNDLES;

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [];

export const BADGE_DEFINITIONS: BadgeDefinition[] = [
  {
    id: 'hypesquad',
    title: 'ESPADA DE AVENTURERO',
    shortTitle: 'HypeSquad',
    description: 'Participaste en eventos oficiales y misiones destacadas de Discord.',
    hasNotificationDot: true,
    tiers: [
      { id: 'hs-1', name: 'Aventurero', requirementLabel: 'Desbloqueada', threshold: 1, color: '#38bdf8' },
    ],
  },
  {
    id: 'misiones',
    title: 'MISIONES COMPLETADAS',
    shortTitle: 'Misiones',
    description: 'Completa Misiones de Discord para conseguir Orbs y esta insignia exclusiva.',
    tiers: [
      { id: 'mis-1', name: 'Explorador de Misiones', requirementLabel: '1 misión', threshold: 1, color: '#818cf8' },
    ],
  },
  {
    id: 'nitro',
    title: 'DISCORD NITRO',
    shortTitle: 'Nitro',
    description: 'Suscríbete a Discord Nitro para desbloquear y hacer evolucionar esta insignia con tu racha.',
    ctaLabel: 'Obtener Nitro',
    tiers: [
      { id: 'ni-1', name: '1 mes', requirementLabel: '1 mes', threshold: 1, color: '#a855f7' },
      { id: 'ni-2', name: '3 meses', requirementLabel: '3 meses', threshold: 3, color: '#ec4899' },
      { id: 'ni-3', name: '6 meses', requirementLabel: '6 meses', threshold: 6, color: '#f43f5e' },
      { id: 'ni-4', name: '1 año', requirementLabel: '1 año', threshold: 12, color: '#f59e0b' },
    ],
  },
  {
    id: 'mejora',
    title: 'MEJORA DEL SERVIDOR',
    shortTitle: 'Mejora del servidor',
    description: 'Boost 1 server to unlock this badge.',
    ctaLabel: 'Mejorar un servidor',
    tiers: [
      { id: 'mj-1', name: '1 mes', requirementLabel: '1 mes', threshold: 1, color: '#f472b6' },
      { id: 'mj-2', name: '2 meses', requirementLabel: '2 meses', threshold: 2, color: '#f472b6' },
      { id: 'mj-3', name: '3 meses', requirementLabel: '3 meses', threshold: 3, color: '#ec4899' },
      { id: 'mj-4', name: '6 meses', requirementLabel: '6 meses', threshold: 6, color: '#e879f9' },
      { id: 'mj-5', name: '9 meses', requirementLabel: '9 meses', threshold: 9, color: '#d946ef' },
      { id: 'mj-6', name: '12 meses', requirementLabel: '12 meses', threshold: 12, color: '#f472b6', accent: '#fde047' },
      { id: 'mj-7', name: '15 meses', requirementLabel: '15 meses', threshold: 15, color: '#e879f9', accent: '#fde047' },
      { id: 'mj-8', name: '18 meses', requirementLabel: '18 meses', threshold: 18, color: '#d946ef', accent: '#fde047' },
      { id: 'mj-9', name: 'Más de 24 meses', requirementLabel: 'Más de 24 meses', threshold: 24, color: '#f43f5e', accent: '#facc15' },
    ],
  },
  {
    id: 'antiguedad',
    title: 'ANTIGÜEDAD DE LA CUENTA',
    shortTitle: 'Antigüedad',
    description: 'Ten una cuenta de Discord activa durante 1 año para desbloquear esta insignia.',
    tiers: [
      { id: 'ag-1', name: 'Semilla', requirementLabel: '1 año', threshold: 1, color: '#94a3b8' },
      { id: 'ag-2', name: 'Brote', requirementLabel: '2 años', threshold: 2, color: '#84cc16' },
      { id: 'ag-3', name: 'Retoño', requirementLabel: '3 años', threshold: 3, color: '#22c55e' },
      { id: 'ag-4', name: 'Cogollo', requirementLabel: '4 años', threshold: 4, color: '#14b8a6' },
      { id: 'ag-5', name: 'Flor', requirementLabel: '5 años', threshold: 5, color: '#0ea5e9' },
      { id: 'ag-6', name: 'Roble', requirementLabel: '6 años', threshold: 6, color: '#2563eb' },
      { id: 'ag-7', name: 'Secuoya', requirementLabel: '7 años', threshold: 7, color: '#7c3aed' },
      { id: 'ag-8', name: 'Pino', requirementLabel: '8 años', threshold: 8, color: '#c026d3' },
      { id: 'ag-9', name: 'Estromatolito', requirementLabel: '9 años', threshold: 9, color: '#e11d48' },
      { id: 'ag-10', name: 'Primordial', requirementLabel: 'Más de 10 años', threshold: 10, color: '#f59e0b' },
    ],
  },
  {
    id: 'orbs',
    title: 'APRENDIZ DE ORBS',
    shortTitle: 'Aprendiz de Orbs',
    description: 'Completa misiones o acumula Orbs en Discord para desbloquear esta insignia prismática.',
    ctaLabel: 'Ir a Misiones',
    tiers: [
      { id: 'orb-1', name: 'Aprendiz de Orbs', requirementLabel: 'Reclama una misión', threshold: 1, color: '#38bdf8' },
    ],
  },
  {
    id: 'regalos',
    title: 'HACER REGALOS',
    shortTitle: 'Hacer regalos',
    description: 'Envía 1 regalo para desbloquear esta insignia.',
    ctaLabel: 'Enviar regalo',
    tiers: [
      { id: 'rg-1', name: 'Mecenas', requirementLabel: '1 regalo', threshold: 1, color: '#2563eb' },
      { id: 'rg-2', name: 'Campeón', requirementLabel: '2 regalos', threshold: 2, color: '#10b981' },
      { id: 'rg-3', name: 'Portento', requirementLabel: '3 regalos', threshold: 3, color: '#ec4899' },
      { id: 'rg-4', name: 'Icono', requirementLabel: '6 regalos', threshold: 6, color: '#a855f7' },
      { id: 'rg-5', name: 'Adalid', requirementLabel: '10 regalos', threshold: 10, color: '#6366f1', accent: '#84cc16' },
      { id: 'rg-6', name: 'Leyenda', requirementLabel: 'Más de 20 regalos', threshold: 20, color: '#4f46e5', accent: '#f59e0b' },
    ],
  },
  {
    id: 'transmision',
    title: 'TRANSMISIÓN',
    shortTitle: 'Transmisión',
    description: 'Transmite a otros usuarios durante 1 hora para desbloquear esta insignia.',
    hasNotificationDot: true,
    ctaLabel: 'Transmitir (+1 hora)',
    tiers: [
      { id: 'tr-1', name: 'Recién llegado', requirementLabel: '1 hora', threshold: 1, color: '#94a3b8' },
      { id: 'tr-2', name: 'Aprendiz', requirementLabel: '5 horas', threshold: 5, color: '#84cc16' },
      { id: 'tr-3', name: 'Rompedor', requirementLabel: '20 horas', threshold: 20, color: '#22c55e' },
      { id: 'tr-4', name: 'Destacado', requirementLabel: '75 horas', threshold: 75, color: '#14b8a6' },
      { id: 'tr-5', name: 'Marcado de tendencias', requirementLabel: '150 horas', threshold: 150, color: '#0ea5e9' },
      { id: 'tr-6', name: 'Titular', requirementLabel: '300 horas', threshold: 300, color: '#2563eb' },
      { id: 'tr-7', name: 'Estrella', requirementLabel: '500 horas', threshold: 500, color: '#7c3aed' },
      { id: 'tr-8', name: 'Sensación', requirementLabel: '1.000 horas', threshold: 1000, color: '#d946ef' },
      { id: 'tr-9', name: 'Visionario', requirementLabel: '2.000 horas', threshold: 2000, color: '#ef4444' },
      { id: 'tr-10', name: 'Fenómeno', requirementLabel: 'Más de 5.000 horas', threshold: 5000, color: '#f59e0b' },
    ],
  },
  {
    id: 'juegos',
    title: 'VARIEDAD DE JUEGO',
    shortTitle: 'Variedad de juego',
    description: 'Juega a 2 juegos de PC detectables con Discord abierto para desbloquear esta insignia.',
    ctaLabel: 'Detectar juego (+1 juego)',
    tiers: [
      { id: 'jg-1', name: 'Probador', requirementLabel: '2 juegos', threshold: 2, color: '#94a3b8' },
      { id: 'jg-2', name: 'Aficionado', requirementLabel: '5 juegos', threshold: 5, color: '#84cc16' },
      { id: 'jg-3', name: 'Entusiasta', requirementLabel: '10 juegos', threshold: 10, color: '#22c55e' },
      { id: 'jg-4', name: 'Explorador', requirementLabel: '15 juegos', threshold: 15, color: '#14b8a6' },
      { id: 'jg-5', name: 'Aventurero', requirementLabel: '20 juegos', threshold: 20, color: '#0ea5e9' },
      { id: 'jg-6', name: 'Viajante', requirementLabel: '30 juegos', threshold: 30, color: '#2563eb' },
      { id: 'jg-7', name: 'Trotamundos', requirementLabel: '40 juegos', threshold: 40, color: '#7c3aed' },
      { id: 'jg-8', name: 'Rebelde', requirementLabel: '60 juegos', threshold: 60, color: '#d946ef' },
      { id: 'jg-9', name: 'Erudito', requirementLabel: '80 juegos', threshold: 80, color: '#ef4444' },
      { id: 'jg-10', name: 'Universalista', requirementLabel: 'Más de 100 juegos', threshold: 100, color: '#f59e0b' },
    ],
  },
  {
    id: 'pionero',
    title: 'PIONERO PRIMORDIAL',
    shortTitle: 'Pionero',
    description: 'Insignia exclusiva obtenible en la Tienda usando Orbs ganados por actividad o apoyo.',
    ctaLabel: 'Ir a Tienda',
    tiers: [
      { id: 'pio-1', name: 'Pionero', requirementLabel: 'Adquirida en Tienda', threshold: 1, color: '#a855f7', accent: '#e9d5ff' },
    ],
  },
  {
    id: 'beta',
    title: 'PROBADOR BETA',
    shortTitle: 'Probador Beta',
    description: 'Acceso anticipado a funciones experimentales y nuevas versiones de Primordial.',
    tiers: [
      { id: 'beta-1', name: 'Probador Beta', requirementLabel: 'Acceso Beta activo', threshold: 1, color: '#8b5cf6', accent: '#38bdf8' },
    ],
  },
  {
    id: 'cazabugs',
    title: 'CAZADOR DE BUGS BETA',
    shortTitle: 'Cazador de Bugs',
    description: 'Prueba funciones Beta y reporta hallazgos para hacer evolucionar tu emblema QA.',
    ctaLabel: 'Registrar prueba Beta (+1)',
    tiers: [
      { id: 'bug-1', name: 'Explorador Beta', requirementLabel: '1 prueba Beta', threshold: 1, color: '#22c55e' },
      { id: 'bug-2', name: 'Cazador de Bugs', requirementLabel: '3 pruebas Beta', threshold: 3, color: '#06b6d4', accent: '#67e8f9' },
      { id: 'bug-3', name: 'Guardián QA Dorado', requirementLabel: '6 pruebas Beta', threshold: 6, color: '#f59e0b', accent: '#fde68a' },
    ],
  },
];

export const USER_PROFILES_DIRECTORY: Record<string, PublicUserProfile> = {};

export function resolvePublicUserProfile(
  idOrKey: string,
  fallback?: Partial<PublicUserProfile>
): PublicUserProfile {
  const cleanKey = idOrKey.replace(/^dm-/, '');
  const found = USER_PROFILES_DIRECTORY[idOrKey] || USER_PROFILES_DIRECTORY[cleanKey];
  if (found) {
    return {
      ...found,
      ...fallback,
      displayName: fallback?.displayName || found.displayName,
      avatar: fallback?.avatar || found.avatar,
      status: fallback?.status || found.status,
    };
  }
  return {
    id: cleanKey,
    displayName: fallback?.displayName || cleanKey,
    username: fallback?.username || cleanKey.toLowerCase().replace(/[^a-z0-9._-]/g, ''),
    displayNameStyle: fallback?.displayNameStyle,
    displayNameColorPreset: fallback?.displayNameColorPreset,
    displayNameCustomColors: fallback?.displayNameCustomColors,
    displayNameGlow: fallback?.displayNameGlow,
    avatar: fallback?.avatar || 'madara',
    customAvatarUrl: fallback?.customAvatarUrl,
    status: fallback?.status || 'online',
    bio: fallback?.bio || 'Miembro real de Primordial.',
    bannerColor: fallback?.bannerColor || '#5865F2',
    bannerImage: fallback?.bannerImage,
    decoration: fallback?.decoration || 'none',
    profileEffect: fallback?.profileEffect || 'none',
    profileFrame: fallback?.profileFrame || 'none',
    nameplate: fallback?.nameplate || 'none',
    serverTag: fallback?.serverTag,
    nitroTier: fallback?.nitroTier || 'none',
    badgeIds: fallback?.badgeIds || ['hypesquad'],
    memberSince: fallback?.memberSince || 'Noviembre 2026',
    isBot: false,
    mutualServers: fallback?.mutualServers || [],
    customStatus: fallback?.customStatus,
  };
}


