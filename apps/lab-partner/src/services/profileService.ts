import { CURRENT_STAFF_USER } from '../constants/mockData';
import { UserStaffProfile } from '../types';

export const profileService = {
  async getProfile(): Promise<UserStaffProfile> {
    await new Promise((res) => setTimeout(res, 80));
    return CURRENT_STAFF_USER;
  },

  async updateProfile(data: Partial<UserStaffProfile>): Promise<UserStaffProfile> {
    await new Promise((res) => setTimeout(res, 150));
    return { ...CURRENT_STAFF_USER, ...data };
  },
};
