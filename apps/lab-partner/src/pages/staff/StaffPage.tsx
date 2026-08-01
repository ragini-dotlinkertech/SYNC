import React, { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { DataTable, type Column } from '@sync-platform/ui';
import { LabeledInput as Input } from '@sync-platform/ui';
import { LabeledSelect as Select } from '@sync-platform/ui';
import { SimpleCard as Card } from '@sync-platform/ui';
import { toast } from 'sonner';
import { MOCK_STAFF } from '../../constants/mockData';
import { StaffMember, StaffStatus, UserStaffProfile } from '../../types';

const ROLE_LABELS: Record<UserStaffProfile['role'], string> = {
  SENIOR_LAB_TECHNOLOGIST: 'Senior Lab Technologist',
  LAB_TECHNICIAN: 'Lab Technician',
  PATHOLOGIST: 'Pathologist',
  SAMPLE_COLLECTOR: 'Sample Collector',
};

function getStaffStatusConfig(status: StaffStatus): { label: string; bgClass: string; textClass: string; borderClass: string } {
  switch (status) {
    case 'ACTIVE':
      return { label: 'Active', bgClass: 'bg-emerald-50 dark:bg-emerald-950/40', textClass: 'text-emerald-700 dark:text-emerald-400', borderClass: 'border-emerald-200 dark:border-emerald-800' };
    case 'ON_LEAVE':
      return { label: 'On Leave', bgClass: 'bg-amber-50 dark:bg-amber-950/40', textClass: 'text-amber-700 dark:text-amber-400', borderClass: 'border-amber-200 dark:border-amber-800' };
    default:
      return { label: status, bgClass: 'bg-zinc-100 dark:bg-zinc-800', textClass: 'text-zinc-700 dark:text-zinc-300', borderClass: 'border-zinc-200 dark:border-zinc-700' };
  }
}

export const StaffPage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState<UserStaffProfile['role'] | 'ALL'>('ALL');

  const filteredStaff = useMemo(() => {
    const query = searchQuery.toLowerCase();
    return MOCK_STAFF.filter((s) => {
      const matchesSearch =
        !query ||
        s.fullName.toLowerCase().includes(query) ||
        s.licenseNumber.toLowerCase().includes(query);
      const matchesRole = roleFilter === 'ALL' || s.role === roleFilter;
      return matchesSearch && matchesRole;
    });
  }, [searchQuery, roleFilter]);

  const columns: Column<StaffMember>[] = [
    {
      key: 'fullName',
      header: 'Staff Member',
      sortable: true,
      accessor: (row) => row.fullName,
      cell: (row) => (
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-full bg-brand-100 dark:bg-brand-950/50 flex items-center justify-center font-semibold text-xs text-brand-700 dark:text-brand-300 flex-shrink-0">
            {row.fullName.charAt(0)}
          </div>
          <div>
            <span className="font-semibold text-xs text-zinc-900 dark:text-zinc-100 block">{row.fullName}</span>
            <span className="text-[10px] text-zinc-400 block">{row.phone}</span>
          </div>
        </div>
      ),
    },
    {
      key: 'role',
      header: 'Role',
      sortable: true,
      accessor: (row) => row.role,
      cell: (row) => <span className="text-xs text-zinc-700 dark:text-zinc-300">{ROLE_LABELS[row.role]}</span>,
    },
    {
      key: 'licenseNumber',
      header: 'License Number',
      cell: (row) => <code className="text-[10px] text-zinc-500 font-mono">{row.licenseNumber}</code>,
    },
    {
      key: 'status',
      header: 'Status',
      sortable: true,
      accessor: (row) => row.status,
      cell: (row) => {
        const config = getStaffStatusConfig(row.status);
        return (
          <span className={`inline-block px-2.5 py-1 text-[10px] font-semibold rounded border whitespace-nowrap ${config.bgClass} ${config.textClass} ${config.borderClass}`}>
            {config.label}
          </span>
        );
      },
    },
    {
      key: 'shift',
      header: 'Shift',
      cell: (row) => <span className="text-xs text-zinc-600 dark:text-zinc-400">{row.shift}</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 tracking-tight">Staff</h1>
          <p className="text-xs text-zinc-500">
            Laboratory staff assigned to this facility, license status, and current shift.
          </p>
        </div>
      </div>

      <Card padding="md">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Input
            placeholder="Search by name or license number..."
            leftIcon={<Search className="w-4 h-4" />}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <Select
            label=""
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value as UserStaffProfile['role'] | 'ALL')}
            options={[
              { label: 'All Roles', value: 'ALL' },
              { label: 'Senior Lab Technologist', value: 'SENIOR_LAB_TECHNOLOGIST' },
              { label: 'Lab Technician', value: 'LAB_TECHNICIAN' },
              { label: 'Pathologist', value: 'PATHOLOGIST' },
              { label: 'Sample Collector', value: 'SAMPLE_COLLECTOR' },
            ]}
          />
        </div>
      </Card>

      <DataTable
        data={filteredStaff}
        columns={columns}
        rowId={(row) => row.id}
        showSearch={false}
        onRowClick={() => toast.info('Staff detail view is not part of this demo build.')}
        emptyTitle="No staff match the current search filters."
        exportName="staff"
      />
    </div>
  );
};
