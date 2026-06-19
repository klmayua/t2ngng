export type RequestStatus =
  | 'Pending with BLM'
  | 'Pending with Finance'
  | 'Pending with control owner'
  | 'Approved'
  | 'Declined by finance'
  | 'Declined by BLM'
  | 'Declined by control owner';

export type RequestType = 'ADD TRUCK' | 'EDIT TRUCK' | 'DELETE TRUCK' | 'MANUALLY VALIDATE';

export interface TruckRequest {
  id: string;
  sn: number;
  t1FleetId: string;
  t2FleetId: string;
  licensePlate: string;
  carrierName: string;
  requestType: RequestType;
  requestDate: string;
  status: RequestStatus;
  category: 'truck' | 'trailer' | 'forklift';
}

export const requests: TruckRequest[] = [
  { id: 'r1', sn: 1, t1FleetId: '636372', t2FleetId: '636372', licensePlate: 'SD7288299', carrierName: 'Johnny BG', requestType: 'EDIT TRUCK', requestDate: '22/06/2024', status: 'Pending with BLM', category: 'truck' },
  { id: 'r2', sn: 2, t1FleetId: '636372', t2FleetId: '636372', licensePlate: 'SD7288299', carrierName: 'Johnny BG', requestType: 'ADD TRUCK', requestDate: '22/06/2024', status: 'Declined by finance', category: 'truck' },
  { id: 'r3', sn: 3, t1FleetId: '636372', t2FleetId: '636372', licensePlate: 'SD7288299', carrierName: 'Johnny BG', requestType: 'ADD TRUCK', requestDate: '22/06/2024', status: 'Declined by BLM', category: 'truck' },
  { id: 'r4', sn: 4, t1FleetId: '636372', t2FleetId: '636372', licensePlate: 'SD7288299', carrierName: 'Johnny BG', requestType: 'DELETE TRUCK', requestDate: '22/06/2024', status: 'Approved', category: 'truck' },
  { id: 'r5', sn: 5, t1FleetId: '636372', t2FleetId: '636372', licensePlate: 'SD7288299', carrierName: 'Johnny BG', requestType: 'MANUALLY VALIDATE', requestDate: '22/06/2024', status: 'Approved', category: 'truck' },
  { id: 'r6', sn: 6, t1FleetId: '636372', t2FleetId: '636372', licensePlate: 'SD7288299', carrierName: 'Johnny BG', requestType: 'ADD TRUCK', requestDate: '22/06/2024', status: 'Pending with Finance', category: 'truck' },
  { id: 'r7', sn: 7, t1FleetId: '636372', t2FleetId: '636372', licensePlate: 'SD7288299', carrierName: 'Johnny BG', requestType: 'ADD TRUCK', requestDate: '22/06/2024', status: 'Declined by control owner', category: 'truck' },
  { id: 'r8', sn: 8, t1FleetId: '636372', t2FleetId: '636372', licensePlate: 'SD7288299', carrierName: 'Johnny BG', requestType: 'EDIT TRUCK', requestDate: '22/06/2024', status: 'Pending with control owner', category: 'truck' },
  { id: 'r9', sn: 9, t1FleetId: '636372', t2FleetId: '636372', licensePlate: 'SD7288299', carrierName: 'Johnny BG', requestType: 'EDIT TRUCK', requestDate: '22/06/2024', status: 'Pending with BLM', category: 'truck' },
  { id: 'r10', sn: 10, t1FleetId: '636372', t2FleetId: '636372', licensePlate: 'SD7288299', carrierName: 'Johnny BG', requestType: 'EDIT TRUCK', requestDate: '22/06/2024', status: 'Pending with BLM', category: 'truck' },
  { id: 'r11', sn: 11, t1FleetId: '636001', t2FleetId: '636001', licensePlate: 'TRL7288111', carrierName: 'Brum Limited', requestType: 'ADD TRUCK', requestDate: '18/05/2024', status: 'Approved', category: 'trailer' },
  { id: 'r12', sn: 12, t1FleetId: '636002', t2FleetId: '636002', licensePlate: 'TRL7288222', carrierName: 'Brum Limited', requestType: 'EDIT TRUCK', requestDate: '18/05/2024', status: 'Pending with BLM', category: 'trailer' },
  { id: 'r13', sn: 13, t1FleetId: '636003', t2FleetId: '636003', licensePlate: 'TRL7288333', carrierName: 'Premier', requestType: 'DELETE TRUCK', requestDate: '01/06/2024', status: 'Declined by finance', category: 'trailer' },
  { id: 'r14', sn: 14, t1FleetId: '636004', t2FleetId: '636004', licensePlate: 'FRK1000001', carrierName: 'Zikora JC', requestType: 'ADD TRUCK', requestDate: '10/04/2024', status: 'Approved', category: 'forklift' },
  { id: 'r15', sn: 15, t1FleetId: '636005', t2FleetId: '636005', licensePlate: 'FRK1000002', carrierName: 'Nairobi Freight', requestType: 'EDIT TRUCK', requestDate: '10/04/2024', status: 'Pending with Finance', category: 'forklift' },
];
