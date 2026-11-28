import { AppRole, AppRoleAssignment, Server, StoredAccount, UserProfile } from '../types/discord';

export const RESERVED_OWNER_USERNAME = 'jonh';
export const ADMIN_OWNER_USERNAMES = ['jonh'] as const;
export const STAFF_USERNAMES = ['snuf'] as const;
export const VERIFIED_USERNAMES = ['jonh', 'carruyo'] as const;
export const DESIGNATED_OWNER_EMAIL = 'emaneriera@gmail.com';
export const DESIGNATED_OWNER_EMAILS = [
  'emaneriera@gmail.com',
  'jorgesantiagoensuprime@gmail.com',
] as const;

export function isVerifiedAccount(username?: string | null): boolean {
  if (!username) return false;
  const clean = username.trim().toLowerCase().replace(/^@+/, '');
  return (VERIFIED_USERNAMES as readonly string[]).includes(clean);
}

export function isStaffUsername(username?: string | null): boolean {
  if (!username) return false;
  const clean = username.trim().toLowerCase().replace(/^@+/, '');
  return (STAFF_USERNAMES as readonly string[]).includes(clean);
}

export function isDesignatedOwnerEmail(email?: string | null): boolean {
  if (!email) return false;
  const clean = email.trim().toLowerCase();
  return (DESIGNATED_OWNER_EMAILS as readonly string[]).includes(clean);
}

export function isOwnerUsername(username?: string | null): boolean {
  if (!username) return false;
  const clean = username.trim().toLowerCase().replace(/^@+/, '');
  return (ADMIN_OWNER_USERNAMES as readonly string[]).includes(clean);
}

export function isOwnerIdentity(params: {
  username?: string | null;
  email?: string | null;
  firebaseEmail?: string | null;
  contact?: string | null;
  isOwnerAccount?: boolean;
}): boolean {
  const cleanUsername = params.username?.trim().toLowerCase().replace(/^@+/, '');
  if (cleanUsername) {
    return isOwnerUsername(cleanUsername);
  }
  return Boolean(
    isDesignatedOwnerEmail(params.email) ||
      isDesignatedOwnerEmail(params.firebaseEmail) ||
      isDesignatedOwnerEmail(params.contact)
  );
}

export interface ServerPermissions {
  isOwner: boolean;
  canManageServer: boolean;
  canManageChannels: boolean;
  canKickMembers: boolean;
  canManageRoles: boolean;
  canPinMessages: boolean;
}

/**
 * Resolves the single authorized Owner account ID (@jonh).
 */
export function resolveSingleOwnerAccountId(accounts: StoredAccount[]): string | null {
  const ownerAcc = accounts.find((acc) => isOwnerUsername(acc.user?.username));
  return ownerAcc ? ownerAcc.id : null;
}

/**
 * Ensures stored accounts pin Owner status strictly on a single @jonh account and never on @snuf or others.
 */
export function normalizeSingleOwnerAccounts(accounts: StoredAccount[]): StoredAccount[] {
  let changed = false;
  let ownerAssigned = false;
  const next = accounts.map((acc) => {
    const matchesOwnerHandle = isOwnerUsername(acc.user?.username);
    const shouldBeOwner = matchesOwnerHandle && !ownerAssigned;
    if (shouldBeOwner) {
      ownerAssigned = true;
    }
    if (Boolean(acc.isOwnerAccount) !== shouldBeOwner) {
      changed = true;
      return { ...acc, isOwnerAccount: shouldBeOwner };
    }
    return acc;
  });

  return changed ? next : accounts;
}

/**
 * Checks whether the currently active session belongs exclusively to the authorized Owner account (@jonh).
 */
export function isActiveAccountOwner(
  activeAccountId: string | null,
  accounts: StoredAccount[],
  currentUser: UserProfile,
  _firebaseEmail?: string | null
): boolean {
  if (isOwnerUsername(currentUser.username)) {
    return true;
  }
  if (!activeAccountId) return false;
  const activeAccount = accounts.find((acc) => acc.id === activeAccountId);
  return Boolean(
    activeAccount &&
      activeAccount.user.id === currentUser.id &&
      isOwnerUsername(activeAccount.user.username)
  );
}

export function isServerOwner(server: Server | undefined, userId?: string | null): boolean {
  if (!server || !userId) return false;
  if (!server.ownerId) return false;
  return server.ownerId === userId;
}

/**
 * Returns every server permission boolean explicitly initialized (safe defaults: false)
 * to eliminate any possibility of undefined permission ReferenceErrors.
 */
export function getServerPermissions(
  server: Server | undefined,
  userId?: string | null
): ServerPermissions {
  const defaults: ServerPermissions = {
    isOwner: false,
    canManageServer: false,
    canManageChannels: false,
    canKickMembers: false,
    canManageRoles: false,
    canPinMessages: false,
  };

  if (!server || !userId) return defaults;

  const isOwner = Boolean(server.ownerId && server.ownerId === userId);
  const memberRecord = server.members?.find((m) => m.uid === userId);
  const isListedAdmin = Boolean(
    (server.adminIds && server.adminIds.includes(userId)) || memberRecord?.isAdmin
  );

  const roleIds = server.memberRoleIds?.[userId] ?? memberRecord?.roleIds ?? [];
  const activeRoles = (server.roles ?? []).filter((role) => roleIds.includes(role.id));
  const hasPermission = (perm: string) =>
    activeRoles.some((role) => role.permissions?.includes(perm));

  const isAdmin = isOwner || isListedAdmin || hasPermission('Administrador');

  return {
    isOwner,
    canManageServer: isAdmin,
    canManageChannels: isAdmin || hasPermission('Gestionar canales'),
    canKickMembers: isAdmin || hasPermission('Expulsar miembros'),
    canManageRoles: isAdmin || hasPermission('Gestionar roles'),
    canPinMessages: isAdmin || hasPermission('Fijar mensajes'),
  };
}

export function canManageServer(server: Server | undefined, userId?: string | null): boolean {
  return getServerPermissions(server, userId).canManageServer;
}

export const APP_ROLES_STORAGE_KEY = 'primordial_app_roles_v1';

export interface AppRoleIndex {
  list: AppRoleAssignment[];
  byUid: Record<string, AppRoleAssignment>;
  byUsername: Record<string, AppRoleAssignment>;
}

function cleanHandle(username?: string | null): string {
  return (username || '').trim().toLowerCase().replace(/^@+/, '');
}

export function loadLocalAppRoles(): AppRoleAssignment[] {
  try {
    const raw = localStorage.getItem(APP_ROLES_STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is AppRoleAssignment =>
        Boolean(item) &&
        typeof item === 'object' &&
        typeof (item as AppRoleAssignment).uid === 'string' &&
        ((item as AppRoleAssignment).role === 'admin' ||
          (item as AppRoleAssignment).role === 'staff' ||
          (item as AppRoleAssignment).role === 'user')
    );
  } catch {
    return [];
  }
}

export function saveLocalAppRolesList(list: AppRoleAssignment[]): void {
  try {
    localStorage.setItem(APP_ROLES_STORAGE_KEY, JSON.stringify(list));
  } catch {
    /* ignore */
  }
}

export function upsertLocalAppRoleOverride(entry: AppRoleAssignment): AppRoleAssignment[] {
  const existing = loadLocalAppRoles();
  const handle = cleanHandle(entry.username);
  const filtered = existing.filter(
    (item) =>
      item.uid !== entry.uid &&
      (!handle || cleanHandle(item.username) !== handle)
  );
  const next = [...filtered, { ...entry, updatedAtMs: entry.updatedAtMs ?? Date.now() }];
  saveLocalAppRolesList(next);
  return next;
}

export function buildAppRolesIndex(assignments: AppRoleAssignment[]): AppRoleIndex {
  const byUid: Record<string, AppRoleAssignment> = {};
  const byUsername: Record<string, AppRoleAssignment> = {};
  const deduped = new Map<string, AppRoleAssignment>();

  for (const entry of assignments) {
    if (!entry || !entry.uid) continue;
    const prev = deduped.get(entry.uid);
    if (!prev || (entry.updatedAtMs || 0) >= (prev.updatedAtMs || 0)) {
      deduped.set(entry.uid, entry);
    }
  }

  const list = Array.from(deduped.values());
  for (const entry of list) {
    byUid[entry.uid] = entry;
    const handle = cleanHandle(entry.username);
    if (handle) {
      byUsername[handle] = entry;
    }
  }
  return { list, byUid, byUsername };
}

export function resolveAppRole(params: {
  uid?: string | null;
  username?: string | null;
  appRoles?: AppRoleIndex | null;
}): AppRole {
  const { uid, username, appRoles } = params;
  if (isOwnerUsername(username)) {
    return 'owner';
  }
  const cleanUid = (uid || '').trim();
  if (cleanUid && appRoles?.byUid[cleanUid]) {
    return appRoles.byUid[cleanUid].role;
  }
  const handle = cleanHandle(username);
  if (handle && appRoles?.byUsername[handle]) {
    return appRoles.byUsername[handle].role;
  }
  if (isStaffUsername(username)) {
    return 'staff';
  }
  return 'user';
}

export function isAppAdminRole(role: AppRole): boolean {
  return role === 'owner' || role === 'admin';
}

export function isAppStaffRole(role: AppRole): boolean {
  return role === 'owner' || role === 'admin' || role === 'staff';
}

export function getAppRoleBadgeMeta(role: AppRole): {
  label: string;
  shortLabel: string;
  className: string;
} | null {
  if (role === 'owner') {
    return {
      label: '👑 Owner',
      shortLabel: 'Owner',
      className: 'bg-pink-500/20 border-pink-400/40 text-pink-200',
    };
  }
  if (role === 'admin') {
    return {
      label: '⚡ Admin',
      shortLabel: 'Admin',
      className: 'bg-amber-500/20 border-amber-400/40 text-amber-200',
    };
  }
  if (role === 'staff') {
    return {
      label: '🛡️ Staff',
      shortLabel: 'Staff',
      className: 'bg-indigo-500/20 border-indigo-400/35 text-indigo-200',
    };
  }
  return null;
}

