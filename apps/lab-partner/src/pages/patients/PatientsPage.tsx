import React, { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { DataTable, type Column } from '@sync-platform/ui';
import { LabeledInput as Input } from '@sync-platform/ui';
import { SimpleCard as Card } from '@sync-platform/ui';
import { toast } from 'sonner';
import { MOCK_PATIENTS } from '../../constants/mockData';
import { PatientRecord } from '../../types';
import { formatDate } from '../../utils';

export const PatientsPage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredPatients = useMemo(() => {
    const query = searchQuery.toLowerCase();
    if (!query) return MOCK_PATIENTS;
    return MOCK_PATIENTS.filter(
      (p) =>
        p.fullName.toLowerCase().includes(query) ||
        p.memberId.toLowerCase().includes(query) ||
        p.phone.toLowerCase().includes(query) ||
        p.email.toLowerCase().includes(query),
    );
  }, [searchQuery]);

  const columns: Column<PatientRecord>[] = [
    {
      key: 'fullName',
      header: 'Patient Name',
      sortable: true,
      accessor: (row) => row.fullName,
      cell: (row) => (
        <div>
          <span className="font-semibold text-xs text-zinc-900 dark:text-zinc-100 block">{row.fullName}</span>
          <span className="text-[10px] text-zinc-400 block">{row.region}</span>
        </div>
      ),
    },
    {
      key: 'memberId',
      header: 'Member ID',
      sortable: true,
      accessor: (row) => row.memberId,
      cell: (row) => <code className="text-[10px] text-zinc-500 font-mono">{row.memberId}</code>,
    },
    {
      key: 'lastVisit',
      header: 'Last Visit',
      sortable: true,
      accessor: (row) => row.lastVisitDate,
      cell: (row) => <span className="text-xs text-zinc-700 dark:text-zinc-300">{formatDate(row.lastVisitDate)}</span>,
    },
    {
      key: 'testsOnFile',
      header: 'Tests on File',
      sortable: true,
      accessor: (row) => row.testsOnFile,
      cell: (row) => (
        <span className="px-2 py-0.5 text-[10px] font-semibold rounded bg-teal-50 dark:bg-teal-950/40 text-teal-700 dark:text-teal-400">
          {row.testsOnFile} tests
        </span>
      ),
    },
    {
      key: 'contact',
      header: 'Contact',
      cell: (row) => (
        <div className="text-xs">
          <span className="block text-zinc-800 dark:text-zinc-200">{row.phone}</span>
          <span className="block text-[10px] text-zinc-400">{row.email}</span>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 tracking-tight">Patients</h1>
          <p className="text-xs text-zinc-500">
            Patients this facility has served, with visit history and tests on file.
          </p>
        </div>
      </div>

      <Card padding="md">
        <Input
          placeholder="Search by name, member ID, phone, or email..."
          leftIcon={<Search className="w-4 h-4" />}
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </Card>

      <DataTable
        data={filteredPatients}
        columns={columns}
        rowId={(row) => row.id}
        showSearch={false}
        onRowClick={() => toast.info('Patient detail view is not part of this demo build.')}
        emptyTitle="No patients match the current search."
        exportName="patients"
      />
    </div>
  );
};
