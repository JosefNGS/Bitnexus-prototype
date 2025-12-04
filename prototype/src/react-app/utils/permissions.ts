/**
 * Role-Based Permissions System
 * 
 * Comprehensive permission checking for all user roles and features.
 * All permission checks should use these utilities for consistency.
 */

import { User, UserRole } from '@/react-app/types';
import { isSuperAdmin, isAdmin } from './adminUtils';

/**
 * Permission types for different features
 */
export type Permission =
  // Alliance permissions
  | 'alliance:create'
  | 'alliance:update'
  | 'alliance:delete'
  | 'alliance:view'
  | 'alliance:join'
  | 'alliance:leave'
  | 'alliance:manage_members'
  | 'alliance:view_metrics'
  // Forum permissions
  | 'forum:create_thread'
  | 'forum:update_thread'
  | 'forum:delete_thread'
  | 'forum:pin_thread'
  | 'forum:lock_thread'
  | 'forum:create_post'
  | 'forum:update_post'
  | 'forum:delete_post'
  | 'forum:moderate'
  // Affiliate link permissions
  | 'affiliate:create_link'
  | 'affiliate:update_link'
  | 'affiliate:delete_link'
  | 'affiliate:view_analytics'
  // Base affiliate link permissions (Super Admin/Team Leader)
  | 'affiliate:manage_base_links'
  | 'affiliate:create_base_link'
  | 'affiliate:update_base_link'
  | 'affiliate:delete_base_link'
  | 'affiliate:rotate_base_link'
  // Content creation permissions
  | 'content:generate'
  | 'content:post_social'
  | 'content:compose_email'
  // Contact management permissions
  | 'contacts:sync'
  | 'contacts:manage'
  | 'contacts:view'
  // Outreach permissions
  | 'outreach:send_email'
  | 'outreach:create_sequence'
  | 'outreach:manage_sequences'
  // Event permissions
  | 'events:create'
  | 'events:manage'
  | 'events:view'
  // User management permissions
  | 'users:view'
  | 'users:manage'
  | 'users:delete'
  // Tenant management permissions
  | 'tenant:manage'
  | 'tenant:view_all'
  // Product management permissions
  | 'products:manage'
  | 'products:view'
  // Analytics permissions
  | 'analytics:view_own'
  | 'analytics:view_alliance'
  | 'analytics:view_all';

/**
 * Role-based permission mapping
 */
const rolePermissions: Record<UserRole, Permission[]> = {
  super_admin: [
    // Super Admin has all permissions
    'alliance:create',
    'alliance:update',
    'alliance:delete',
    'alliance:view',
    'alliance:join',
    'alliance:leave',
    'alliance:manage_members',
    'alliance:view_metrics',
    'forum:create_thread',
    'forum:update_thread',
    'forum:delete_thread',
    'forum:pin_thread',
    'forum:lock_thread',
    'forum:create_post',
    'forum:update_post',
    'forum:delete_post',
    'forum:moderate',
    'affiliate:create_link',
    'affiliate:update_link',
    'affiliate:delete_link',
    'affiliate:view_analytics',
    'affiliate:manage_base_links',
    'affiliate:create_base_link',
    'affiliate:update_base_link',
    'affiliate:delete_base_link',
    'affiliate:rotate_base_link',
    'content:generate',
    'content:post_social',
    'content:compose_email',
    'contacts:sync',
    'contacts:manage',
    'contacts:view',
    'outreach:send_email',
    'outreach:create_sequence',
    'outreach:manage_sequences',
    'events:create',
    'events:manage',
    'events:view',
    'users:view',
    'users:manage',
    'users:delete',
    'tenant:manage',
    'tenant:view_all',
    'products:manage',
    'products:view',
    'analytics:view_own',
    'analytics:view_alliance',
    'analytics:view_all',
  ],
  admin: [
    'alliance:view',
    'alliance:join',
    'alliance:leave',
    'alliance:view_metrics',
    'forum:create_thread',
    'forum:update_thread',
    'forum:delete_thread',
    'forum:pin_thread',
    'forum:lock_thread',
    'forum:create_post',
    'forum:update_post',
    'forum:delete_post',
    'forum:moderate',
    'affiliate:create_link',
    'affiliate:update_link',
    'affiliate:delete_link',
    'affiliate:view_analytics',
    'content:generate',
    'content:post_social',
    'content:compose_email',
    'contacts:sync',
    'contacts:manage',
    'contacts:view',
    'outreach:send_email',
    'outreach:create_sequence',
    'outreach:manage_sequences',
    'events:create',
    'events:manage',
    'events:view',
    'users:view',
    'users:manage',
    'products:view',
    'analytics:view_own',
    'analytics:view_alliance',
  ],
  network_builder: [
    'alliance:view',
    'alliance:join',
    'alliance:leave',
    'alliance:view_metrics',
    'forum:create_thread',
    'forum:create_post',
    'forum:update_post',
    'forum:delete_post',
    'affiliate:create_link',
    'affiliate:update_link',
    'affiliate:delete_link',
    'affiliate:view_analytics',
    'content:generate',
    'content:post_social',
    'content:compose_email',
    'contacts:sync',
    'contacts:manage',
    'contacts:view',
    'outreach:send_email',
    'outreach:create_sequence',
    'outreach:manage_sequences',
    'events:create',
    'events:manage',
    'events:view',
    'products:manage',
    'products:view',
    'analytics:view_own',
    'analytics:view_alliance',
  ],
  team_leader: [
    'alliance:create',
    'alliance:update',
    'alliance:delete',
    'alliance:view',
    'alliance:join',
    'alliance:leave',
    'alliance:manage_members',
    'alliance:view_metrics',
    'forum:create_thread',
    'forum:update_thread',
    'forum:delete_thread',
    'forum:pin_thread',
    'forum:lock_thread',
    'forum:create_post',
    'forum:update_post',
    'forum:delete_post',
    'forum:moderate',
    'affiliate:create_link',
    'affiliate:update_link',
    'affiliate:delete_link',
    'affiliate:view_analytics',
    'affiliate:manage_base_links', // Team Leaders can manage base links for products in their alliances
    'affiliate:create_base_link',
    'affiliate:update_base_link',
    'affiliate:delete_base_link',
    'affiliate:rotate_base_link',
    'content:generate',
    'content:post_social',
    'content:compose_email',
    'contacts:sync',
    'contacts:manage',
    'contacts:view',
    'outreach:send_email',
    'outreach:create_sequence',
    'outreach:manage_sequences',
    'events:create',
    'events:manage',
    'events:view',
    'analytics:view_own',
    'analytics:view_alliance',
  ],
  affiliate_marketer: [
    'alliance:view',
    'alliance:join',
    'alliance:leave',
    'forum:create_thread',
    'forum:create_post',
    'forum:update_post',
    'forum:delete_post',
    'affiliate:create_link',
    'affiliate:update_link',
    'affiliate:delete_link',
    'affiliate:view_analytics',
    'content:generate',
    'content:post_social',
    'content:compose_email',
    'contacts:sync',
    'contacts:manage',
    'contacts:view',
    'outreach:send_email',
    'outreach:create_sequence',
    'outreach:manage_sequences',
    'events:view',
    'analytics:view_own',
  ],
  newbie: [
    'alliance:view',
    'alliance:join',
    'forum:create_thread',
    'forum:create_post',
    'affiliate:view_analytics',
    'content:generate',
    'contacts:view',
    'events:view',
    'analytics:view_own',
  ],
};

/**
 * Check if user has a specific permission
 */
export function hasPermission(user: User | null, permission: Permission): boolean {
  if (!user) return false;
  
  // Super Admin has all permissions
  if (isSuperAdmin(user)) return true;
  
  // Check role-based permissions
  const rolePerms = rolePermissions[user.role] || [];
  return rolePerms.includes(permission);
}

/**
 * Check if user has any of the specified permissions
 */
export function hasAnyPermission(user: User | null, permissions: Permission[]): boolean {
  if (!user) return false;
  if (isSuperAdmin(user)) return true;
  
  return permissions.some(permission => hasPermission(user, permission));
}

/**
 * Check if user has all of the specified permissions
 */
export function hasAllPermissions(user: User | null, permissions: Permission[]): boolean {
  if (!user) return false;
  if (isSuperAdmin(user)) return true;
  
  return permissions.every(permission => hasPermission(user, permission));
}

/**
 * Check if user can create alliances
 */
export function canCreateAlliance(user: User | null): boolean {
  return hasPermission(user, 'alliance:create');
}

/**
 * Check if user can manage a specific alliance
 */
export function canManageAlliance(user: User | null, allianceLeaderId: string): boolean {
  if (!user) return false;
  if (isSuperAdmin(user)) return true;
  
  // Team Leaders can manage their own alliances
  if (user.role === 'team_leader' && user.id === allianceLeaderId) {
    return true;
  }
  
  return hasPermission(user, 'alliance:update');
}

/**
 * Check if user can moderate forum (pin, lock, delete threads/posts)
 */
export function canModerateForum(user: User | null, allianceLeaderId?: string): boolean {
  if (!user) return false;
  if (isSuperAdmin(user)) return true;
  if (isAdmin(user)) return true;
  
  // Team Leaders can moderate their alliance forums
  if (user.role === 'team_leader' && allianceLeaderId && user.id === allianceLeaderId) {
    return true;
  }
  
  return hasPermission(user, 'forum:moderate');
}

/**
 * Check if user can create affiliate links
 */
export function canCreateAffiliateLink(user: User | null): boolean {
  return hasPermission(user, 'affiliate:create_link');
}

/**
 * Check if user can generate content
 */
export function canGenerateContent(user: User | null): boolean {
  return hasPermission(user, 'content:generate');
}

/**
 * Check if user can sync contacts
 */
export function canSyncContacts(user: User | null): boolean {
  return hasPermission(user, 'contacts:sync');
}

/**
 * Check if user can send outreach emails
 */
export function canSendOutreach(user: User | null): boolean {
  return hasPermission(user, 'outreach:send_email');
}

/**
 * Check if user can create events
 */
export function canCreateEvent(user: User | null): boolean {
  return hasPermission(user, 'events:create');
}

/**
 * Check if user can view analytics
 */
export function canViewAnalytics(user: User | null, scope: 'own' | 'alliance' | 'all' = 'own'): boolean {
  if (!user) return false;
  if (isSuperAdmin(user)) return true;
  
  switch (scope) {
    case 'all':
      return hasPermission(user, 'analytics:view_all');
    case 'alliance':
      return hasPermission(user, 'analytics:view_alliance') || hasPermission(user, 'analytics:view_all');
    case 'own':
    default:
      return hasPermission(user, 'analytics:view_own');
  }
}

/**
 * Get all permissions for a user
 */
export function getUserPermissions(user: User | null): Permission[] {
  if (!user) return [];
  if (isSuperAdmin(user)) {
    // Return all permissions for Super Admin
    return Object.values(rolePermissions).flat().filter((v, i, a) => a.indexOf(v) === i) as Permission[];
  }
  
  return rolePermissions[user.role] || [];
}

/**
 * Check if user can perform action on resource
 */
export function canPerformAction(
  user: User | null,
  action: Permission,
  resourceOwnerId?: string
): boolean {
  if (!user) return false;
  
  // Super Admin can do everything
  if (isSuperAdmin(user)) return true;
  
  // Check basic permission
  if (!hasPermission(user, action)) return false;
  
  // For update/delete actions, check if user owns the resource
  if (action.includes(':update') || action.includes(':delete')) {
    // If resourceOwnerId is provided, user must own it (unless they have admin permissions)
    if (resourceOwnerId) {
      if (user.id === resourceOwnerId) return true;
      if (isAdmin(user) || user.role === 'team_leader') {
        // Admins and Team Leaders can update/delete resources in their scope
        return true;
      }
      return false;
    }
  }
  
  return true;
}

