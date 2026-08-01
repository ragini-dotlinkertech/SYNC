import React from 'react';
import { Shield, Award, Mail, Phone, Building, CheckCircle2 } from 'lucide-react';
import { SimpleCard as Card } from '@sync-platform/ui';
import { Badge } from '@sync-platform/ui';
import { useAuthStore } from '../../store/authStore';

export const ProfilePage: React.FC = () => {
  const { user } = useAuthStore();

  if (!user) return null;

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 tracking-tight">Staff Credentials & License</h1>
        <p className="text-xs text-zinc-500">
          Allied Health Professions Council (AHPC Ghana) laboratory practice registration details.
        </p>
      </div>

      <Card padding="lg">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 pb-6 border-b border-zinc-100 dark:border-zinc-800">
          <div className="w-16 h-16 rounded-2xl bg-teal-700 text-white font-extrabold text-2xl flex items-center justify-center shadow-md">
            {user.displayName.charAt(0)}
          </div>
          <div className="space-y-1 flex-1">
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-bold text-zinc-900 dark:text-zinc-100">{user.displayName}</h2>
              <Badge variant="success" icon={<CheckCircle2 className="w-3 h-3" />}>
                AHPC Certified
              </Badge>
            </div>
            <p className="text-xs text-zinc-500">{user.role.replace(/_/g, ' ')}</p>
            <p className="text-xs font-mono text-teal-600 font-semibold">License No: {user.licenseNumber}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 text-xs">
          <div className="p-3 bg-zinc-50 dark:bg-zinc-800/60 rounded-xl border border-zinc-200 dark:border-zinc-700 space-y-1">
            <span className="text-zinc-400 block text-[11px]">Primary Diagnostic Hub</span>
            <span className="font-bold text-zinc-900 dark:text-zinc-100">{user.facility.name}</span>
            <span className="text-zinc-500 block">{user.facility.location}</span>
          </div>

          <div className="p-3 bg-zinc-50 dark:bg-zinc-800/60 rounded-xl border border-zinc-200 dark:border-zinc-700 space-y-1">
            <span className="text-zinc-400 block text-[11px]">Contact Email & Phone</span>
            <span className="font-bold text-zinc-900 dark:text-zinc-100 block">{user.email}</span>
            <span className="text-zinc-500 block">{user.phone}</span>
          </div>

          <div className="p-3 bg-zinc-50 dark:bg-zinc-800/60 rounded-xl border border-zinc-200 dark:border-zinc-700 space-y-1">
            <span className="text-zinc-400 block text-[11px]">Security MFA Status</span>
            <span className="font-bold text-teal-600 flex items-center gap-1">
              <Shield className="w-3.5 h-3.5" /> Hardware MFA Active
            </span>
          </div>

          <div className="p-3 bg-zinc-50 dark:bg-zinc-800/60 rounded-xl border border-zinc-200 dark:border-zinc-700 space-y-1">
            <span className="text-zinc-400 block text-[11px]">Last Session Authenticated</span>
            <span className="font-medium text-zinc-800 dark:text-zinc-200">{user.lastLogin}</span>
          </div>
        </div>
      </Card>
    </div>
  );
};
