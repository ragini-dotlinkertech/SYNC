import { createAuthStore } from '@sync-platform/auth';
import { UserStaffProfile } from '../types';
import { CURRENT_STAFF_USER, LAB_PARTNER_DEMO_CREDENTIALS } from '../constants/mockData';

export const useAuthStore = createAuthStore<UserStaffProfile>({
  demoAccount: {
    user: CURRENT_STAFF_USER,
    email: LAB_PARTNER_DEMO_CREDENTIALS.email,
    password: LAB_PARTNER_DEMO_CREDENTIALS.password,
    otp: LAB_PARTNER_DEMO_CREDENTIALS.otp,
    extraFields: { facilityCode: LAB_PARTNER_DEMO_CREDENTIALS.facilityCode },
  },
  storageKey: 'sync-lab:session',
});
