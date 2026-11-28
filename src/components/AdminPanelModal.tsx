import React, { useState } from 'react';
import {
  Eye,
  Gift,
  Megaphone,
  Search,
  Server as ServerIcon,
  Shield,
  Users,
  X,
  Zap,
} from 'lucide-react';
import {
  AppRoleAssignment,
  PublicUserProfile,
  Server,
  UserProfile,
} from '../types/discord';
import { OrbsCrystalIcon, UserAvatar } from './DiscordArt';
import {
  buildAppRolesIndex,
  getAppRoleBadgeMeta,
  isOwnerUsername,
  resolveAppRole,
} from '../utils/ownerAccess';

interface AdminPanelModalProps {
  isOpen: boolean;
  user: UserProfile;
  servers: Server[];
  appRoles: AppRoleAssignment[];
  knownProfiles: PublicUserProfile[];
  aiCredits: number;
  canManageRoles?: boolean;
  onClose: () => void;
  onSearchUsers: (query: string) => Promise<PublicUserProfile[]>;
  onAssignStaffRole?: (
    target: { uid: string; username: string; displayName: string },
    role: 'staff' | 'user'
  ) => Promise<void> | void;
  onGiftAiCredits: (amount: number) => void;
  onGrantAdminOrbs: (amount: number) => void;
  onNavigateToServer: (serverId: string) => void;
  onToggleServerDiscoverable: (serverId: string, nextDiscoverable: boolean) => void;
  onSendChannelAnnouncement: (text: string) => boolean;
  onInspectUser: (profile: PublicUserProfile) => void;
  onOpenStaffPanel?: () => void;
  onNotify: (msg: string) => void;
}

export const AdminPanelModal: React.FC<AdminPanelModalProps> = ({
  isOpen,
  user,
  servers,
  appRoles,
  knownProfiles,
  aiCredits,
  canManageRoles = true,
  onClose,
  onSearchUsers,
  onAssignStaffRole,
  onGiftAiCredits,
  onGrantAdminOrbs,
  onNavigateToServer,
  onToggleServerDiscoverable,
  onSendChannelAnnouncement,
  onInspectUser,
  onOpenStaffPanel,
  onNotify,
}) => {
  const [tab, setTab] = useState<'usuarios' | 'servidores' | 'herramientas'>('usuarios');
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<PublicUserProfile[]>([]);
  const [searching, setSearching] = useState(false);
  const [announcementText, setAnnouncementText] = useState('');

  if (!isOpen) return null;

  const appRolesIndex = buildAppRolesIndex(appRoles);

  const handleSearch = async (q: string) => {
    setSearchQuery(q);
    const clean = q.trim().toLowerCase().replace(/^@+/, '');
    const localMatches = knownProfiles.filter((p) => {
      if (!clean) return true;
      return (
        p.username.toLowerCase().includes(clean) ||
        p.displayName.toLowerCase().includes(clean)
      );
    });
    setSearchResults(localMatches);
    if (clean.length >= 2) {
      setSearching(true);
      try {
        const remote = await onSearchUsers(q.trim());
        const merged = new Map<string, PublicUserProfile>();
        for (const p of [...remote, ...localMatches]) {
          if (p.id && !merged.has(p.id)) merged.set(p.id, p);
        }
        setSearchResults(Array.from(merged.values()));
      } catch {
        /* keep localMatches */
      } finally {
        setSearching(false);
      }
    }
  };

  const displayedUsers = searchQuery.trim() ? searchResults : knownProfiles.slice(0, 20);

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-[80] bg-black/80 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl bg-[#0e0f14] rounded-t-3xl sm:rounded-3xl border border-amber-400/40 shadow-[0_25px_70px_-15px_rgba(245,158,11,0.35)] flex flex-col max-h-[92vh] overflow-hidden"
      >
        {/* Header */}
        <header className="px-5 py-4 bg-gradient-to-r from-amber-500/20 via-orange-500/15 to-yellow-500/15 border-b border-white/10 flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-600 text-black flex items-center justify-center shrink-0 shadow-lg">
              <Zap className="w-5 h-5 stroke-[2.5]" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h2 className="font-display font-black text-base sm:text-lg text-white truncate">
                  Panel de Admin
                </h2>
                <span className="px-2 py-0.5 rounded-full bg-amber-500/20 border border-amber-400/45 text-amber-200 text-[10px] font-extrabold uppercase tracking-wider shrink-0">
                  Admin · @{user.username}
                </span>
              </div>
              <p className="text-xs text-zinc-300 truncate">
                Gestión de comunidad, servidores, Staff y herramientas administrativas
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar panel de Admin"
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </header>

        {/* Sub-Tabs */}
        <div className="grid grid-cols-3 bg-[#14151c] border-b border-white/10 shrink-0">
          {(
            [
              { id: 'usuarios', label: 'Usuarios & Staff', icon: Users },
              { id: 'servidores', label: 'Servidores', icon: ServerIcon },
              { id: 'herramientas', label: 'Herramientas', icon: Megaphone },
            ] as const
          ).map((t) => {
            const active = tab === t.id;
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`py-3 px-2 text-xs font-bold flex items-center justify-center gap-1.5 relative cursor-pointer transition-colors ${
                  active ? 'text-amber-300' : 'text-zinc-400 hover:text-white'
                }`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">{t.label}</span>
                {active && (
                  <span className="absolute bottom-0 inset-x-3 h-[2.5px] rounded-t-full bg-amber-400" />
                )}
              </button>
            );
          })}
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
          {tab === 'usuarios' && (
            <div className="space-y-4">
              {onOpenStaffPanel && (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenStaffPanel();
                  }}
                  className="w-full py-2.5 px-4 rounded-xl bg-indigo-500/15 hover:bg-indigo-500/25 border border-indigo-400/35 text-indigo-200 text-xs font-bold flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Shield className="w-4 h-4" />
                  <span>Abrir Panel de Staff</span>
                </button>
              )}

              <div className="rounded-2xl bg-[#161720] border border-white/10 p-4 space-y-3">
                <div className="flex items-center gap-2 rounded-xl bg-[#090a0e] border border-white/15 px-3 h-10">
                  <Search className="w-4 h-4 text-zinc-400 shrink-0" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => void handleSearch(e.target.value)}
                    placeholder="Buscar usuarios por @username o nombre..."
                    className="flex-1 bg-transparent text-xs font-semibold text-white placeholder:text-zinc-500 focus:outline-none"
                  />
                  {searching && (
                    <span className="text-[10.5px] text-amber-300 font-semibold">Buscando...</span>
                  )}
                </div>

                <div className="space-y-2 max-h-72 overflow-y-auto">
                  {displayedUsers.length === 0 ? (
                    <p className="text-xs text-zinc-400 py-4 text-center">
                      No hay usuarios coincidentes todavía.
                    </p>
                  ) : (
                    displayedUsers.map((target) => {
                      const role = resolveAppRole({
                        uid: target.id,
                        username: target.username,
                        appRoles: appRolesIndex,
                      });
                      const badge = getAppRoleBadgeMeta(role);
                      const protectedUser = isOwnerUsername(target.username) || role === 'admin';
                      return (
                        <div
                          key={target.id}
                          className="p-2.5 rounded-xl bg-[#0f1016] border border-white/10 flex items-center justify-between gap-2.5"
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <UserAvatar
                              avatar={target.avatar}
                              customAvatarUrl={target.customAvatarUrl}
                              status={target.status}
                              size="sm"
                              borderColor="#0f1016"
                            />
                            <div className="min-w-0">
                              <div className="flex items-center gap-1.5 flex-wrap">
                                <span className="text-xs font-bold text-white truncate">
                                  {target.displayName}
                                </span>
                                {badge && (
                                  <span
                                    className={`px-1.5 py-0.5 rounded border text-[10px] font-bold ${badge.className}`}
                                  >
                                    {badge.label}
                                  </span>
                                )}
                              </div>
                              <p className="text-[11px] text-zinc-400 truncate">@{target.username}</p>
                            </div>
                          </div>

                          <div className="flex items-center gap-1.5 shrink-0">
                            <button
                              type="button"
                              onClick={() => {
                                onClose();
                                onInspectUser(target);
                              }}
                              className="px-2.5 py-1.5 rounded-lg bg-white/[0.06] hover:bg-white/[0.14] text-zinc-200 text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer"
                            >
                              <Eye className="w-3 h-3" />
                              <span>Ver</span>
                            </button>
                            {canManageRoles && onAssignStaffRole && !protectedUser && (
                              <button
                                type="button"
                                onClick={() =>
                                  void onAssignStaffRole(
                                    {
                                      uid: target.id,
                                      username: target.username,
                                      displayName: target.displayName,
                                    },
                                    role === 'staff' ? 'user' : 'staff'
                                  )
                                }
                                className={`px-2.5 py-1.5 rounded-lg border text-[11px] font-bold cursor-pointer ${
                                  role === 'staff'
                                    ? 'bg-red-500/15 border-red-400/35 text-red-200 hover:bg-red-500/25'
                                    : 'bg-indigo-500/20 border-indigo-400/40 text-indigo-200 hover:bg-indigo-500/30'
                                }`}
                              >
                                {role === 'staff' ? 'Quitar Staff' : 'Dar Staff'}
                              </button>
                            )}
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>
            </div>
          )}

          {tab === 'servidores' && (
            <div className="space-y-3">
              <div className="rounded-2xl bg-[#161720] border border-white/10 p-4 space-y-2.5">
                <p className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                  Servidores visibles ({servers.length})
                </p>
                {servers.length === 0 ? (
                  <p className="text-xs text-zinc-400 py-3">
                    No estás unido a servidores todavía.
                  </p>
                ) : (
                  <div className="space-y-2">
                    {servers.map((srv) => (
                      <div
                        key={srv.id}
                        className="p-3 rounded-xl bg-[#0f1016] border border-white/10 flex items-center justify-between gap-3"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span
                            className="w-8 h-8 rounded-xl flex items-center justify-center text-xs font-black text-white shrink-0"
                            style={{ backgroundColor: srv.accentColor || '#5865F2' }}
                          >
                            {srv.shortCode.slice(0, 2)}
                          </span>
                          <div className="min-w-0">
                            <p className="text-xs font-bold text-white truncate">{srv.name}</p>
                            <p className="text-[11px] text-zinc-400 tabular-nums truncate">
                              {srv.memberCount} miembros · {srv.channels.length} canales
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() =>
                              onToggleServerDiscoverable(srv.id, !srv.isDiscoverable)
                            }
                            className={`px-2.5 py-1.5 rounded-lg border text-[11px] font-bold cursor-pointer ${
                              srv.isDiscoverable
                                ? 'bg-emerald-500/15 border-emerald-400/35 text-emerald-200'
                                : 'bg-white/[0.06] border-white/10 text-zinc-300'
                            }`}
                          >
                            {srv.isDiscoverable ? 'Público' : 'Privado'}
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              onClose();
                              onNavigateToServer(srv.id);
                            }}
                            className="px-2.5 py-1.5 rounded-lg bg-amber-500 text-black text-[11px] font-bold cursor-pointer"
                          >
                            Abrir
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {tab === 'herramientas' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div className="rounded-2xl bg-[#161720] border border-purple-400/30 p-4 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-purple-200">Créditos de IA</span>
                    <span className="text-sm font-black text-white tabular-nums">
                      {aiCredits.toLocaleString('es-ES')}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onGiftAiCredits(500)}
                    className="w-full py-2 rounded-xl bg-gradient-to-r from-[#6d28d9] to-[#a855f7] text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Gift className="w-3.5 h-3.5" />
                    <span>+500 créditos IA</span>
                  </button>
                </div>

                <div className="rounded-2xl bg-[#161720] border border-amber-400/30 p-4 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-amber-200">Tus Orbs</span>
                    <span className="text-sm font-black text-white tabular-nums inline-flex items-center gap-1">
                      <OrbsCrystalIcon colored className="w-3.5 h-3.5" />
                      {user.orbs.toLocaleString('es-ES')}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onGrantAdminOrbs(1000)}
                    className="w-full py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-black text-xs font-bold cursor-pointer"
                  >
                    +1.000 Orbs (Admin)
                  </button>
                </div>
              </div>

              <div className="rounded-2xl bg-[#161720] border border-white/10 p-4 space-y-3">
                <p className="text-xs font-bold uppercase tracking-wider text-zinc-300">
                  Enviar aviso oficial de Admin al canal activo
                </p>
                <textarea
                  rows={3}
                  value={announcementText}
                  onChange={(e) => setAnnouncementText(e.target.value)}
                  placeholder="Escribe un aviso para enviarlo al canal seleccionado..."
                  className="w-full rounded-xl bg-[#090a0e] border border-white/15 p-3 text-xs text-white placeholder:text-zinc-500 focus:outline-none focus:border-amber-400 resize-none"
                />
                <button
                  type="button"
                  onClick={() => {
                    const clean = announcementText.trim();
                    if (!clean) {
                      onNotify('Escribe un mensaje primero');
                      return;
                    }
                    const sent = onSendChannelAnnouncement(`⚡ **[AVISO ADMIN]** ${clean}`);
                    if (sent) {
                      setAnnouncementText('');
                      onNotify('Aviso de Admin enviado al canal');
                    } else {
                      onNotify('Abre un canal de servidor para enviar el aviso');
                    }
                  }}
                  className="w-full h-10 rounded-xl bg-amber-500 hover:bg-amber-400 text-black text-xs font-bold cursor-pointer"
                >
                  Enviar aviso al canal
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
