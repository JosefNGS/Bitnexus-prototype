/**
 * usePermissions Hook
 * 
 * React hook for checking user permissions in components.
 * Provides easy access to permission checking utilities.
 */

import { useAuth } from '@/react-app/services/auth';
import {
  hasPermission,
  hasAnyPermission,
  hasAllPermissions,
  canCreateAlliance,
  canManageAlliance,
  canModerateForum,
  canCreateAffiliateLink,
  canGenerateContent,
  canSyncContacts,
  canSendOutreach,
  canCreateEvent,
  canViewAnalytics,
  getUserPermissions,
  canPerformAction,
  type Permission,
} from '@/react-app/utils/permissions';

export function usePermissions() {
  const { user } = useAuth();

  return {
    // Basic permission checks
    hasPermission: (permission: Permission) => hasPermission(user, permission),
    hasAnyPermission: (permissions: Permission[]) => hasAnyPermission(user, permissions),
    hasAllPermissions: (permissions: Permission[]) => hasAllPermissions(user, permissions),
    
    // Feature-specific checks
    canCreateAlliance: () => canCreateAlliance(user),
    canManageAlliance: (allianceLeaderId: string) => canManageAlliance(user, allianceLeaderId),
    canModerateForum: (allianceLeaderId?: string) => canModerateForum(user, allianceLeaderId),
    canCreateAffiliateLink: () => canCreateAffiliateLink(user),
    canGenerateContent: () => canGenerateContent(user),
    canSyncContacts: () => canSyncContacts(user),
    canSendOutreach: () => canSendOutreach(user),
    canCreateEvent: () => canCreateEvent(user),
    canViewAnalytics: (scope?: 'own' | 'alliance' | 'all') => canViewAnalytics(user, scope),
    
    // Action checks
    canPerformAction: (action: Permission, resourceOwnerId?: string) =>
      canPerformAction(user, action, resourceOwnerId),
    
    // Get all permissions
    getUserPermissions: () => getUserPermissions(user),
    
    // User info
    user,
    isSuperAdmin: user?.isSuperAdmin === true || user?.role === 'super_admin',
    isAdmin: user?.role === 'admin' && !user?.isSuperAdmin,
    isTeamLeader: user?.role === 'team_leader',
    isNetworkBuilder: user?.role === 'network_builder',
    isAffiliateMarketer: user?.role === 'affiliate_marketer',
    isNewbie: user?.role === 'newbie',
  };
}

