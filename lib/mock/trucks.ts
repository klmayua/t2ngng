export type TruckStatus = 'Active' | 'Inactive' | 'Deleted' | 'New';
export type ValidationStatus = 'GPS Validated' | 'Manually Validated' | 'To be validated' | 'Pending';
export type OwnershipType = 'Owned' | 'Leased' | 'Hired' | 'Dedicated' | 'SPOT';

export interface Truck {
  id: string;
  sn: number;
  t1FleetId: string;
  t2FleetId: string;
  carrier: string;
  licensePlate: string;
  site: string;
  source: string;
  vin: string;
  ownershipType: OwnershipType;
  operationType: string;
  lastSignalAt: string;
  t1ErpStatus: TruckStatus;
  t2ErpStatus: TruckStatus;
  validationStatus: ValidationStatus;
  zone: string;
  bu: string;
  country: string;
}

export const trucks: Truck[] = [
  { id: '1', sn: 1, t1FleetId: 'CYN868', t2FleetId: 'CYN868', carrier: 'Premier', licensePlate: 'KCP899MP', site: 'Abuja Depot', source: 'SAP', vin: '54688', ownershipType: 'Owned', operationType: 'T2', lastSignalAt: '12-02-25 3:00PM', t1ErpStatus: 'Active', t2ErpStatus: 'Active', validationStatus: 'GPS Validated', zone: 'NG01', bu: 'BU NG', country: 'Nigeria' },
  { id: '2', sn: 2, t1FleetId: 'CYN868', t2FleetId: 'CYN868', carrier: 'Premier', licensePlate: 'KCP899MP', site: 'Arusha TBL', source: 'SAP', vin: '54688', ownershipType: 'Leased', operationType: 'T2', lastSignalAt: '12-02-25 3:00PM', t1ErpStatus: 'Inactive', t2ErpStatus: 'Active', validationStatus: 'GPS Validated', zone: 'TZ01', bu: 'BU SE', country: 'Tanzania' },
  { id: '3', sn: 3, t1FleetId: 'CYN868', t2FleetId: 'CYN868', carrier: 'Premier', licensePlate: '-', site: 'Beira Brewery', source: 'SAP', vin: '54688', ownershipType: 'Owned', operationType: 'T2', lastSignalAt: '12-02-25 3:00PM', t1ErpStatus: 'Deleted', t2ErpStatus: 'Deleted', validationStatus: 'Manually Validated', zone: 'MZ01', bu: 'BU SE', country: 'Mozambique' },
  { id: '4', sn: 4, t1FleetId: 'CYN868', t2FleetId: 'CYN868', carrier: 'Premier', licensePlate: 'KCP899MP', site: 'Benin Depot', source: 'SAP', vin: '54688', ownershipType: 'Hired', operationType: 'T2', lastSignalAt: '12-02-25 3:00PM', t1ErpStatus: 'Active', t2ErpStatus: 'Active', validationStatus: 'GPS Validated', zone: 'NG02', bu: 'BU NG', country: 'Nigeria' },
  { id: '5', sn: 5, t1FleetId: 'CYN868GP', t2FleetId: 'CYN868GP', carrier: 'Premier logistics', licensePlate: 'KCP899MP', site: 'Benin Depot', source: 'SAP', vin: '54688', ownershipType: 'Hired', operationType: 'T2', lastSignalAt: '12-02-25 3:00PM', t1ErpStatus: 'New', t2ErpStatus: 'New', validationStatus: 'Manually Validated', zone: 'NG02', bu: 'BU NG', country: 'Nigeria' },
  { id: '6', sn: 6, t1FleetId: 'CYN868', t2FleetId: 'CYN868', carrier: 'Premier', licensePlate: 'KCP899MP', site: 'Abuja depot', source: 'SAP', vin: '54688', ownershipType: 'Dedicated', operationType: 'T2', lastSignalAt: '12-02-25 3:00PM', t1ErpStatus: 'Inactive', t2ErpStatus: 'Active', validationStatus: 'To be validated', zone: 'NG01', bu: 'BU NG', country: 'Nigeria' },
  { id: '7', sn: 7, t1FleetId: 'CYN868', t2FleetId: 'CYN868', carrier: 'Premier', licensePlate: 'KCP899MP', site: 'Isolo Depot', source: 'SAP', vin: '54688', ownershipType: 'Owned', operationType: 'T2', lastSignalAt: '12-02-25 3:00PM', t1ErpStatus: 'Active', t2ErpStatus: 'Active', validationStatus: 'To be validated', zone: 'NG03', bu: 'BU NG', country: 'Nigeria' },
  { id: '8', sn: 8, t1FleetId: 'CYN868', t2FleetId: 'CYN868', carrier: 'Premier', licensePlate: 'KCP899MP', site: 'Ilorin Depot', source: 'SAP', vin: '54688', ownershipType: 'Owned', operationType: 'T2', lastSignalAt: '12-02-25 3:00PM', t1ErpStatus: 'Active', t2ErpStatus: 'Active', validationStatus: 'GPS Validated', zone: 'NG04', bu: 'BU NG', country: 'Nigeria' },
  { id: '9', sn: 9, t1FleetId: 'CYN868', t2FleetId: 'CYN868', carrier: 'Premier', licensePlate: 'KCP899MP', site: 'Abuja depot', source: 'SAP', vin: '54688', ownershipType: 'Owned', operationType: 'T2', lastSignalAt: '12-02-25 3:00PM', t1ErpStatus: 'Active', t2ErpStatus: 'Active', validationStatus: 'GPS Validated', zone: 'NG01', bu: 'BU NG', country: 'Nigeria' },
  { id: '10', sn: 10, t1FleetId: 'CYN868', t2FleetId: 'CYN868', carrier: 'Premier', licensePlate: 'KCP899MP', site: 'Abuja depot', source: 'SAP', vin: '54688', ownershipType: 'Owned', operationType: 'T2', lastSignalAt: '12-02-25 3:00PM', t1ErpStatus: 'Active', t2ErpStatus: 'Active', validationStatus: 'GPS Validated', zone: 'NG01', bu: 'BU NG', country: 'Nigeria' },
  { id: '11', sn: 11, t1FleetId: 'LGT442', t2FleetId: 'LGT442', carrier: 'Brum Limited', licensePlate: 'LSD234KJ', site: 'Lagos Depot', source: 'Manual', vin: '78921', ownershipType: 'Leased', operationType: 'T1', lastSignalAt: '15-03-25 9:00AM', t1ErpStatus: 'Active', t2ErpStatus: 'Active', validationStatus: 'GPS Validated', zone: 'NG05', bu: 'BU NG', country: 'Nigeria' },
  { id: '12', sn: 12, t1FleetId: 'KEN001', t2FleetId: 'KEN001', carrier: 'Zikora JC', licensePlate: 'KAA123B', site: 'Nairobi Hub', source: 'SAP', vin: '11223', ownershipType: 'Owned', operationType: 'T2', lastSignalAt: '01-04-25 7:30AM', t1ErpStatus: 'Active', t2ErpStatus: 'Active', validationStatus: 'GPS Validated', zone: 'KE01', bu: 'BU SA', country: 'Kenya' },
];

export const trailers: Truck[] = trucks.map((t, i) => ({
  ...t,
  id: `trailer-${i + 1}`,
  t1FleetId: `TRL${t.t1FleetId}`,
  t2FleetId: `TRL${t.t2FleetId}`,
  validationStatus: i % 3 === 0 ? 'To be validated' : 'GPS Validated',
}));

export const forklifts: Truck[] = trucks.slice(0, 6).map((t, i) => ({
  ...t,
  id: `fork-${i + 1}`,
  t1FleetId: `FRK${i + 1}00`,
  t2FleetId: `FRK${i + 1}00`,
  site: t.site,
  ownershipType: 'Owned',
}));
