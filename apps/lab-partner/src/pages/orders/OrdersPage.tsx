import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Filter, RefreshCw, CheckCircle2, QrCode, FileText, ChevronRight } from 'lucide-react';
import { DataTable, type Column } from '@sync-platform/ui';
import { LabeledInput as Input } from '@sync-platform/ui';
import { LabeledSelect as Select } from '@sync-platform/ui';
import { Button } from '@sync-platform/ui';
import { Badge } from '@sync-platform/ui';
import { SimpleCard as Card } from '@sync-platform/ui';
import { hasAccess } from '@sync-platform/permissions';
import { useOrderStore } from '../../store/orderStore';
import { useAuthStore } from '../../store/authStore';
import { LabOrder, OrderStatus, UserStaffProfile } from '../../types';
import { getStatusBadgeConfig, getPriorityBadgeConfig } from '../../utils';
import { toast } from 'sonner';

const BULK_UPDATE_ROLES: UserStaffProfile['role'][] = ['SENIOR_LAB_TECHNOLOGIST', 'PATHOLOGIST'];

export const OrdersPage: React.FC = () => {
  const navigate = useNavigate();
  const {
    orders,
    searchQuery,
    setSearchQuery,
    statusFilter,
    setStatusFilter,
    priorityFilter,
    setPriorityFilter,
    collectionTypeFilter,
    setCollectionTypeFilter,
    bulkUpdateStatus,
  } = useOrderStore();
  const { user } = useAuthStore();
  const canBulkUpdate = hasAccess(user?.role, BULK_UPDATE_ROLES);

  const [selectedKeys, setSelectedKeys] = useState<string[]>([]);
  const [bulkStatus, setBulkStatus] = useState<OrderStatus>('PROCESSING');

  // Filtering Logic
  const filteredOrders = useMemo(() => {
    return orders.filter((ord) => {
      // Search
      const query = searchQuery.toLowerCase();
      const matchesSearch =
        !query ||
        ord.id.toLowerCase().includes(query) ||
        ord.barcodeNumber.toLowerCase().includes(query) ||
        ord.patient.fullName.toLowerCase().includes(query) ||
        ord.patient.synkId.toLowerCase().includes(query) ||
        ord.package.name.toLowerCase().includes(query);

      // Status
      const matchesStatus = statusFilter === 'ALL' || ord.currentStatus === statusFilter;

      // Priority
      const matchesPriority = priorityFilter === 'ALL' || ord.priority === priorityFilter;

      // Collection Type
      const matchesCollection = collectionTypeFilter === 'ALL' || ord.collectionType === collectionTypeFilter;

      return matchesSearch && matchesStatus && matchesPriority && matchesCollection;
    });
  }, [orders, searchQuery, statusFilter, priorityFilter, collectionTypeFilter]);

  const handleBulkSubmit = () => {
    if (selectedKeys.length === 0) return;
    if (!canBulkUpdate) {
      toast.error('Your role is not permitted to apply bulk workflow updates.');
      return;
    }
    bulkUpdateStatus(selectedKeys, bulkStatus);
    toast.success(`Updated ${selectedKeys.length} orders to ${bulkStatus}`);
    setSelectedKeys([]);
  };

  const columns: Column<LabOrder>[] = [
    {
      key: 'id',
      header: 'Order & Barcode',
      sortable: true,
      accessor: (row) => row.id,
      cell: (row) => (
        <div className="space-y-0.5">
          <div className="font-bold text-xs text-zinc-900 dark:text-zinc-100 flex items-center gap-1.5">
            <span>{row.id}</span>
            {row.criticalValueFlagged && <span className="w-2 h-2 rounded-full bg-rose-600 animate-ping" />}
          </div>
          <code className="text-[10px] text-zinc-500 font-mono block">{row.barcodeNumber}</code>
        </div>
      ),
    },
    {
      key: 'patient',
      header: 'Patient Info',
      sortable: true,
      accessor: (row) => row.patient.fullName,
      cell: (row) => (
        <div>
          <span className="font-semibold text-xs text-zinc-900 dark:text-zinc-100 block">{row.patient.fullName}</span>
          <span className="text-[10px] text-zinc-400 block">
            {row.patient.gender}, {row.patient.age}y • ID: {row.patient.synkId}
          </span>
        </div>
      ),
    },
    {
      key: 'package',
      header: 'Lab Package',
      cell: (row) => (
        <div>
          <span className="font-medium text-xs text-teal-700 dark:text-teal-400 block">{row.package.name}</span>
          <span className="text-[10px] text-zinc-400 block">{row.package.tests.length} tests included</span>
        </div>
      ),
    },
    {
      key: 'collectionType',
      header: 'Collection & Time',
      cell: (row) => (
        <div className="text-xs">
          <span className="font-medium text-zinc-800 dark:text-zinc-200 block">{row.collectionType.replace('_', ' ')}</span>
          <span className="text-[10px] text-zinc-400">{row.appointmentTime}</span>
        </div>
      ),
    },
    {
      key: 'priority',
      header: 'Priority',
      sortable: true,
      accessor: (row) => row.priority,
      cell: (row) => {
        const config = getPriorityBadgeConfig(row.priority);
        return <span className={`px-2 py-0.5 text-[10px] rounded whitespace-nowrap ${config.bgClass} ${config.textClass}`}>{config.label}</span>;
      },
    },
    {
      key: 'status',
      header: 'Current Status',
      sortable: true,
      accessor: (row) => row.currentStatus,
      cell: (row) => {
        const config = getStatusBadgeConfig(row.currentStatus);
        return (
          <span className={`inline-block px-2.5 py-1 text-[10px] font-semibold rounded border whitespace-nowrap ${config.bgClass} ${config.textClass} ${config.borderClass}`}>
            {config.label}
          </span>
        );
      },
    },
    {
      key: 'action',
      header: 'Action',
      align: 'right',
      cell: (row) => (
        <Button
          variant="outline"
          size="sm"
          rightIcon={<ChevronRight className="w-3.5 h-3.5" />}
          onClick={(e) => {
            e.stopPropagation();
            navigate(`/order/${row.id}`);
          }}
        >
          View
        </Button>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      {/* Page Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 tracking-tight">Assigned Orders Queue</h1>
          <p className="text-xs text-zinc-500">
            Manage incoming diagnostic orders, filter by status, process samples, and batch-update workflows.
          </p>
        </div>
        <Button
          variant="outline"
          size="sm"
          leftIcon={<QrCode className="w-4 h-4" />}
          onClick={() => toast.info('Barcode scanner active. Point camera at tube barcode.')}
        >
          Scan Barcode Tube
        </Button>
      </div>

      {/* Filter Controls Card */}
      <Card padding="md">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <Input
            placeholder="Search by ID, Barcode, Patient..."
            leftIcon={<Search className="w-4 h-4" />}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />

          <Select
            label=""
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as OrderStatus | 'ALL')}
            options={[
              { label: 'All Statuses', value: 'ALL' },
              { label: 'Booked', value: 'BOOKED' },
              { label: 'Sample Collected', value: 'SAMPLE_COLLECTED' },
              { label: 'Processing', value: 'PROCESSING' },
              { label: 'Validation Pending', value: 'VALIDATION_PENDING' },
              { label: 'Result Ready', value: 'RESULT_READY' },
              { label: 'Completed', value: 'COMPLETED' },
              { label: 'Cancelled', value: 'CANCELLED' },
            ]}
          />

          <Select
            label=""
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value)}
            options={[
              { label: 'All Priorities', value: 'ALL' },
              { label: 'STAT', value: 'STAT' },
              { label: 'Critical', value: 'CRITICAL' },
              { label: 'Urgent', value: 'URGENT' },
              { label: 'Normal', value: 'NORMAL' },
            ]}
          />

          <Select
            label=""
            value={collectionTypeFilter}
            onChange={(e) => setCollectionTypeFilter(e.target.value)}
            options={[
              { label: 'All Collection Types', value: 'ALL' },
              { label: 'Home Collection', value: 'HOME_COLLECTION' },
              { label: 'Walk-in Center', value: 'WALK_IN' },
              { label: 'Facility Referral', value: 'FACILITY_REFERRAL' },
            ]}
          />
        </div>
      </Card>

      {/* Bulk Action Bar if items selected */}
      {selectedKeys.length > 0 && (
        <div className="p-3 bg-teal-50 dark:bg-teal-950/40 border border-teal-200 dark:border-teal-800 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3 animate-in fade-in duration-200">
          <span className="text-xs font-bold text-teal-900 dark:text-teal-200">
            {selectedKeys.length} orders selected for bulk workflow update
          </span>
          {canBulkUpdate ? (
            <div className="flex items-center gap-2">
              <Select
                options={[
                  { label: 'Mark as Processing', value: 'PROCESSING' },
                  { label: 'Mark as Validation Pending', value: 'VALIDATION_PENDING' },
                  { label: 'Mark as Completed', value: 'COMPLETED' },
                ]}
                value={bulkStatus}
                onChange={(e) => setBulkStatus(e.target.value as OrderStatus)}
              />
              <Button variant="success" size="sm" onClick={handleBulkSubmit}>
                Apply Bulk Update
              </Button>
            </div>
          ) : (
            <span className="text-[10px] text-teal-700/70 dark:text-teal-400/70">
              Bulk workflow updates require Senior Lab Technologist or Pathologist access.
            </span>
          )}
        </div>
      )}

      {/* Orders DataTable */}
      <DataTable
        data={filteredOrders}
        columns={columns}
        rowId={(row) => row.id}
        selectable
        showSearch={false}
        selectedKeys={selectedKeys}
        onSelectionChange={setSelectedKeys}
        onRowClick={(row) => navigate(`/order/${row.id}`)}
        emptyTitle="No diagnostic orders match the current search filters."
        exportName="orders"
      />
    </div>
  );
};
