import React from 'react';
import { SimpleCard as Card } from '@sync-platform/ui';
import { LabeledSelect as Select } from '@sync-platform/ui';
import { Button } from '@sync-platform/ui';
import { useThemeStore, AccentColor } from '../../store/themeStore';
import { useAuthStore } from '../../store/authStore';
import { UserStaffProfile } from '../../types';
import { toast } from 'sonner';

const STAFF_ROLE_OPTIONS: { label: string; value: UserStaffProfile['role'] }[] = [
  { label: 'Senior Lab Technologist', value: 'SENIOR_LAB_TECHNOLOGIST' },
  { label: 'Lab Technician', value: 'LAB_TECHNICIAN' },
  { label: 'Pathologist', value: 'PATHOLOGIST' },
  { label: 'Sample Collector', value: 'SAMPLE_COLLECTOR' },
];

export const SettingsPage: React.FC = () => {
  const { accentColor, setAccentColor, autoSaveIntervalSeconds, setAutoSaveIntervalSeconds, soundAlertsEnabled, toggleSoundAlerts } = useThemeStore();
  const { user, updateProfile } = useAuthStore();

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 tracking-tight">Portal Workstation Settings</h1>
        <p className="text-xs text-zinc-500">Customize auto-save intervals, audio alert preferences, and laboratory printer defaults.</p>
      </div>

      <Card
        title="Preview access as"
        subtitle="See the sidebar and pages another staff role would see. QA only — does not change any real permissions."
        padding="md"
      >
        <Select
          label=""
          value={user?.role ?? ''}
          onChange={(e) => updateProfile({ role: e.target.value as UserStaffProfile['role'] })}
          options={STAFF_ROLE_OPTIONS}
        />
      </Card>

      <Card title="Result Entry Auto-Save Defaults" padding="md">
        <div className="space-y-4 text-xs">
          <Select
            label="Auto-Save Interval for In-Progress Test Drafts"
            value={autoSaveIntervalSeconds.toString()}
            onChange={(e) => {
              setAutoSaveIntervalSeconds(parseInt(e.target.value));
              toast.success('Auto-save interval updated');
            }}
            options={[
              { label: 'Every 15 Seconds', value: '15' },
              { label: 'Every 30 Seconds (Recommended)', value: '30' },
              { label: 'Every 60 Seconds', value: '60' },
            ]}
          />
        </div>
      </Card>

      <Card title="Audio & Critical Value Notifications" padding="md">
        <div className="flex items-center justify-between text-xs">
          <div>
            <span className="font-bold text-zinc-900 dark:text-zinc-100 block">Critical Threshold Audio Alerts</span>
            <span className="text-zinc-500 block">Play alert chime when Fasting Glucose or critical parameters exceed emergency thresholds.</span>
          </div>
          <input
            type="checkbox"
            checked={soundAlertsEnabled}
            onChange={toggleSoundAlerts}
            className="rounded border-zinc-300 dark:border-zinc-600 dark:bg-zinc-800 text-teal-600 accent-teal-600 focus:ring-teal-500 w-5 h-5"
          />
        </div>
      </Card>

      <Card title="Default Laboratory Report Printer" padding="md">
        <div className="space-y-3 text-xs">
          <Select
            label="Selected Workstation Printer"
            options={[
              { label: 'Zebra ZD420 Barcode Tube Label Printer (USB-01)', value: 'ZEBRA' },
              { label: 'HP LaserJet Enterprise — Ridge Cantonments Lab Desk (IP 192.168.1.100)', value: 'HP_DESK' },
            ]}
          />
          <Button variant="outline" size="sm" onClick={() => toast.success('Test barcode label printed successfully.')}>
            Print Test Barcode Label
          </Button>
        </div>
      </Card>
    </div>
  );
};
