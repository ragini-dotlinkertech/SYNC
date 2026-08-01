import React, { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { DataTable, type Column } from '@sync-platform/ui';
import { LabeledInput as Input } from '@sync-platform/ui';
import { LabeledSelect as Select } from '@sync-platform/ui';
import { SimpleCard as Card } from '@sync-platform/ui';
import { toast } from 'sonner';
import { MOCK_TODAYS_SAMPLES } from '../../constants/mockData';
import { TodaysSample, SampleStatus } from '../../types';

function getSampleStatusConfig(status: SampleStatus): { label: string; bgClass: string; textClass: string; borderClass: string } {
  switch (status) {
    case 'PENDING_COLLECTION':
      return { label: 'Pending Collection', bgClass: 'bg-zinc-100 dark:bg-zinc-800', textClass: 'text-zinc-700 dark:text-zinc-300', borderClass: 'border-zinc-200 dark:border-zinc-700' };
    case 'COLLECTED':
      return { label: 'Collected', bgClass: 'bg-blue-50 dark:bg-blue-950/40', textClass: 'text-blue-700 dark:text-blue-400', borderClass: 'border-blue-200 dark:border-blue-800' };
    case 'IN_TRANSIT':
      return { label: 'In Transit', bgClass: 'bg-amber-50 dark:bg-amber-950/40', textClass: 'text-amber-700 dark:text-amber-400', borderClass: 'border-amber-200 dark:border-amber-800' };
    case 'RECEIVED_AT_LAB':
      return { label: 'Received at Lab', bgClass: 'bg-emerald-50 dark:bg-emerald-950/40', textClass: 'text-emerald-700 dark:text-emerald-400', borderClass: 'border-emerald-200 dark:border-emerald-800' };
    default:
      return { label: status, bgClass: 'bg-zinc-100 dark:bg-zinc-800', textClass: 'text-zinc-700 dark:text-zinc-300', borderClass: 'border-zinc-200 dark:border-zinc-700' };
  }
}

export const TodaysSamplesPage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<SampleStatus | 'ALL'>('ALL');

  const filteredSamples = useMemo(() => {
    return MOCK_TODAYS_SAMPLES.filter((s) => {
      const query = searchQuery.toLowerCase();
      const matchesSearch =
        !query ||
        s.patientName.toLowerCase().includes(query) ||
        s.sampleId.toLowerCase().includes(query) ||
        s.memberId.toLowerCase().includes(query) ||
        s.testOrPackage.toLowerCase().includes(query);
      const matchesStatus = statusFilter === 'ALL' || s.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [searchQuery, statusFilter]);

  const counts = useMemo(() => {
    return {
      pending: MOCK_TODAYS_SAMPLES.filter((s) => s.status === 'PENDING_COLLECTION').length,
      collected: MOCK_TODAYS_SAMPLES.filter((s) => s.status === 'COLLECTED').length,
      transit: MOCK_TODAYS_SAMPLES.filter((s) => s.status === 'IN_TRANSIT').length,
      received: MOCK_TODAYS_SAMPLES.filter((s) => s.status === 'RECEIVED_AT_LAB').length,
    };
  }, []);

  const columns: Column<TodaysSample>[] = [
    {
      key: 'sampleId',
      header: 'Sample ID',
      sortable: true,
      accessor: (row) => row.sampleId,
      cell: (row) => <code className="text-[10px] text-zinc-500 font-mono block">{row.sampleId}</code>,
    },
    {
      key: 'patient',
      header: 'Patient / Member',
      sortable: true,
      accessor: (row) => row.patientName,
      cell: (row) => (
        <div>
          <span className="font-semibold text-xs text-zinc-900 dark:text-zinc-100 block">{row.patientName}</span>
          <span className="text-[10px] text-zinc-400 block">ID: {row.memberId}</span>
        </div>
      ),
    },
    {
      key: 'test',
      header: 'Test / Package',
      cell: (row) => <span className="text-xs text-teal-700 dark:text-teal-400 font-medium">{row.testOrPackage}</span>,
    },
    {
      key: 'collectionTime',
      header: 'Collection Time',
      sortable: true,
      accessor: (row) => row.collectionTime,
      cell: (row) => (
        <div className="text-xs">
          <span className="font-medium text-zinc-800 dark:text-zinc-200 block">{row.collectionTime}</span>
          <span className="text-[10px] text-zinc-400">{row.collectionType.replace('_', ' ')}</span>
        </div>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      sortable: true,
      accessor: (row) => row.status,
      cell: (row) => {
        const config = getSampleStatusConfig(row.status);
        return (
          <span className={`inline-block px-2.5 py-1 text-[10px] font-semibold rounded border whitespace-nowrap ${config.bgClass} ${config.textClass} ${config.borderClass}`}>
            {config.label}
          </span>
        );
      },
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 tracking-tight">Today's Samples</h1>
          <p className="text-xs text-zinc-500">
            Samples due for collection or processing today across all assigned collection points.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <Card padding="sm">
          <p className="text-[10px] uppercase tracking-wide text-zinc-400 font-semibold">Pending Collection</p>
          <p className="text-xl font-bold text-zinc-900 dark:text-zinc-100 mt-0.5">{counts.pending}</p>
        </Card>
        <Card padding="sm">
          <p className="text-[10px] uppercase tracking-wide text-zinc-400 font-semibold">Collected</p>
          <p className="text-xl font-bold text-zinc-900 dark:text-zinc-100 mt-0.5">{counts.collected}</p>
        </Card>
        <Card padding="sm">
          <p className="text-[10px] uppercase tracking-wide text-zinc-400 font-semibold">In Transit</p>
          <p className="text-xl font-bold text-zinc-900 dark:text-zinc-100 mt-0.5">{counts.transit}</p>
        </Card>
        <Card padding="sm">
          <p className="text-[10px] uppercase tracking-wide text-zinc-400 font-semibold">Received at Lab</p>
          <p className="text-xl font-bold text-zinc-900 dark:text-zinc-100 mt-0.5">{counts.received}</p>
        </Card>
      </div>

      <Card padding="md">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Input
            placeholder="Search by patient, sample ID, member ID..."
            leftIcon={<Search className="w-4 h-4" />}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <Select
            label=""
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as SampleStatus | 'ALL')}
            options={[
              { label: 'All Statuses', value: 'ALL' },
              { label: 'Pending Collection', value: 'PENDING_COLLECTION' },
              { label: 'Collected', value: 'COLLECTED' },
              { label: 'In Transit', value: 'IN_TRANSIT' },
              { label: 'Received at Lab', value: 'RECEIVED_AT_LAB' },
            ]}
          />
        </div>
      </Card>

      <DataTable
        data={filteredSamples}
        columns={columns}
        rowId={(row) => row.id}
        showSearch={false}
        onRowClick={() => toast.info('Sample tracking detail is not part of this demo build.')}
        emptyTitle="No samples due today match the current filters."
        exportName="todays-samples"
      />
    </div>
  );
};
