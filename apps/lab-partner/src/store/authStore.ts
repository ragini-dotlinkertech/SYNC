import { createAuthStore } from '@sync-platform/auth';
import { UserStaffProfile } from '../types';
import { CURRENT_STAFF_USER } from '../constants/mockData';

export const useAuthStore = createAuthStore<UserStaffProfile>(CURRENT_STAFF_USER);
