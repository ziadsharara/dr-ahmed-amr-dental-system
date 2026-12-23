export type Lang = 'ar' | 'en';

export type AppView = 'showcase' | 'demo';

export type DemoTab =
  | 'dashboard'
  | 'appointments'
  | 'patients'
  | 'labs'
  | 'inventory'
  | 'finance';

export type ToothCondition =
  | 'healthy'
  | 'caries'
  | 'filling'
  | 'root_canal'
  | 'crown'
  | 'implant'
  | 'missing';

export interface ToothRecord {
  toothNumber: number; // FDI notation (11-18, 21-28, 31-38, 41-48)
  condition: ToothCondition;
  notes?: string;
}

export interface TreatmentItem {
  id: string;
  toothNumber?: number;
  procedureAr: string;
  procedureEn: string;
  doctorId: string;
  price: number;
  labCost: number;
  status: 'planned' | 'in_progress' | 'completed';
  date: string;
  notes?: string;
}

export interface PaymentRecord {
  id: string;
  amount: number;
  method: 'cash' | 'instapay' | 'card';
  date: string;
  noteAr: string;
  noteEn: string;
}

export interface XRayItem {
  id: string;
  titleAr: string;
  titleEn: string;
  type: 'OPG' | 'Periapical' | 'Clinical';
  date: string;
  toothRef?: string;
}

export interface Patient {
  id: string;
  code: string;
  nameAr: string;
  nameEn: string;
  phone: string;
  age: number;
  gender: 'male' | 'female';
  medicalAlerts: { ar: string; en: string; severity: 'high' | 'medium' }[];
  teeth: Record<number, ToothRecord>;
  treatments: TreatmentItem[];
  payments: PaymentRecord[];
  xrays: XRayItem[];
  nextVisit?: string;
}

export type AppointmentStatus = 'booked' | 'arrived' | 'in_chair' | 'completed';

export interface Appointment {
  id: string;
  patientId: string;
  doctorId: string;
  chair: string;
  time: string;
  date: string;
  typeAr: string;
  typeEn: string;
  status: AppointmentStatus;
}

export interface Doctor {
  id: string;
  nameAr: string;
  nameEn: string;
  specialtyAr: string;
  specialtyEn: string;
  commissionRate: number; // e.g., 40 means 40%
  color: string;
}

export type LabStatus = 'sent' | 'try_in' | 'ready' | 'delivered';

export interface LabOrder {
  id: string;
  patientId: string;
  labNameAr: string;
  labNameEn: string;
  workTypeAr: string;
  workTypeEn: string;
  toothNumber: number;
  shade: string;
  cost: number;
  paid: number;
  sentDate: string;
  dueDate: string;
  status: LabStatus;
}

export interface InventoryItem {
  id: string;
  nameAr: string;
  nameEn: string;
  categoryAr: string;
  categoryEn: string;
  unitAr: string;
  unitEn: string;
  quantity: number;
  minStock: number;
  unitCost: number;
  expiryDate: string;
  supplierAr: string;
  supplierEn: string;
}

export interface ExpenseRecord {
  id: string;
  titleAr: string;
  titleEn: string;
  amount: number;
  categoryAr: string;
  categoryEn: string;
  date: string;
}
