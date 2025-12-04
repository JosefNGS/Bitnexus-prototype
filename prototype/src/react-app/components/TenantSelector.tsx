// Tenant Selector Component - UI for switching between tenants

import { useState } from 'react';
import { Building2, ChevronDown, Loader2, Check } from 'lucide-react';
import { useTenant } from '@/react-app/contexts/TenantContext';

interface TenantSelectorProps {
  variant?: 'dropdown' | 'button' | 'inline';
  showLabel?: boolean;
  className?: string;
}

export default function TenantSelector({
  variant = 'dropdown',
  showLabel = true,
  className = '',
}: TenantSelectorProps) {
  const { currentTenant, availableTenants, switchTenant, isLoading } = useTenant();
  const [isOpen, setIsOpen] = useState(false);
  const [switching, setSwitching] = useState<string | null>(null);

  const handleSwitch = async (tenantId: string) => {
    if (tenantId === currentTenant?.id || switching) return;

    try {
      setSwitching(tenantId);
      await switchTenant(tenantId);
      setIsOpen(false);
    } catch (error) {
      console.error('Failed to switch tenant:', error);
      // Error is handled by TenantContext
    } finally {
      setSwitching(null);
    }
  };

  if (variant === 'button') {
    return (
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`relative flex items-center gap-2 px-4 py-2 bg-gray-800/50 border border-cyan-500/30 rounded-xl hover:border-cyan-500/50 transition-all ${className}`}
      >
        <Building2 className="w-4 h-4 text-cyan-400" />
        <span className="text-white font-medium">
          {currentTenant?.name || 'Select Tenant'}
        </span>
        <ChevronDown
          className={`w-4 h-4 text-gray-400 transition-transform ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
        {isOpen && (
          <div className="absolute top-full left-0 right-0 mt-2 bg-bg-card border border-purple-500/20 rounded-xl shadow-xl z-50 overflow-hidden">
            {availableTenants.map((tenant) => (
              <button
                key={tenant.id}
                onClick={() => handleSwitch(tenant.id)}
                disabled={switching === tenant.id || isLoading}
                className={`w-full flex items-center justify-between px-4 py-3 hover:bg-gray-800/50 transition-all ${
                  tenant.id === currentTenant?.id
                    ? 'bg-purple-500/20 border-l-2 border-purple-500'
                    : ''
                }`}
              >
                <div className="flex items-center gap-3">
                  <Building2 className="w-4 h-4 text-cyan-400" />
                  <span className="text-white font-medium">{tenant.name}</span>
                </div>
                {switching === tenant.id ? (
                  <Loader2 className="w-4 h-4 text-cyan-400 animate-spin" />
                ) : tenant.id === currentTenant?.id ? (
                  <Check className="w-4 h-4 text-purple-400" />
                ) : null}
              </button>
            ))}
          </div>
        )}
      </button>
    );
  }

  if (variant === 'inline') {
    return (
      <div className={`relative ${className}`}>
        {showLabel && (
          <label className="block text-sm font-medium text-gray-400 mb-2">
            Tenant
          </label>
        )}
        <div className="relative">
          <select
            value={currentTenant?.id || ''}
            onChange={(e) => handleSwitch(e.target.value)}
            disabled={isLoading || !!switching}
            className="w-full bg-gray-800/50 border border-cyan-500/30 rounded-xl px-4 py-3 pl-10 text-white focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition-all appearance-none cursor-pointer"
          >
            {availableTenants.map((tenant) => (
              <option key={tenant.id} value={tenant.id}>
                {tenant.name}
              </option>
            ))}
          </select>
          <Building2 className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-cyan-400 pointer-events-none" />
          <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
        </div>
      </div>
    );
  }

  // Default dropdown variant
  return (
    <div className={`relative ${className}`}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        disabled={isLoading || availableTenants.length <= 1}
        className="flex items-center gap-2 px-3 py-2 bg-gray-800/50 border border-cyan-500/30 rounded-lg hover:border-cyan-500/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <Building2 className="w-4 h-4 text-cyan-400" />
        <span className="text-sm text-white font-medium max-w-[120px] truncate">
          {currentTenant?.name || 'No Tenant'}
        </span>
        {availableTenants.length > 1 && (
          <ChevronDown
            className={`w-4 h-4 text-gray-400 transition-transform ${
              isOpen ? 'rotate-180' : ''
            }`}
          />
        )}
      </button>

      {isOpen && availableTenants.length > 1 && (
        <>
          <div
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute top-full right-0 mt-2 w-64 bg-bg-card border border-purple-500/20 rounded-xl shadow-xl z-50 overflow-hidden">
            <div className="p-3 border-b border-purple-500/20">
              <h3 className="text-sm font-semibold text-white">Switch Tenant</h3>
            </div>
            <div className="max-h-64 overflow-y-auto">
              {availableTenants.map((tenant) => (
                <button
                  key={tenant.id}
                  onClick={() => handleSwitch(tenant.id)}
                  disabled={switching === tenant.id || isLoading}
                  className={`w-full flex items-center justify-between px-4 py-3 hover:bg-gray-800/50 transition-all ${
                    tenant.id === currentTenant?.id
                      ? 'bg-purple-500/20 border-l-2 border-purple-500'
                      : ''
                  } disabled:opacity-50`}
                >
                  <div className="flex items-center gap-3 flex-1 min-w-0">
                    <Building2 className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-white font-medium truncate">{tenant.name}</p>
                      {tenant.slug && (
                        <p className="text-xs text-gray-400 truncate">{tenant.slug}</p>
                      )}
                    </div>
                  </div>
                  {switching === tenant.id ? (
                    <Loader2 className="w-4 h-4 text-cyan-400 animate-spin flex-shrink-0" />
                  ) : tenant.id === currentTenant?.id ? (
                    <Check className="w-4 h-4 text-purple-400 flex-shrink-0" />
                  ) : null}
                </button>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}



