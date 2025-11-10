export interface Patient {
  id: string;
  name: string;
  phone: string;
  disease: string;
  medications: string[];
  lastContact: string;
  assignedDoctor: string;
  status: 'active' | 'inactive';
  language: 'english' | 'swahili';
}

export interface Message {
  id: string;
  patientId: string;
  sender: 'patient' | 'doctor' | 'system';
  content: string;
  timestamp: string;
  read: boolean;
  urgent: boolean;
}

export interface RefillRequest {
  id: string;
  patientId: string;
  medication: string;
  requestDate: string;
  status: 'pending' | 'approved' | 'declined';
  notes?: string;
}

export interface Appointment {
  id: string;
  patientId: string;
  doctorId: string;
  date: string;
  time: string;
  type: 'checkup' | 'followup' | 'emergency';
  status: 'scheduled' | 'confirmed' | 'cancelled' | 'completed';
  notes?: string;
}

export interface HealthTip {
  id: string;
  title: string;
  content: string;
  language: 'english' | 'swahili' | 'both';
  diseaseGroup: string[];
  scheduledDate: string;
  status: 'draft' | 'scheduled' | 'sent';
}

export interface AuditLog {
  id: string;
  userId: string;
  userName: string;
  action: string;
  details: string;
  timestamp: string;
}

export const MOCK_PATIENTS: Patient[] = [
  {
    id: 'p1',
    name: 'John Mwangi',
    phone: '+254712345678',
    disease: 'Diabetes Type 2',
    medications: ['Metformin 500mg', 'Glipizide 5mg'],
    lastContact: '2025-01-15T10:30:00',
    assignedDoctor: '1',
    status: 'active',
    language: 'english',
  },
  {
    id: 'p2',
    name: 'Esther Wanjiru',
    phone: '+254723456789',
    disease: 'Hypertension',
    medications: ['Amlodipine 5mg', 'Losartan 50mg'],
    lastContact: '2025-01-14T14:20:00',
    assignedDoctor: '2',
    status: 'active',
    language: 'swahili',
  },
  {
    id: 'p3',
    name: 'Peter Ochieng',
    phone: '+254734567890',
    disease: 'Asthma',
    medications: ['Salbutamol Inhaler', 'Fluticasone'],
    lastContact: '2025-01-15T09:15:00',
    assignedDoctor: '1',
    status: 'active',
    language: 'english',
  },
  {
    id: 'p4',
    name: 'Jane Naliaka',
    phone: '+254745678901',
    disease: 'HIV',
    medications: ['Tenofovir/Lamivudine/Efavirenz'],
    lastContact: '2025-01-13T16:45:00',
    assignedDoctor: '3',
    status: 'active',
    language: 'swahili',
  },
  {
    id: 'p5',
    name: 'Mercy Kioko',
    phone: '+254756789012',
    disease: 'Epilepsy',
    medications: ['Carbamazepine 200mg'],
    lastContact: '2025-01-15T11:00:00',
    assignedDoctor: '2',
    status: 'active',
    language: 'english',
  },
];

export const MOCK_MESSAGES: Message[] = [
  {
    id: 'm1',
    patientId: 'p1',
    sender: 'patient',
    content: 'Doctor, I forgot to take my morning dose. Should I take it now or wait for evening?',
    timestamp: '2025-01-15T10:30:00',
    read: false,
    urgent: true,
  },
  {
    id: 'm2',
    patientId: 'p1',
    sender: 'system',
    content: 'Reminder: Time for your evening medication - Metformin 500mg',
    timestamp: '2025-01-14T18:00:00',
    read: true,
    urgent: false,
  },
  {
    id: 'm3',
    patientId: 'p2',
    sender: 'patient',
    content: 'Habari daktari, I have been feeling dizzy since yesterday. Is this normal?',
    timestamp: '2025-01-14T14:20:00',
    read: false,
    urgent: true,
  },
  {
    id: 'm4',
    patientId: 'p3',
    sender: 'patient',
    content: 'My inhaler is almost finished. Can I get a refill prescription?',
    timestamp: '2025-01-15T09:15:00',
    read: false,
    urgent: false,
  },
  {
    id: 'm5',
    patientId: 'p3',
    sender: 'doctor',
    content: 'Yes, I will send a prescription to the pharmacy. Pick it up tomorrow.',
    timestamp: '2025-01-15T09:30:00',
    read: true,
    urgent: false,
  },
  {
    id: 'm6',
    patientId: 'p5',
    sender: 'patient',
    content: 'I need to reschedule my appointment next week. Are you available on Friday?',
    timestamp: '2025-01-15T11:00:00',
    read: false,
    urgent: false,
  },
];

export const MOCK_REFILLS: RefillRequest[] = [
  {
    id: 'r1',
    patientId: 'p3',
    medication: 'Salbutamol Inhaler',
    requestDate: '2025-01-15T09:15:00',
    status: 'pending',
    notes: 'Current inhaler almost empty',
  },
  {
    id: 'r2',
    patientId: 'p1',
    medication: 'Metformin 500mg',
    requestDate: '2025-01-14T08:00:00',
    status: 'approved',
    notes: 'Regular monthly refill',
  },
];

export const MOCK_APPOINTMENTS: Appointment[] = [
  {
    id: 'a1',
    patientId: 'p1',
    doctorId: '1',
    date: '2025-01-18',
    time: '10:00',
    type: 'checkup',
    status: 'scheduled',
    notes: 'Routine diabetes checkup',
  },
  {
    id: 'a2',
    patientId: 'p2',
    doctorId: '2',
    date: '2025-01-20',
    time: '14:00',
    type: 'followup',
    status: 'confirmed',
    notes: 'Follow up on blood pressure medication',
  },
  {
    id: 'a3',
    patientId: 'p4',
    doctorId: '3',
    date: '2025-01-19',
    time: '11:30',
    type: 'checkup',
    status: 'scheduled',
    notes: 'HIV viral load test results review',
  },
];

export const MOCK_HEALTH_TIPS: HealthTip[] = [
  {
    id: 'h1',
    title: 'Managing Diabetes During Ramadan',
    content: 'If you are fasting, monitor your blood sugar more frequently...',
    language: 'both',
    diseaseGroup: ['Diabetes Type 2'],
    scheduledDate: '2025-01-25T08:00:00',
    status: 'scheduled',
  },
  {
    id: 'h2',
    title: 'Exercise Tips for Hypertension',
    content: 'Regular physical activity helps lower blood pressure naturally...',
    language: 'english',
    diseaseGroup: ['Hypertension'],
    scheduledDate: '2025-01-22T09:00:00',
    status: 'scheduled',
  },
];

export const MOCK_AUDIT_LOGS: AuditLog[] = [
  {
    id: 'l1',
    userId: '1',
    userName: 'Dr. Amina Otieno',
    action: 'Reply to Patient',
    details: 'Replied to John Mwangi about medication timing',
    timestamp: '2025-01-15T10:35:00',
  },
  {
    id: 'l2',
    userId: '2',
    userName: 'Dr. Samuel Mwangi',
    action: 'Approve Refill',
    details: 'Approved refill request for Metformin - John Mwangi',
    timestamp: '2025-01-14T09:20:00',
  },
  {
    id: 'l3',
    userId: '4',
    userName: 'Admin User',
    action: 'Schedule Health Tip',
    details: 'Scheduled tip: Managing Diabetes During Ramadan',
    timestamp: '2025-01-13T15:00:00',
  },
  {
    id: 'l4',
    userId: '1',
    userName: 'Dr. Amina Otieno',
    action: 'Update Appointment',
    details: 'Confirmed appointment for Esther Wanjiru on Jan 20',
    timestamp: '2025-01-12T11:45:00',
  },
];
