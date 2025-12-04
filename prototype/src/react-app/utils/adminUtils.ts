/**
 * Super Admin Utilities
 * 
 * CRITICAL: These utilities are ONLY for Super Admin (developers/system owners)
 * All Super Admin actions must be logged and audited.
 */

import { User, UserRole } from '@/react-app/types';

/**
 * Check if user is Super Admin
 */
export function isSuperAdmin(user: User | null): boolean {
  if (!user) return false;
  return user.isSuperAdmin === true || user.role === 'super_admin';
}

/**
 * Check if user has Super Admin or Network Builder role
 */
export function hasAdminAccess(user: User | null): boolean {
  if (!user) return false;
  return isSuperAdmin(user) || user.role === 'network_builder';
}

/**
 * Check if user can manage specific tenant
 * Super Admin can manage all tenants
 */
export function canManageTenant(user: User | null, tenantId: string): boolean {
  if (!user) return false;
  if (isSuperAdmin(user)) return true; // Super Admin can manage all tenants
  return user.tenantId === tenantId && user.role === 'network_builder';
}

/**
 * Check if user can manage specific user
 * Super Admin can manage all users
 */
export function canManageUser(user: User | null, targetUserId: string, targetTenantId: string): boolean {
  if (!user) return false;
  if (isSuperAdmin(user)) return true; // Super Admin can manage all users
  if (user.role === 'network_builder' && user.tenantId === targetTenantId) return true;
  return user.id === targetUserId; // Users can manage themselves
}

/**
 * Get role display name
 */
export function getRoleDisplayName(role: UserRole): string {
  const roleNames: Record<UserRole, string> = {
    super_admin: 'Super Admin',
    admin: 'Admin',
    network_builder: 'Network Builder',
    team_leader: 'Team Leader',
    affiliate_marketer: 'Affiliate Marketer',
    newbie: 'Newbie',
  };
  return roleNames[role] || role;
}

/**
 * Check if role requires 2FA
 */
export function requires2FA(role: UserRole): boolean {
  return role === 'super_admin' || role === 'admin';
}

/**
 * Check if user is Admin (but not Super Admin)
 */
export function isAdmin(user: User | null): boolean {
  if (!user) return false;
  return user.role === 'admin' && !user.isSuperAdmin;
}

/**
 * Check if user is Newbie
 */
export function isNewbie(user: User | null): boolean {
  if (!user) return false;
  return user.role === 'newbie';
}

