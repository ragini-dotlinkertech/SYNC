import { LabOrder, OrderStatus } from '../types';
import { MOCK_ORDERS, MOCK_METRICS } from '../constants/mockData';

export const orderService = {
  async getAssignedOrders(): Promise<LabOrder[]> {
    // Simulated API call delay for future NestJS integration
    await new Promise((res) => setTimeout(res, 120));
    return MOCK_ORDERS;
  },

  async getOrderById(id: string): Promise<LabOrder | undefined> {
    await new Promise((res) => setTimeout(res, 80));
    return MOCK_ORDERS.find((o) => o.id === id);
  },

  async updateOrderStatus(id: string, status: OrderStatus, note?: string): Promise<boolean> {
    await new Promise((res) => setTimeout(res, 150));
    console.log(`[orderService] Updated order ${id} to ${status}. Note: ${note}`);
    return true;
  },

  async getOperationalMetrics() {
    await new Promise((res) => setTimeout(res, 100));
    return MOCK_METRICS;
  },
};
