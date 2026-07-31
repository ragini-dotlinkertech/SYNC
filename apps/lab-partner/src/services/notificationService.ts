import { MOCK_NOTIFICATIONS } from '../constants/mockData';

export const notificationService = {
  async fetchNotifications() {
    await new Promise((res) => setTimeout(res, 80));
    return MOCK_NOTIFICATIONS;
  },

  async markAsRead(id: string) {
    await new Promise((res) => setTimeout(res, 50));
    return true;
  },
};
