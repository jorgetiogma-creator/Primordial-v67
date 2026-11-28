import React, { useState } from 'react';
import {
  Check,
  ClipboardList,
  Copy,
  Eye,
  MessageSquare,
  Search,
  Server as ServerIcon,
  Shield,
  Trash2,
  Users,
  X,
} from 'lucide-react';
import {
  AppRoleAssignment,
  PublicUserProfile,
  Server,
  UserProfile,
} from '../types/discord';
import { UserAvatar } from './DiscordArt';
import {
  buildAppRolesIndex,
  getAppRoleBadgeMeta,
  resolveAppRole,
} from '../utils/ownerAccess';

interface StaffNoteItem {
  id: string;
  text: string;
  author: string;
  createdAt: string;
}

const STAFF_NOTES_KEY = 'primordial_staff_notes_v1';

const loadStaffNotes = (): StaffNoteItem[] => {
  try {
    const raw = localStorage.getItem(STAFF_NOTES_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as StaffNoteItem[]) : [];
  } catch {
    return [];
  }
};

interface StaffPanelModalProps {
  isOpen: boolean;
  user: UserProfile;
  servers: Server[];
  appRoles: AppRoleAssignment[];
  knownProfiles: PublicUserProfile[];
  onClose: () => void;
  onSearchUsers: (query: string) => Promise<PublicUserProfile[]>;
  onInspectUser: (profile: PublicUserProfile) => void;
  onOpenDmWithUser: (profile: PublicUserProfile) => void;
  onNavigateToServer: (serverId: string) => void;
  onSendStaffNotice: (text: string) => boolean;
  onNotify: (msg: string) => void;
}

const STAFF_TEMPLATES = [
  {
    id: 'welcome',
    label: 'Bienvenida Staff',
    text: '🛡️ **[Equipo de Staff]** ¡Bienvenido a la comunidad! Si necesitas ayuda o soporte, escribe por aquí.',
  },
  {
    id: 'rules',
    label: 'Recordatorio de normas',
    text: '🛡️ **[Equipo de Staff]** Recuerda mantener el respeto en todos los canales y seguir las normas del servidor.',
  },
  {
    id: 'support',
    label: 'Soporte disponible',
    text: '🛡️ **[Equipo de Staff]** Un miembro del Staff está revisando tu consulta en este momento.',
  },
];

export const StaffPanelModal: React.FC<StaffPanelModalProps> = ({
  isOpen,
  user,
  servers,
  appRoles,
  knownProfiles,
  onClose,
  onSearchUsers,
  onInspectUser,
  onOpenDmWithUser,
  onNavigateToServer,
  onSendStaffNotice,
  onNotify,
}) => {
  const [tab, setTab] = useState<'directorio' | 'moderacion' | 'herramientas'>('directorio');
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<PublicUserProfile[]>([]);
  const [searching, setSearching] = useState(false);
  const [notes, setNotes] = useState<StaffNoteItem[]>(() => loadStaffNotes());
  const [noteInput, setNoteInput] = useState('');
  const [noticeInput, setNoticeInput] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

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
        /* ignore */
      } finally {
        setSearching(false);
      }
    }
  };

  const persistNotes = (next: StaffNoteItem[]) => {
    setNotes(next);
    try {
      localStorage.setItem(STAFF_NOTES_KEY, JSON.stringify(next));
    } catch {
      /* ignore */
    }
  };

  const handleAddNote = () => {
    const clean = noteInput.trim();
    if (!clean) return;
    const item: StaffNoteItem = {
      id: `note-${Date.now()}`,
      text: clean,
      author: user.username,
      createdAt: new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' }),
    };
    persistNotes([item, ...notes].slice(0, 40));
    setNoteInput('');
    onNotify('Nota de moderación guardada');
  };

  const displayedUsers = searchQuery.trim() ? searchResults : knownProfiles.slice(0, 20);

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-[80] bg-black/80 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl bg-[#0e0f14] rounded-t-3xl sm:rounded-3xl border border-indigo-400/40 shadow-[0_25px_70px_-15px_rgba(99,102,241,0.35)] flex flex-col max-h-[92vh] overflow-hidden"
      >
        {/* Header */}
        <header className="px-5 py-4 bg-gradient-to-r from-indigo-500/20 via-violet-500/15 to-blue-500/15 border-b border-white/10 flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-indigo-400 to-violet-600 text-white flex items-center justify-center shrink-0 shadow-lg">
              <Shield className="w-5 h-5 stroke-[2.4]" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h2 className="font-display font-black text-base sm:text-lg text-white truncate">
                  Panel de Staff
                </h2>
                <span className="px-2 py-0.5 rounded-full bg-indigo-500/20 border border-indigo-400/45 text-indigo-200 text-[10px] font-extrabold uppercase tracking-wider shrink-0">
                  Staff · @{user.username}
                </span>
              </div>
              <p className="text-xs text-zinc-300 truncate">
                Soporte a usuarios, revisión de servidores y avisos de moderación
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar panel de Staff"
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </header>

        {/* Sub-Tabs */}
        <div className="grid grid-cols-3 bg-[#14151c] border-b border-white/10 shrink-0">
          {(
            [
              { id: 'directorio', label: 'Directorio', icon: Users },
              { id: 'moderacion', label: 'Moderación', icon: ClipboardList },
              { id: 'herramientas', label: 'Soporte', icon: ServerIcon },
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
                  active ? 'text-indigo-300' : 'text-zinc-400 hover:text-white'
                }`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">{t.label}</span>
                {active && (
                  <span className="absolute bottom-0 inset-x-3 h-[2.5px] rounded-t-full bg-indigo-400" />
                )}
              </button>
            );
          })}
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
          {tab === 'directorio' && (
            <div className="rounded-2xl bg-[#161720] border border-white/10 p-4 space-y-3">
              <div className="flex items-center gap-2 rounded-xl bg-[#090a0e] border border-white/15 px-3 h-10">
                <Search className="w-4 h-4 text-zinc-400 shrink-0" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => void handleSearch(e.target.value)}
                  placeholder="Buscar miembro por @username o nombre..."
                  className="flex-1 bg-transparent text-xs font-semibold text-white placeholder:text-zinc-500 focus:outline-none"
                />
                {searching && (
                  <span className="text-[10.5px] text-indigo-300 font-semibold">Buscando...</span>
                )}
              </div>

              <div className="space-y-2 max-h-80 overflow-y-auto">
                {displayedUsers.length === 0 ? (
                  <p className="text-xs text-zinc-400 py-4 text-center">
                    No se encontraron usuarios.
                  </p>
                ) : (
                  displayedUsers.map((target) => {
                    const role = resolveAppRole({
                      uid: target.id,
                      username: target.username,
                      appRoles: appRolesIndex,
                    });
                    const badge = getAppRoleBadgeMeta(role);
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
                            <span>Perfil</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              onClose();
                              onOpenDmWithUser(target);
                            }}
                            className="px-2.5 py-1.5 rounded-lg bg-indigo-500/20 hover:bg-indigo-500/30 border border-indigo-400/35 text-indigo-200 text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer"
                          >
                            <MessageSquare className="w-3 h-3" />
                            <span>DM</span>
                          </button>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          )}

          {tab === 'moderacion' && (
            <div className="space-y-4">
              <div className="rounded-2xl bg-[#161720] border border-white/10 p-4 space-y-2.5">
                <p className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                  Bitácora rápida de Staff
                </p>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={noteInput}
                    onChange={(e) => setNoteInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') handleAddNote();
                    }}
                    placeholder="Registrar incidencia, reporte o seguimiento..."
                    className="flex-1 h-10 rounded-xl bg-[#090a0e] border border-white/15 px-3 text-xs text-white placeholder:text-zinc-500 focus:outline-none focus:border-indigo-400"
                  />
                  <button
                    type="button"
                    onClick={handleAddNote}
                    className="px-4 h-10 rounded-xl bg-indigo-500 hover:bg-indigo-400 text-white text-xs font-bold cursor-pointer"
                  >
                    Guardar
                  </button>
                </div>

                {notes.length === 0 ? (
                  <p className="text-xs text-zinc-400 pt-1">No hay notas registradas.</p>
                ) : (
                  <div className="space-y-2 max-h-48 overflow-y-auto pt-1">
                    {notes.map((n) => (
                      <div
                        key={n.id}
                        className="p-2.5 rounded-xl bg-[#0f1016] border border-white/10 flex items-start justify-between gap-2"
                      >
                        <div className="min-w-0">
                          <p className="text-xs text-white break-words">{n.text}</p>
                          <p className="text-[10.5px] text-zinc-400 mt-0.5">
                            @{n.author} · {n.createdAt}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => persistNotes(notes.filter((x) => x.id !== n.id))}
                          aria-label="Eliminar nota"
                          className="p-1 text-zinc-400 hover:text-red-300 cursor-pointer shrink-0"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="rounded-2xl bg-[#161720] border border-white/10 p-4 space-y-2.5">
                <p className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                  Servidores ({servers.length})
                </p>
                <div className="space-y-2">
                  {servers.map((srv) => (
                    <div
                      key={srv.id}
                      className="p-2.5 rounded-xl bg-[#0f1016] border border-white/10 flex items-center justify-between gap-2"
                    >
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-white truncate">{srv.name}</p>
                        <p className="text-[11px] text-zinc-400 tabular-nums">
                          {srv.memberCount} miembros · {srv.channels.length} canales
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onNavigateToServer(srv.id);
                        }}
                        className="px-3 py-1.5 rounded-lg bg-indigo-500 text-white text-[11px] font-bold cursor-pointer shrink-0"
                      >
                        Ir
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {tab === 'herramientas' && (
            <div className="space-y-4">
              <div className="rounded-2xl bg-[#161720] border border-white/10 p-4 space-y-3">
                <p className="text-xs font-bold uppercase tracking-wider text-zinc-300">
                  Enviar aviso oficial de Staff al canal activo
                </p>
                <textarea
                  rows={3}
                  value={noticeInput}
                  onChange={(e) => setNoticeInput(e.target.value)}
                  placeholder="Escribe un aviso de Staff..."
                  className="w-full rounded-xl bg-[#090a0e] border border-white/15 p-3 text-xs text-white placeholder:text-zinc-500 focus:outline-none focus:border-indigo-400 resize-none"
                />
                <button
                  type="button"
                  onClick={() => {
                    const clean = noticeInput.trim();
                    if (!clean) {
                      onNotify('Escribe un mensaje primero');
                      return;
                    }
                    const sent = onSendStaffNotice(`🛡️ **[STAFF]** ${clean}`);
                    if (sent) {
                      setNoticeInput('');
                      onNotify('Aviso de Staff enviado');
                    } else {
                      onNotify('Abre un canal de servidor para enviar el aviso');
                    }
                  }}
                  className="w-full h-10 rounded-xl bg-indigo-500 hover:bg-indigo-400 text-white text-xs font-bold cursor-pointer"
                >
                  Enviar aviso de Staff
                </button>
              </div>

              <div className="rounded-2xl bg-[#161720] border border-white/10 p-4 space-y-2.5">
                <p className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                  Respuestas rápidas de soporte
                </p>
                {STAFF_TEMPLATES.map((tpl) => (
                  <div
                    key={tpl.id}
                    className="p-3 rounded-xl bg-[#0f1016] border border-white/10 space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-white">{tpl.label}</span>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => {
                            navigator.clipboard?.writeText(tpl.text).catch(() => undefined);
                            setCopiedId(tpl.id);
                            window.setTimeout(() => setCopiedId(null), 1500);
                          }}
                          className="px-2 py-1 rounded-lg bg-white/[0.06] text-zinc-200 text-[10.5px] font-semibold inline-flex items-center gap-1 cursor-pointer"
                        >
                          {copiedId === tpl.id ? (
                            <>
                              <Check className="w-3 h-3 text-emerald-300" />
                              <span>Copiado</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3 h-3" />
                              <span>Copiar</span>
                            </>
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            const ok = onSendStaffNotice(tpl.text);
                            onNotify(
                              ok ? 'Plantilla enviada al canal' : 'Abre un canal para enviarla'
                            );
                          }}
                          className="px-2 py-1 rounded-lg bg-indigo-500/25 border border-indigo-400/35 text-indigo-200 text-[10.5px] font-bold cursor-pointer"
                        >
                          Enviar
                        </button>
                      </div>
                    </div>
                    <p className="text-[11px] text-zinc-400">{tpl.text}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
