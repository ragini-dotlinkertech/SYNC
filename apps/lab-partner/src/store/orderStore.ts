import { create } from 'zustand';
import { LabOrder, OrderStatus, OrderResultItem, OrderDocument } from '../types';
import { MOCK_ORDERS } from '../constants/mockData';

interface OrderState {
  orders: LabOrder[];
  selectedOrderId: string | null;
  searchQuery: string;
  statusFilter: OrderStatus | 'ALL';
  priorityFilter: string;
  collectionTypeFilter: string;
  sortBy: 'appointmentTime' | 'priority' | 'patientName' | 'status';
  sortOrder: 'asc' | 'desc';
  
  // Actions
  setOrders: (orders: LabOrder[]) => void;
  selectOrder: (id: string | null) => void;
  setSearchQuery: (query: string) => void;
  setStatusFilter: (status: OrderStatus | 'ALL') => void;
  setPriorityFilter: (priority: string) => void;
  setCollectionTypeFilter: (type: string) => void;
  setSorting: (field: 'appointmentTime' | 'priority' | 'patientName' | 'status', order?: 'asc' | 'desc') => void;
  
  // Workflow mutations
  updateOrderStatus: (orderId: string, newStatus: OrderStatus, note?: string) => void;
  saveOrderResults: (orderId: string, results: OrderResultItem[], markCritical?: boolean) => void;
  validateOrderResults: (orderId: string, validatorName: string, comments?: string) => void;
  addOrderDocument: (orderId: string, doc: OrderDocument) => void;
  bulkUpdateStatus: (orderIds: string[], newStatus: OrderStatus) => void;
}

export const useOrderStore = create<OrderState>((set, get) => ({
  orders: MOCK_ORDERS,
  selectedOrderId: 'ORD-2026-9101',
  searchQuery: '',
  statusFilter: 'ALL',
  priorityFilter: 'ALL',
  collectionTypeFilter: 'ALL',
  sortBy: 'appointmentTime',
  sortOrder: 'asc',

  setOrders: (orders) => set({ orders }),
  selectOrder: (id) => set({ selectedOrderId: id }),
  setSearchQuery: (searchQuery) => set({ searchQuery }),
  setStatusFilter: (statusFilter) => set({ statusFilter }),
  setPriorityFilter: (priorityFilter) => set({ priorityFilter }),
  setCollectionTypeFilter: (collectionTypeFilter) => set({ collectionTypeFilter }),
  setSorting: (field, order) => {
    const currentSort = get().sortBy;
    const currentOrder = get().sortOrder;
    if (field === currentSort && !order) {
      set({ sortOrder: currentOrder === 'asc' ? 'desc' : 'asc' });
    } else {
      set({ sortBy: field, sortOrder: order || 'asc' });
    }
  },

  updateOrderStatus: (orderId, newStatus, note) => {
    set((state) => ({
      orders: state.orders.map((ord) => {
        if (ord.id !== orderId) return ord;
        const newTimelineEvent = {
          status: newStatus,
          timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16),
          updatedBy: 'Emanuel Osei-Bonsu',
          role: 'Senior Technologist',
          note,
        };
        return {
          ...ord,
          currentStatus: newStatus,
          timeline: [newTimelineEvent, ...ord.timeline],
        };
      }),
    }));
  },

  saveOrderResults: (orderId, results, markCritical) => {
    set((state) => ({
      orders: state.orders.map((ord) => {
        if (ord.id !== orderId) return ord;
        return {
          ...ord,
          results,
          criticalValueFlagged: markCritical ?? ord.criticalValueFlagged,
          currentStatus: ord.currentStatus === 'PROCESSING' ? 'VALIDATION_PENDING' : ord.currentStatus,
        };
      }),
    }));
  },

  validateOrderResults: (orderId, validatorName, comments) => {
    set((state) => ({
      orders: state.orders.map((ord) => {
        if (ord.id !== orderId) return ord;
        const now = new Date().toISOString().replace('T', ' ').substring(0, 16);
        return {
          ...ord,
          currentStatus: 'RESULT_READY',
          validationInfo: {
            validatedBy: validatorName,
            validatedAt: now,
            approvalStatus: 'APPROVED',
            comments,
          },
          timeline: [
            {
              status: 'RESULT_READY',
              timestamp: now,
              updatedBy: validatorName,
              role: 'Senior Technologist',
              note: 'Report validated & signed off for release to Synk Health Passport.',
            },
            ...ord.timeline,
          ],
        };
      }),
    }));
  },

  addOrderDocument: (orderId, doc) => {
    set((state) => ({
      orders: state.orders.map((ord) => {
        if (ord.id !== orderId) return ord;
        return {
          ...ord,
          documents: [doc, ...ord.documents],
        };
      }),
    }));
  },

  bulkUpdateStatus: (orderIds, newStatus) => {
    set((state) => ({
      orders: state.orders.map((ord) => {
        if (!orderIds.includes(ord.id)) return ord;
        return {
          ...ord,
          currentStatus: newStatus,
          timeline: [
            {
              status: newStatus,
              timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16),
              updatedBy: 'Emanuel Osei-Bonsu (Bulk Action)',
              role: 'Senior Technologist',
            },
            ...ord.timeline,
          ],
        };
      }),
    }));
  },
}));
