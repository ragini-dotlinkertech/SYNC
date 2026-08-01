export type CollectionType = 'WALK_IN' | 'HOME_COLLECTION' | 'MOBILE_CLINIC' | 'FACILITY_REFERRAL';

export type PriorityLevel = 'NORMAL' | 'URGENT' | 'CRITICAL' | 'STAT';

export type OrderStatus =
  | 'BOOKED'
  | 'SAMPLE_COLLECTED'
  | 'PROCESSING'
  | 'VALIDATION_PENDING'
  | 'RESULT_READY'
  | 'COMPLETED'
  | 'CANCELLED';

export type ResultFlag = 'NORMAL' | 'LOW' | 'HIGH' | 'CRITICAL_LOW' | 'CRITICAL_HIGH';

export interface TestParameter {
  id: string;
  testId: string;
  name: string;
  code: string;
  category: string;
  unit: string;
  referenceRange: {
    male: { min: number; max: number; text?: string };
    female: { min: number; max: number; text?: string };
    generalText?: string;
  };
  valueType: 'NUMERIC' | 'TEXT' | 'SELECT' | 'BOOLEAN';
  options?: string[];
  currentValue?: string | number;
  flag?: ResultFlag;
  comments?: string;
}

export interface DiagnosticTest {
  id: string;
  code: string;
  name: string;
  category: string;
  sampleType: string; // e.g. EDTA Whole Blood, Serum, Urine
  containerType: string; // e.g. Purple Top Tube, Gold Top SST
  parameters: TestParameter[];
  turnaroundTimeHours: number;
}

export interface LabPackage {
  id: string;
  code: string;
  name: string;
  description: string;
  tests: DiagnosticTest[];
}

export interface Patient {
  id: string;
  synkId: string; // e.g. GHA-8923-4021
  ghanaCardId: string; // e.g. GHA-726190281-4
  fullName: string;
  dob: string;
  age: number;
  gender: 'MALE' | 'FEMALE' | 'OTHER';
  phone: string;
  email: string;
  address: string;
  region: string; // e.g. Greater Accra, Ashanti, Western
  allergies: string[];
  medications: string[];
  existingConditions: string[];
  bloodGroup: string;
  emergencyContact: {
    name: string;
    relationship: string;
    phone: string;
  };
  previousLabCount: number;
}

export interface StatusTimelineEvent {
  status: OrderStatus;
  timestamp: string;
  updatedBy: string;
  role: string;
  note?: string;
}

export interface OrderDocument {
  id: string;
  fileName: string;
  fileSize: string;
  fileType: string;
  uploadedAt: string;
  uploadedBy: string;
  url: string;
}

export interface LabOrder {
  id: string; // e.g. ORD-2026-8942
  barcodeNumber: string; // e.g. BC-90238102
  patient: Patient;
  package: LabPackage;
  collectionType: CollectionType;
  priority: PriorityLevel;
  currentStatus: OrderStatus;
  appointmentTime: string;
  collectionDate: string;
  assignedStaff: {
    id: string;
    name: string;
    role: string;
    avatar?: string;
  };
  requestingFacility?: string;
  requestingDoctor?: string;
  clinicalNotes?: string;
  timeline: StatusTimelineEvent[];
  documents: OrderDocument[];
  results: OrderResultItem[];
  validationInfo?: {
    validatedBy: string;
    validatedAt: string;
    approvalStatus: 'APPROVED' | 'REJECTED' | 'NEEDS_RETEST';
    comments?: string;
    criticalAlertAcknowledged?: boolean;
  };
  criticalValueFlagged?: boolean;
}

export interface OrderResultItem {
  testId: string;
  testName: string;
  category: string;
  parameterId: string;
  parameterName: string;
  unit: string;
  value: string | number;
  flag: ResultFlag;
  referenceRangeText: string;
  comments?: string;
  enteredAt?: string;
  enteredBy?: string;
}

export interface UserStaffProfile {
  id: string;
  displayName: string;
  email: string;
  phone: string;
  role: 'SENIOR_LAB_TECHNOLOGIST' | 'LAB_TECHNICIAN' | 'PATHOLOGIST' | 'SAMPLE_COLLECTOR';
  licenseNumber: string; // e.g. AHPC/GHA/2024/0982
  facility: {
    id: string;
    name: string;
    code: string;
    location: string;
  };
  avatarUrl?: string;
  mfaEnabled: boolean;
  lastLogin: string;
}

export interface PortalNotification {
  id: string;
  title: string;
  message: string;
  type: 'CRITICAL_RESULT' | 'NEW_ASSIGNMENT' | 'VALIDATION_REQUEST' | 'STAT_ORDER' | 'SYSTEM';
  timestamp: string;
  read: boolean;
  orderId?: string;
}

export interface OperationalMetrics {
  todaysAssignedOrders: number;
  pendingSampleCollection: number;
  samplesProcessing: number;
  resultsReady: number;
  criticalCases: number;
  avgTurnaroundMinutes: number;
  pendingUploads: number;
  completedToday: number;
}

export type SampleStatus = 'PENDING_COLLECTION' | 'COLLECTED' | 'IN_TRANSIT' | 'RECEIVED_AT_LAB';

export interface TodaysSample {
  id: string;
  sampleId: string;
  patientName: string;
  memberId: string;
  testOrPackage: string;
  collectionTime: string;
  status: SampleStatus;
  collectionType: CollectionType;
}

export interface ScheduleEntry {
  id: string;
  timeSlot: string;
  centre: string;
  city: string;
  assignedStaff: string;
  patientCount: number;
  notes?: string;
}

export interface PatientRecord {
  id: string;
  fullName: string;
  memberId: string;
  lastVisitDate: string;
  testsOnFile: number;
  phone: string;
  email: string;
  region: string;
}

export type StaffStatus = 'ACTIVE' | 'ON_LEAVE';

export interface StaffMember {
  id: string;
  fullName: string;
  role: UserStaffProfile['role'];
  licenseNumber: string;
  status: StaffStatus;
  shift: string;
  phone: string;
}
