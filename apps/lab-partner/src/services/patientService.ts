import { Patient } from '../types';
import { MOCK_ORDERS } from '../constants/mockData';

export const patientService = {
  async getPatientById(id: string): Promise<Patient | undefined> {
    await new Promise((res) => setTimeout(res, 100));
    const found = MOCK_ORDERS.find((o) => o.patient.id === id || o.patient.synkId === id);
    return found?.patient;
  },

  async getPatientOrderHistory(synkId: string) {
    await new Promise((res) => setTimeout(res, 120));
    return MOCK_ORDERS.filter((o) => o.patient.synkId === synkId);
  },
};
